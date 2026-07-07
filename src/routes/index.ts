import { Router } from 'express';
import { authRoutes } from '../auth';
import { tasksRoutes } from '../tasks';
import { healthRoutes } from './health.routes';

const router = Router();

router.use(healthRoutes);
router.use('/auth', authRoutes);
router.use('/tasks', tasksRoutes);

export { router as apiRoutes };
