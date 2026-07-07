import type { User } from '@prisma/client';
import { prisma } from '../database';

export type SafeUser = Omit<User, 'passwordHash'>;

/**
 * User repository — data access layer for User entity.
 * Implementation deferred to a future iteration.
 */
export class UsersRepository {
  async findByEmail(_email: string): Promise<User | null> {
    throw new Error('Not implemented: findByEmail');
  }

  async findById(_id: string): Promise<User | null> {
    throw new Error('Not implemented: findById');
  }

  async create(_data: { name: string; email: string; passwordHash: string }): Promise<User> {
    throw new Error('Not implemented: create');
  }

  get client() {
    return prisma;
  }
}

export const usersRepository = new UsersRepository();
