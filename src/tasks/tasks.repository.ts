import type { Task } from '@prisma/client';
import type { CreateTaskInput, TaskQueryInput, UpdateTaskInput } from '../schemas/tasks';
import { prisma } from '../database';

export interface TaskListResult {
  tasks: Task[];
  total: number;
}

/**
 * Task repository — data access layer for Task entity.
 * Implementation deferred to a future iteration.
 */
export class TasksRepository {
  async findAll(_userId: string, _query: TaskQueryInput): Promise<TaskListResult> {
    throw new Error('Not implemented: findAll');
  }

  async findById(_id: string, _userId: string): Promise<Task | null> {
    throw new Error('Not implemented: findById');
  }

  async create(_userId: string, _data: CreateTaskInput): Promise<Task> {
    throw new Error('Not implemented: create');
  }

  async update(_id: string, _userId: string, _data: UpdateTaskInput): Promise<Task> {
    throw new Error('Not implemented: update');
  }

  async delete(_id: string, _userId: string): Promise<void> {
    throw new Error('Not implemented: delete');
  }

  get client() {
    return prisma;
  }
}

export const tasksRepository = new TasksRepository();
