import { Router } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
const router = Router();
const createCardSchema = z.object({
    boardId: z.string().min(1, 'boardId is required'),
    columnId: z.string().min(1, 'columnId is required'),
    title: z.string().min(1, 'title is required'),
    summary: z.string().optional(),
    body: z.string().optional(),
    category: z.string().min(1, 'category is required'),
    status: z.string().min(1, 'status is required'),
    priority: z.number().int().default(0),
    tags: z.array(z.string()).default([]),
    ownerId: z.string().uuid().optional()
});
const cardIdParamSchema = z.object({
    cardId: z.string().min(1, 'cardId is required')
});
const updateCardSchema = createCardSchema
    .partial()
    .extend({
    priority: z.number().int().optional(),
    tags: z.array(z.string()).optional(),
    ownerId: z.string().uuid().nullable().optional(),
    boardId: z.string().min(1).optional(),
    columnId: z.string().min(1).optional()
});
router.post('/', async (req, res) => {
    const parseResult = createCardSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ errors: parseResult.error.flatten() });
    }
    const cardData = parseResult.data;
    try {
        const card = await prisma.card.create({
            data: {
                title: cardData.title,
                summary: cardData.summary,
                body: cardData.body,
                category: cardData.category,
                status: cardData.status,
                priority: cardData.priority,
                tags: cardData.tags,
                board: {
                    connect: { id: cardData.boardId }
                },
                column: {
                    connect: { id: cardData.columnId }
                },
                owner: cardData.ownerId
                    ? {
                        connect: { id: cardData.ownerId }
                    }
                    : undefined
            }
        });
        const owner = card.ownerId
            ? await prisma.user.findUnique({
                where: { id: card.ownerId },
                select: { name: true, email: true }
            })
            : null;
        return res.status(201).json({
            id: card.id,
            boardId: card.boardId,
            columnId: card.columnId,
            title: card.title,
            summary: card.summary ?? '',
            body: card.body ?? '',
            category: card.category,
            status: card.status,
            priority: card.priority,
            tags: card.tags,
            owner: owner?.name ?? owner?.email ?? undefined,
            ownerId: card.ownerId,
            updatedAt: card.updatedAt.toISOString()
        });
    }
    catch (error) {
        return res.status(500).json({ message: 'Failed to create card' });
    }
});
router.patch('/:cardId', async (req, res) => {
    const paramsResult = cardIdParamSchema.safeParse(req.params);
    if (!paramsResult.success) {
        return res.status(400).json({ errors: paramsResult.error.flatten() });
    }
    const bodyResult = updateCardSchema.safeParse(req.body);
    if (!bodyResult.success) {
        return res.status(400).json({ errors: bodyResult.error.flatten() });
    }
    const cardId = paramsResult.data.cardId;
    const payload = bodyResult.data;
    try {
        const updateData = {
            title: payload.title,
            summary: payload.summary,
            body: payload.body,
            priority: payload.priority,
            tags: payload.tags ? { set: payload.tags } : undefined,
            category: payload.category
                ? {
                    set: payload.category
                }
                : undefined,
            status: payload.status
                ? {
                    set: payload.status
                }
                : undefined,
            board: payload.boardId
                ? {
                    connect: { id: payload.boardId }
                }
                : undefined,
            column: payload.columnId
                ? {
                    connect: { id: payload.columnId }
                }
                : undefined,
            owner: payload.ownerId === null
                ? {
                    disconnect: true
                }
                : payload.ownerId
                    ? {
                        connect: { id: payload.ownerId }
                    }
                    : undefined
        };
        const updated = await prisma.card.update({
            where: { id: cardId },
            data: updateData
        });
        const owner = updated.ownerId
            ? await prisma.user.findUnique({
                where: { id: updated.ownerId },
                select: { name: true, email: true }
            })
            : null;
        return res.json({
            id: updated.id,
            boardId: updated.boardId,
            columnId: updated.columnId,
            title: updated.title,
            summary: updated.summary ?? '',
            body: updated.body ?? '',
            category: updated.category,
            status: updated.status,
            priority: updated.priority,
            tags: updated.tags,
            owner: owner?.name ?? owner?.email ?? undefined,
            ownerId: updated.ownerId,
            updatedAt: updated.updatedAt.toISOString()
        });
    }
    catch (error) {
        return res.status(500).json({ message: 'Failed to update card' });
    }
});
router.delete('/:cardId', async (req, res) => {
    const paramsResult = cardIdParamSchema.safeParse(req.params);
    if (!paramsResult.success) {
        return res.status(400).json({ errors: paramsResult.error.flatten() });
    }
    const { cardId } = paramsResult.data;
    try {
        await prisma.card.delete({ where: { id: cardId } });
        return res.status(204).send();
    }
    catch (error) {
        return res.status(500).json({ message: 'Failed to delete card' });
    }
});
export { router as cardRouter };
//# sourceMappingURL=cards.js.map