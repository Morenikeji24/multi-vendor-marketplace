import request from 'supertest';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { app } from '../src/app.js';
import { prisma } from '../src/lib/prisma.js';

const credentials = { email: 'ada@example.com', password: 'super-secret-1' };
const register = () => request(app).post('/api/v1/auth/register').send(credentials);

beforeEach(() => prisma.user.deleteMany());
afterAll(() => prisma.$disconnect());

describe('GET /api/v1/health', () => {
  it('returns ok', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'success', message: 'API is running' });
  });
});

describe('auth', () => {
  it('registers a user without exposing the password hash', async () => {
    const res = await register();
    expect(res.status).toBe(201);
    expect(res.body.token).toBeTypeOf('string');
    expect(res.body.user).not.toHaveProperty('passwordHash');
  });

  it('rejects invalid input', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({ email: 'nope' });
    expect(res.status).toBe(400);
    expect(res.body.details).toHaveLength(2);
  });

  it('rejects a duplicate email', async () => {
    await register();
    expect((await register()).status).toBe(409);
  });

  it('logs in and reads the current user', async () => {
    await register();
    const login = await request(app).post('/api/v1/auth/login').send(credentials);
    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${login.body.token}`);
    expect(res.status).toBe(200);
    expect(res.body.user.email).toBe(credentials.email);
  });

  it('rejects a wrong password', async () => {
    await register();
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ ...credentials, password: 'wrong-password' });
    expect(res.status).toBe(401);
  });

  it('protects /me', async () => {
    expect((await request(app).get('/api/v1/auth/me')).status).toBe(401);
  });
});

describe('404 handling', () => {
  it('returns 404 for an unknown route', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Route not found' });
  });
});
