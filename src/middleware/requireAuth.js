import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../lib/HttpError.js';

// Allows the request only if it has a valid "Authorization: Bearer <token>" header.
export const requireAuth = (req, res, next) => {
  const [scheme, token] = req.headers.authorization?.split(' ') ?? [];

  if (scheme !== 'Bearer' || !token) {
    throw new HttpError(401, 'Authentication required');
  }

  try {
    const payload = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] });
    req.userId = Number(payload.sub);
  } catch {
    throw new HttpError(401, 'Invalid or expired token');
  }

  next();
};
