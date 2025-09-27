import type { Prisma } from '@prisma/client';
import { Router } from 'express';
import { z } from 'zod';

import { prisma } from '../../lib/prisma.js';
import { logger } from '../../lib/logger.js';

const boardRouter = Router();

const boardIdSchema = z.object({
  boardId: z.string().min(1, 'boardId is required')
});

interface BoardCardResponse {
  id: string;
  boardId: string;
  columnId: string;
  title: string;
  summary: string;
  body: string;
  status: string;
  priority: number;
  category: string;
  owner?: string;
  ownerId?: string | null;
  tags: string[];
  updatedAt: string;
}

interface BoardColumnResponse {
  id: string;
  name: string;
  position: number;
  cards: BoardCardResponse[];
}

interface BoardSnapshotResponse {
  id: string;
  name: string;
  description?: string | null;
  updatedAt: string;
  columns: BoardColumnResponse[];
}

interface BoardListItemResponse {
  id: string;
  name: string;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
}

const boardInclude = {
  columns: {
    orderBy: { position: 'asc' },
    include: {
      cards: {
        orderBy: { priority: 'desc' },
        include: {
          owner: true
        }
      }
    }
  }
} satisfies Prisma.BoardInclude;

type BoardWithRelations = Prisma.BoardGetPayload<{ include: typeof boardInclude }>;

function serializeBoard(board: BoardWithRelations): BoardSnapshotResponse {
  return {
    id: board.id,
    name: board.name,
    description: board.description,
    updatedAt: board.updatedAt.toISOString(),
    columns: board.columns.map((column) => ({
      id: column.id,
      name: column.name,
      position: column.position,
      cards: column.cards.map((card) => ({
        id: card.id,
        boardId: card.boardId,
        columnId: card.columnId,
        title: card.title,
        summary: card.summary ?? '',
        body: card.body ?? '',
        status: card.status,
        priority: card.priority,
        category: card.category,
        owner: card.owner?.name ?? card.owner?.email ?? undefined,
        ownerId: card.ownerId,
        tags: card.tags,
        updatedAt: card.updatedAt.toISOString()
      }))
    }))
  };
}

function serializeBoardListItem(board: {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}): BoardListItemResponse {
  return {
    id: board.id,
    name: board.name,
    description: board.description,
    createdAt: board.createdAt.toISOString(),
    updatedAt: board.updatedAt.toISOString()
  };
}

boardRouter.get('/:boardId', async (req, res) => {
  const parseResult = boardIdSchema.safeParse(req.params);

  if (!parseResult.success) {
    return res.status(400).json({ errors: parseResult.error.flatten() });
  }

  const { boardId } = parseResult.data;

  try {
    const board = await prisma.board.findUnique({
      where: { id: boardId },
      include: boardInclude
    });

    if (!board) {
      return res.status(404).json({ message: `Board ${boardId} not found` });
    }

    return res.json(serializeBoard(board));
  } catch (error) {
    logger.error({ error }, 'Failed to load board');
    return res.status(500).json({ message: 'Failed to load board' });
  }
});

boardRouter.get('/', async (_req, res) => {
  try {
    const boards = await prisma.board.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: { createdAt: 'asc' }
    });

    return res.json({ boards: boards.map((board) => serializeBoardListItem(board)) });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load boards', error });
  }
});

export { boardRouter };
