export class AccountRateLimitError extends Error {
  constructor(retryAfterMs) {
    super('Instagram account rate limit reached.');
    this.name = 'AccountRateLimitError';
    this.retryable = true;
    this.retryAfterMs = retryAfterMs;
  }
}

export async function enforceAccountRateLimit(redis, accountId, { max, windowSeconds }) {
  const key = `instagram:rate:${accountId}`;
  const results = await redis.multi().incr(key).expire(key, windowSeconds, 'NX').exec();
  const count = Number(results?.[0]?.[1]);
  if (count > max) throw new AccountRateLimitError(windowSeconds * 1000);
}
