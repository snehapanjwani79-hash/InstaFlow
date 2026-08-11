import { randomUUID } from 'node:crypto';

const REQUEST_ID_PATTERN = /^[A-Za-z0-9._:-]{1,128}$/;

export function requestId(req, res, next) {
  const candidate = req.get('x-request-id');
  const id = candidate && REQUEST_ID_PATTERN.test(candidate) ? candidate : randomUUID();

  req.id = id;
  res.setHeader('x-request-id', id);
  next();
}
