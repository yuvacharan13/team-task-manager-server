import { Router } from 'express';
import { authenticate, authRateLimiter, validate } from '../middlewares';
import { loginSchema, refreshTokenSchema, registerSchema } from '../validators';
import { authController } from './auth.controller';

const router = Router();

router.post(
  '/register',
  authRateLimiter,
  validate(registerSchema),
  authController.register,
);

router.post('/login', authRateLimiter, validate(loginSchema), authController.login);

router.post('/refresh', validate(refreshTokenSchema), authController.refresh);

router.post(
  '/logout',
  authenticate,
  validate(refreshTokenSchema),
  authController.logout,
);

export { router as authRoutes };
