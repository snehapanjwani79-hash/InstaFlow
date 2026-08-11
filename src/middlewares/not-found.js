import { notFound } from '../shared/errors/app.error.js';

export function notFoundHandler(req, res, next) {
  next(notFound(`Route ${req.method} ${req.originalUrl} was not found.`));
}
