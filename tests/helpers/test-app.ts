import type { Express } from 'express';
import { createApp } from '../../src/app';

/**
 * Creates an Express app instance for integration tests.
 */
export function createTestApp(): Express {
  return createApp();
}
