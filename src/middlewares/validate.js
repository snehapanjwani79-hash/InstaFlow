import { ZodError } from 'zod';
import { badRequest } from '../shared/errors/app.error.js';

export function validate({ body, params, query } = {}) {
  return (req, res, next) => {
    try {
      if (body) req.body = body.parse(req.body);
      if (params) req.params = params.parse(req.params);
      if (query) req.query = query.parse(req.query);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(badRequest('Request validation failed.', error.issues.map((issue) => ({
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
