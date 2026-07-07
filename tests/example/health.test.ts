import { describe, it } from 'vitest';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app';

/**
 * Example test structure — implementation deferred.
 * Remove .skip when writing real tests.
 */
describe.skip('Health API', () => {
  const app = createTestApp();

  it('GET /api/health returns 200', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
