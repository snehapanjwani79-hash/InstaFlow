import * as Sentry from '@sentry/node';
import { env } from './env.js';

const enabled = Boolean(env.SENTRY_DSN);

if (enabled) {
  Sentry.init({
    dsn: env.SENTRY_DSN,
    environment: env.SENTRY_ENVIRONMENT ?? env.NODE_ENV,
    tracesSampleRate: env.SENTRY_TRACES_SAMPLE_RATE,
    sendDefaultPii: false,
  });
}

export function captureException(error, context = {}) {
  if (!enabled) return;
  Sentry.withScope((scope) => {
    if (context.requestId) scope.setTag('request_id', context.requestId);
    if (context.component) scope.setTag('component', context.component);
    scope.setContext('details', context);
    Sentry.captureException(error);
  });
}

export function captureMessage(message, context = {}) {
  if (!enabled) return;
  Sentry.withScope((scope) => {
    if (context.component) scope.setTag('component', context.component);
    scope.setContext('details', context);
    Sentry.captureMessage(message, 'error');
  });
}

export function flushSentry(timeoutMs = 2000) {
  return enabled ? Sentry.flush(timeoutMs) : Promise.resolve(true);
}

export { enabled as sentryEnabled };
