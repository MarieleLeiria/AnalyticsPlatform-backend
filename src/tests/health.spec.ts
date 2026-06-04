import assert from 'node:assert';
import { describe, it } from 'mocha';
import request from 'supertest';
import { app } from '../app.js';

describe('GET /health', () => {
  it('retorna status da API', async () => {
    const response = await request(app).get('/health');

    assert.ok(response.status === 200 || response.status === 503);
    assert.ok('status' in response.body);
    assert.ok('database' in response.body);
  });
});
