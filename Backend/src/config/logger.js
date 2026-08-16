import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'test' ? 'silent' : 'info'),
  redact: {
    paths: [
      'req.headers.authorization',
      'headers.authorization',
      'authorization',
      'token',
      'accessToken',
      'refreshToken',
      'secret',
      'signingSecret',
      'password',
      'passwordHash',
      'tokenCiphertext',
      'tokenIv',
      'tokenAuthTag',
      'tokenKeyVersion',
      'state',
      'authorizationCode',
      'clientSecret',
      'body.code',
      'body.state',
      'req.query.code',
      'req.query.state',
      'req.query.error_description',
      'req.rawBody',
    ],
    censor: '[REDACTED]',
  },
  base: undefined,
  timestamp: pino.stdTimeFunctions.isoTime,
});

export function safeError(error) {
  return {
    name: error?.name || 'Error',
    code: error?.code,
    status: error?.status,
  };
}

export function requestLogger(req, res, next) {
  const startedAt = Date.now();

  res.on('finish', () => {
    logger.info({
      requestId: req.id,
      method: req.method,
      path: req.originalUrl?.split('?')[0],
      statusCode: res.statusCode,
      durationMs: Date.now() - startedAt,
    }, 'request completed');
  });

  next();
}
