import { AppError, conflict, configurationError, serviceUnavailable, tooManyRequests } from '../../shared/errors/app.error.js';

export class MetaProviderError extends Error {
  constructor(message, { kind = 'provider', providerCode, status } = {}) {
    super(message);
    this.name = 'MetaProviderError';
    this.kind = kind;
    this.providerCode = providerCode;
    this.status = status;
  }
}

export function mapMetaError(error) {
  if (error instanceof AppError) return error;
  if (error instanceof MetaProviderError) {
    if (error.kind === 'scope') return conflict('The required Instagram permissions could not be verified.', 'MISSING_SCOPES');
    if (error.kind === 'auth') return conflict('Instagram authorization has expired or is missing required access.', 'REAUTH_REQUIRED');
    if (error.kind === 'rate') return tooManyRequests('Instagram is temporarily rate limiting requests.');
    if (error.kind === 'timeout' || error.kind === 'network') return serviceUnavailable('Instagram is temporarily unavailable.');
    return new AppError('Instagram provider request failed.', { code: 'META_PROVIDER_ERROR', status: 502 });
  }
  return serviceUnavailable('Instagram is temporarily unavailable.');
}

export function metaConfigurationError(message = 'Instagram connection is not configured.') {
  return configurationError(message);
}
