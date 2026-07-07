import type { Request, Response } from 'express';
import { HTTP_STATUS } from '../constants';
import { asyncHandler, sendSuccess } from '../utils';
import type { TaskParamsInput, TaskQueryInput } from '../schemas/tasks';
import { tasksService } from './tasks.service';

export class TasksController {
  getTasks = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id ?? '';
    const query = req.query as unknown as TaskQueryInput;
    const result = await tasksService.getTasks(userId, query);
    sendSuccess(res, result, 'Tasks retrieved successfully');
  });

  getTaskById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id ?? '';
    const { id } = req.params as unknown as TaskParamsInput;
    const task = await tasksService.getTaskById(id, userId);
    sendSuccess(res, task, 'Task retrieved successfully');
  });

  createTask = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id ?? '';
    const task = await tasksService.createTask(userId, req.body);
    sendSuccess(res, task, 'Task created successfully', HTTP_STATUS.CREATED);
  });

  updateTask = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id ?? '';
    const { id } = req.params as unknown as TaskParamsInput;
    const task = await tasksService.updateTask(id, userId, req.body);
    sendSuccess(res, task, 'Task updated successfully');
  });

  deleteTask = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.user?.id ?? '';
    const { id } = req.params as unknown as TaskParamsInput;
    await tasksService.deleteTask(id, userId);
    res.status(HTTP_STATUS.NO_CONTENT).send();
  });
}

export const tasksController = new TasksController();
