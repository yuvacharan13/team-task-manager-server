import { Router } from 'express';
import { authenticate, validate } from '../middlewares';
import {
  createTaskSchema,
  taskParamsSchema,
  taskQuerySchema,
  updateTaskSchema,
} from '../validators';
import { tasksController } from './tasks.controller';

const router = Router();

router.use(authenticate);

router.get('/', validate(taskQuerySchema, 'query'), tasksController.getTasks);

router.get('/:id', validate(taskParamsSchema, 'params'), tasksController.getTaskById);

router.post('/', validate(createTaskSchema), tasksController.createTask);

router.patch(
  '/:id',
  validate(taskParamsSchema, 'params'),
  validate(updateTaskSchema),
  tasksController.updateTask,
);

router.delete('/:id', validate(taskParamsSchema, 'params'), tasksController.deleteTask);

export { router as tasksRoutes };
