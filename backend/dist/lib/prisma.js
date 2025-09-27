import { PrismaClient } from '@prisma/client';
import { env } from '../config/env.js';
import { logger } from './logger.js';
const prisma = new PrismaClient({
    log: env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
});
if (env.NODE_ENV !== 'test') {
    prisma
        .$connect()
        .then(() => logger.info('Database connection established'))
        .catch((error) => {
        logger.error({ error }, 'Failed to connect to database');
    });
}
export { prisma };
//# sourceMappingURL=prisma.js.map