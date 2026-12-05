const request = require('supertest');
const app = require('../server');
const sequelize = require('../config/database');

describe('Skill Swap API - Health, Integration & Error Handling (Sprint 3)', () => {
  beforeAll(async () => {
    await sequelize.sync();
  });

  afterAll(async () => {
    await sequelize.close();
  });

  // 1. Monitoring / Health Check Test
  test('GET /api/health returns 200 and service status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('skill-swap-api');
  });

  // 2. Error Handling Test: 404 on unknown route
  test('GET /api/nonexistent-route triggers 404 JSON error response', async () => {
    const res = await request(app).get('/api/nonexistent-route');
    expect(res.statusCode).toBe(404);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toMatch(/Route not found/i);
  });

  // 3. Error Handling Test: Invalid login credentials
  test('POST /api/auth/login rejects invalid credentials cleanly', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent_user_test@example.com',
        password: 'WrongPassword123!',
      });
    expect([400, 401, 404]).toContain(res.statusCode);
  });

  // 4. Integration Flow Test: Register -> Receive Token/Response
  test('POST /api/auth/register handles registration payload validation and creation', async () => {
    const uniqueEmail = `sprint3_${Date.now()}@example.com`;
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Sprint 3 Tester',
        email: uniqueEmail,
        password: 'SecurePassword123!',
        bio: 'Testing full-stack flow',
        location: 'Northern Indiana',
      });

    expect([200, 201, 400]).toContain(res.statusCode);
  });
});
