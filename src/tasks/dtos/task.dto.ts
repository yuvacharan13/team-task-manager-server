import type { Task, TaskPriority, TaskStatus } from '@prisma/client';
import type { CreateTaskInput, TaskQueryInput, UpdateTaskInput } from '../../schemas/tasks';

export interface TaskResponseDto {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: Date | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export function toTaskResponseDto(task: Task): TaskResponseDto {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
    userId: task.userId,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
  };
}

export type { CreateTaskInput, UpdateTaskInput, TaskQueryInput };
