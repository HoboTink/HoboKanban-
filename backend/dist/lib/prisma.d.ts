import { PrismaClient } from '@prisma/client';
declare const prisma: PrismaClient<{
    log: ("error" | "warn" | "query")[];
}, never, import("@prisma/client/runtime/library.js").DefaultArgs>;
export { prisma };
