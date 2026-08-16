import { normalizeKeyword } from '../shared/keyword-normalizer.js';

function singleMatch(matches, label) {
  if (matches.length > 1) throw new Error(`Ambiguous active ${label} automation rules.`);
  return matches[0] ?? null;
}

export function evaluateAutomation({ event, rules = [], defaultReply = null, cooldownAvailable = true }) {
  const text = normalizeKeyword(event.text);
  if (!text) return { type: 'NO_RULE_MATCH' };

  if (event.eventType === 'COMMENT_CREATED') {
    const keywordRules = rules.filter((rule) => rule.status === 'ACTIVE'
      && rule.triggerType === 'COMMENT_KEYWORD'
      && rule.keywordNormalized === text);
    const keyword = singleMatch(keywordRules.filter((rule) => String(rule.postId) === String(event.postId)), 'specific-post comment keyword')
      ?? singleMatch(keywordRules.filter((rule) => rule.postId == null), 'all-post comment keyword');
    if (keyword) return { type: 'SEND_PRIVATE_REPLY', source: 'RULE', ruleId: keyword.id, message: keyword.replyMessage, linkUrl: keyword.linkUrl ?? null };
    const allCommentRules = rules.filter((rule) => rule.status === 'ACTIVE'
      && rule.triggerType === 'ALL_COMMENTS');
    const allComments = singleMatch(allCommentRules.filter((rule) => String(rule.postId) === String(event.postId)), 'specific-post all-comments')
      ?? singleMatch(allCommentRules.filter((rule) => rule.postId == null), 'all-post all-comments');
    if (allComments) return { type: 'SEND_PRIVATE_REPLY', source: 'RULE', ruleId: allComments.id, message: allComments.replyMessage, linkUrl: allComments.linkUrl ?? null };
    return { type: 'NO_RULE_MATCH' };
  }

  if (event.eventType === 'MESSAGE_RECEIVED') {
    const keyword = singleMatch(rules.filter((rule) => rule.status === 'ACTIVE'
      && rule.triggerType === 'DM_KEYWORD'
      && rule.keywordNormalized === text), 'DM keyword');
    if (keyword) return { type: 'SEND_MESSAGE', source: 'RULE', ruleId: keyword.id, message: keyword.replyMessage, linkUrl: keyword.linkUrl ?? null };
    if (!defaultReply?.enabled) return { type: 'NO_RULE_MATCH' };
    if (!cooldownAvailable) return { type: 'SKIPPED_COOLDOWN', defaultReplyConfigId: defaultReply.id };
    return { type: 'SEND_MESSAGE', source: 'DEFAULT_REPLY', defaultReplyConfigId: defaultReply.id, message: defaultReply.replyMessage, linkUrl: defaultReply.linkUrl ?? null };
  }

  return { type: 'SKIPPED_POLICY' };
}
