import type { Request, Response } from 'express';
import { HTTP_STATUS } from '../constants';
import { AppError, asyncHandler, sendSuccess } from '../utils';
import { authService } from './auth.service';

export class AuthController {
  register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await authService.register(req.body);
    sendSuccess(res, result, 'User registered successfully', HTTP_STATUS.CREATED);
  });

  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await authService.login(req.body);
    sendSuccess(res, result, 'Login successful');
  });

  refresh = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const result = await authService.refresh(req.body);
    sendSuccess(res, result, 'Token refreshed successfully');
  });

  logout = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
      throw new AppError('Unauthorized', HTTP_STATUS.UNAUTHORIZED);
    }

    const refreshToken = (req.body as { refreshToken: string }).refreshToken;
    await authService.logout(req.user.id, refreshToken);
    res.status(HTTP_STATUS.NO_CONTENT).send();
  });
}

export const authController = new AuthController();
