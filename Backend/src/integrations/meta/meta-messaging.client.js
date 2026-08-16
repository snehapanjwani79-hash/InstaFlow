import { MetaProviderError } from './meta.errors.js';

export class MetaSendError extends MetaProviderError {
  constructor(message, options = {}) {
    super(message, options);
    this.name = 'MetaSendError';
    this.retryable = options.retryable ?? false;
    this.ambiguous = options.ambiguous ?? false;
    this.retryAfterMs = options.retryAfterMs ?? null;
  }
}

export function createMetaMessagingClient({ config, fetchImpl = fetch } = {}) {
  const base = config?.graphBaseUrl?.replace(/\/$/, '');
  const version = config?.apiVersion;
  const timeoutMs = config?.timeoutMs ?? 10000;

  async function send(path, body, accessToken) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(`${base}/${version}/${path}`, {
        method: 'POST',
        headers: { authorization: `Bearer ${accessToken}`, 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      let payload = {};
      try { payload = await response.json(); } catch { /* bounded classification below */ }
      if (!response.ok || payload.error) {
        const providerCode = payload.error?.code;
        const providerMessage = String(payload.error?.message ?? 'Meta send request failed.');
        const auth = response.status === 401 || providerCode === 190 || /token|permission|scope/i.test(providerMessage);
        const rate = response.status === 429 || providerCode === 4 || providerCode === 17 || providerCode === 32;
        const retryAfterSeconds = Number(response.headers?.get?.('retry-after'));
        throw new MetaSendError('Meta send request failed.', {
          kind: auth ? 'auth' : rate ? 'rate' : 'provider',
          providerCode,
          status: response.status,
          retryable: rate || response.status >= 500,
          retryAfterMs: Number.isFinite(retryAfterSeconds) ? retryAfterSeconds * 1000 : null,
        });
      }
      const messageId = payload.id ?? payload.message_id ?? payload.recipient_id;
      if (!messageId) throw new MetaSendError('Meta returned an invalid send response.', { kind: 'provider' });
      return { messageId: String(messageId) };
    } catch (error) {
      if (error instanceof MetaSendError) throw error;
      if (error?.name === 'AbortError') throw new MetaSendError('Meta send result is ambiguous.', { kind: 'timeout', ambiguous: true });
      throw new MetaSendError('Meta send result is ambiguous.', { kind: 'network', ambiguous: true });
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    sendPrivateReply({ accessToken, instagramUserId, commentId, message, linkUrl }) {
      return send(`${instagramUserId}/messages`, {
        recipient: { comment_id: commentId },
        message: { text: linkUrl ? `${message}\n${linkUrl}` : message },
      }, accessToken);
    },
    sendMessage({ accessToken, instagramUserId, recipientId, message, linkUrl }) {
      return send(`${instagramUserId}/messages`, {
        recipient: { id: recipientId },
        message: { text: linkUrl ? `${message}\n${linkUrl}` : message },
      }, accessToken);
    },
  };
}
