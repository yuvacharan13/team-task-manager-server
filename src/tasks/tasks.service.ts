import type { PaginatedResult } from '../interfaces';
import type { CreateTaskInput, TaskQueryInput, UpdateTaskInput } from '../schemas/tasks';
import { toTaskResponseDto, type TaskResponseDto } from './dtos';

/**
 * Task service — business logic layer.
 * Implementation deferred to a future iteration.
 */
export class TasksService {
  async getTasks(
    _userId: string,
    _query: TaskQueryInput,
  ): Promise<PaginatedResult<TaskResponseDto>> {
    throw new Error('Not implemented: getTasks');
  }

  async getTaskById(_id: string, _userId: string): Promise<TaskResponseDto> {
    throw new Error('Not implemented: getTaskById');
  }

  async createTask(_userId: string, _input: CreateTaskInput): Promise<TaskResponseDto> {
    throw new Error('Not implemented: createTask');
  }

  async updateTask(
    _id: string,
    _userId: string,
    _input: UpdateTaskInput,
  ): Promise<TaskResponseDto> {
    throw new Error('Not implemented: updateTask');
  }

  async deleteTask(_id: string, _userId: string): Promise<void> {
    throw new Error('Not implemented: deleteTask');
  }

  protected mapToDto = toTaskResponseDto;
}

export const tasksService = new TasksService();
