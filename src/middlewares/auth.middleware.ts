import type { RequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../config';

export const globalRateLimiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests, please try again later',
    errors: [],
  },
});

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later',
    errors: [],
  },
});

/**
 * Placeholder authentication middleware.
 * Will verify JWT access tokens and attach user to request in a future iteration.
 */
export const authenticate: RequestHandler = (_req, _res, next) => {
  next();
};
