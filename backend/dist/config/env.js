import 'dotenv/config';
import { z } from 'zod';
const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().default(4000),
    DATABASE_URL: z
        .string()
        .min(1, 'DATABASE_URL is required')
        .default('postgresql://postgres:postgres@localhost:5432/konbon'),
    CORS_ORIGIN: z.string().default('http://localhost:5173')
});
export const env = envSchema.parse(process.env);
//# sourceMappingURL=env.js.map