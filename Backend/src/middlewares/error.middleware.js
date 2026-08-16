import { Prisma } from '../generated/prisma/client.js';
import { ZodError } from 'zod';
import { logger, safeError } from '../config/logger.js';
import { AppError } from '../shared/errors/app.error.js';
import { captureException } from '../config/sentry.js';

function prismaErrorResponse(error) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      const target = error.meta?.target;
      const field = Array.isArray(target) ? target.join(', ') : target || 'resource';
      return { status: 409, code: 'DUPLICATE_RESOURCE', message: `A record with this ${field} already exists.` };
    }

    if (error.code === 'P2025') {
      return { status: 404, code: 'RESOURCE_NOT_FOUND', message: 'Target record was not found.' };
    }

    if (error.code === 'P2003') {
      return { status: 400, code: 'FOREIGN_KEY_VIOLATION', message: 'Referenced relational record does not exist.' };
    }
  }

  return null;
}

export function errorHandler(error, req, res, next) { // eslint-disable-line no-unused-vars
  const requestId = req.id;
  const mappedPrismaError = prismaErrorResponse(error);
  const isZodError = error instanceof ZodError;
  const isKnownAppError = error instanceof AppError;

  logger.error({ error: safeError(error), requestId, method: req.method, path: req.originalUrl?.split('?')[0] }, 'request failed');
  if (!(error instanceof AppError) || error.status >= 500) {
    captureException(error, { requestId, component: 'http', method: req.method, path: req.originalUrl?.split('?')[0] });
  }

  if (mappedPrismaError) {
    return res.status(mappedPrismaError.status).json({
      success: false,
      error: { code: mappedPrismaError.code, message: mappedPrismaError.message, requestId },
    });
  }

  if (isZodError) {
    return res.status(400).json({
      success: false,
      error: { code: 'BAD_REQUEST', message: 'Request validation failed.', details: error.issues, requestId },
    });
  }

  if (isKnownAppError) {
    return res.status(error.status).json({
      success: false,
      error: {
        code: error.code,
        message: error.expose ? error.message : 'An internal server error occurred.',
        ...(error.details ? { details: error.details } : {}),
        requestId,
      },
    });
  }

  return res.status(500).json({
    success: false,
    error: { code: 'INTERNAL_SERVER_ERROR', message: 'An internal server error occurred.', requestId },
  });
}
