import { logger, safeError } from './logger.js';
import { captureException, captureMessage } from './sentry.js';

export function criticalAlert(message, { error, component, details } = {}) {
  logger.error({ error: error ? safeError(error) : undefined, component, details }, message);
  if (error) captureException(error, { component, ...details });
  else captureMessage(message, { component, ...details });
}
