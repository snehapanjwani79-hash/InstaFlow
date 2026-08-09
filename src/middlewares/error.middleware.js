import { Prisma } from '../generated/prisma/client.js';

export function errorHandler(err, req, res, next) {
  console.error('API Exception Captured:', err);

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      const target = err.meta?.target;

      const field = Array.isArray(target)
        ? target.join(', ')
        : target || 'resource';

      return res.status(409).json({
        success: false,
        error: {
          code: 'DUPLICATE_RESOURCE',
          message: `A record with this ${field} already exists.`,
        },
      });
    }

    if (err.code === 'P2025') {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Target record was not found.',
        },
      });
    }

    if (err.code === 'P2003') {
      return res.status(400).json({
        success: false,
        error: {
          code: 'FOREIGN_KEY_VIOLATION',
          message: 'Referenced relational record does not exist.',
        },
      });
    }
  }

  return res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message: err.message || 'An internal server error occurred.',
    },
  });
}