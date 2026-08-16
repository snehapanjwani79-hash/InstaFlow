import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import { configurationError } from '../errors/app.error.js';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;
const AUTH_TAG_LENGTH = 16;
const KEY_LENGTH = 32;

function assertKey(key) {
  const value = Buffer.isBuffer(key) ? key : Buffer.from(key ?? []);
  if (value.length !== KEY_LENGTH) {
    throw configurationError('Instagram token encryption is not configured with a 32-byte key.');
  }
  return value;
}

function decodeBase64(value, label) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) {
    throw new Error(`Invalid encrypted token ${label}.`);
  }
  const decoded = Buffer.from(value, 'base64');
  if (decoded.length === 0) throw new Error(`Invalid encrypted token ${label}.`);
  return decoded;
}

export function sealToken(plaintext, { key, keyVersion }) {
  if (typeof plaintext !== 'string' || plaintext.length === 0) throw new Error('Token plaintext is empty.');
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, assertKey(key), iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  return {
    tokenCiphertext: ciphertext.toString('base64'),
    tokenIv: iv.toString('base64'),
    tokenAuthTag: cipher.getAuthTag().toString('base64'),
    tokenKeyVersion: keyVersion,
  };
}

export function openToken(record, { resolveKey }) {
  if (!record?.tokenCiphertext || !record.tokenIv || !record.tokenAuthTag || !record.tokenKeyVersion) {
    throw new Error('Encrypted token material is incomplete.');
  }

  const iv = decodeBase64(record.tokenIv, 'IV');
  const authTag = decodeBase64(record.tokenAuthTag, 'authentication tag');
  const ciphertext = decodeBase64(record.tokenCiphertext, 'ciphertext');
  if (iv.length !== IV_LENGTH || authTag.length !== AUTH_TAG_LENGTH) throw new Error('Invalid encrypted token metadata.');

  const decipher = createDecipheriv(ALGORITHM, assertKey(resolveKey(record.tokenKeyVersion)), iv);
  decipher.setAuthTag(authTag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString('utf8');
}

function keyRingFromEnvironment(env) {
  const ring = new Map();
  if (env.INSTAGRAM_TOKEN_ENCRYPTION_KEYS) {
    try {
      const parsed = JSON.parse(env.INSTAGRAM_TOKEN_ENCRYPTION_KEYS);
      for (const [version, encodedKey] of Object.entries(parsed)) ring.set(Number(version), Buffer.from(encodedKey, 'base64'));
    } catch {
      throw configurationError('Instagram token encryption key ring is invalid.');
    }
  }
  if (env.INSTAGRAM_TOKEN_ENCRYPTION_KEY) ring.set(env.INSTAGRAM_TOKEN_KEY_VERSION, Buffer.from(env.INSTAGRAM_TOKEN_ENCRYPTION_KEY, 'base64'));
  return ring;
}

export function createTokenCrypto({ env, keys, activeKeyVersion } = {}) {
  const keyRing = keys ?? keyRingFromEnvironment(env ?? {});
  const activeVersion = activeKeyVersion ?? env?.INSTAGRAM_TOKEN_KEY_VERSION ?? 1;
  return {
    seal(plaintext) {
      const key = keyRing.get(activeVersion);
      if (!key) throw configurationError('Instagram token encryption is not configured.');
      return sealToken(plaintext, { key, keyVersion: activeVersion });
    },
    open(record) {
      const key = keyRing.get(record?.tokenKeyVersion);
      if (!key) throw configurationError('The Instagram token encryption key version is unavailable.');
      return openToken(record, { resolveKey: () => key });
    },
  };
}

