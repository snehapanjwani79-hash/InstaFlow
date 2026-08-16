export const KEYWORD_NORMALIZATION_VERSION = 1;

export function normalizeKeyword(value) {
  if (typeof value !== 'string') return '';
  return value.normalize('NFKC').trim().replace(/\s+/gu, ' ').toLocaleLowerCase('und');
}
