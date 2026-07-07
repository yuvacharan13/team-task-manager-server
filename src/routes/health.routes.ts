import { Router } from 'express';
import { sendSuccess } from '../utils';

const router = Router();

router.get('/health', (_req, res) => {
  sendSuccess(res, { status: 'ok', timestamp: new Date().toISOString() }, 'Service is healthy');
});

export { router as healthRoutes };
