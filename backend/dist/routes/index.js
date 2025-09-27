import { Router } from 'express';
import { boardRouter } from '../modules/boards/board.router.js';
import { cardRouter } from './cards.js';
import { userRouter } from './users.js';
const router = Router();
router.use('/boards', boardRouter);
router.use('/cards', cardRouter);
router.use('/users', userRouter);
export { router };
//# sourceMappingURL=index.js.map