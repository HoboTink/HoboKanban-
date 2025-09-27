import { env } from '@/config/env';

describe('environment configuration', () => {
  it('provides predictable defaults for local development and test', () => {
    expect(env.PORT).toBe(4000);
    expect(env.CORS_ORIGIN).toContain('http://localhost:5173');
    expect(env.NODE_ENV).toBe('test');
  });
});
