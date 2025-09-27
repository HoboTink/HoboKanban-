import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
const router = Router();
router.get('/', async (_req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true
            },
            orderBy: { name: 'asc' }
        });
        return res.json({ users });
    }
    catch (error) {
        return res.status(500).json({ message: 'Failed to load users' });
    }
});
export { router as userRouter };
//# sourceMappingURL=users.js.map