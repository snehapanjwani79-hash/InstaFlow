import { createHmac, timingSafeEqual } from 'node:crypto';

export function parseMetaSignature(header) {
  if (typeof header !== 'string' || !/^sha256=[a-f0-9]{64}$/i.test(header)) return null;
  return Buffer.from(header.slice(7), 'hex');
}

export function verifyMetaSignature(rawBody, header, appSecret) {
  if (!Buffer.isBuffer(rawBody) || typeof appSecret !== 'string' || appSecret.length === 0) return false;
  const supplied = parseMetaSignature(header);
  const computed = createHmac('sha256', appSecret).update(rawBody).digest();
  return Boolean(supplied && supplied.length === computed.length && timingSafeEqual(supplied, computed));
}
