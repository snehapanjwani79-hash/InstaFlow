import { ZodError } from 'zod';
import { badRequest } from '../shared/errors/app.error.js';

export function validate({ body, params, query, errorFactory = badRequest } = {}) {
  return (req, res, next) => {
    try {
      if (body) req.body = body.parse(req.body);
      if (params) req.params = params.parse(req.params);
      if (query) {
        const parsedQuery = query.parse(req.query);
        // Express 5 exposes req.query through a getter, so assignment can throw.
        Object.defineProperty(req, 'query', { configurable: true, enumerable: true, writable: true, value: parsedQuery });
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(errorFactory('Request validation failed.', error.issues.map((issue) => ({
          path: issue.path,
          message: issue.message,
          code: issue.code,
        }))));
        return;
      }

      next(error);
    }
  };
}
