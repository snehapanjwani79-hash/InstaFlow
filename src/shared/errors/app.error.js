export class AppError extends Error {
  constructor(message, { code = 'INTERNAL_SERVER_ERROR', status = 500, details, cause } = {}) {
    super(message, { cause });
    this.name = 'AppError';
    this.code = code;
    this.status = status;
    this.details = details;
    this.expose = status < 500;
  }
}

export function badRequest(message, details) {
  return new AppError(message, { code: 'BAD_REQUEST', status: 400, details });
}

export function unauthorized(message = 'Authentication is required.') {
  return new AppError(message, { code: 'UNAUTHORIZED', status: 401 });
}

export function forbidden(message = 'You are not allowed to perform this action.') {
  return new AppError(message, { code: 'FORBIDDEN', status: 403 });
}

export function notFound(message = 'The requested resource was not found.') {
  return new AppError(message, { code: 'RESOURCE_NOT_FOUND', status: 404 });
}

export function serviceUnavailable(message = 'A required service is unavailable.') {
  return new AppError(message, { code: 'SERVICE_UNAVAILABLE', status: 503 });
}

export function configurationError(message, cause) {
  return new AppError(message, { code: 'CONFIGURATION_ERROR', status: 500, cause });
}
