import { apiClient } from '@/api/client';
import type { BoardCard, BoardSnapshot } from '@/types/board';

export async function fetchBoard(boardId: string): Promise<BoardSnapshot> {
  const response = await apiClient.get<BoardSnapshot>(`/boards/${boardId}`);
  return response.data;
}

export async function fetchBoards(): Promise<BoardSnapshot[]> {
  const response = await apiClient.get<{ boards: BoardSnapshot[] }>('/boards');
  return response.data.boards;
}

export interface CreateCardRequest {
  boardId: string;
  columnId: string;
  title: string;
  summary?: string;
  body?: string;
  category: string;
  status: string;
  priority: number;
  tags: string[];
  ownerId?: string;
}

export type UpdateCardRequest = Partial<CreateCardRequest> & {
  ownerId?: string | null;
};

export async function createCard(payload: CreateCardRequest): Promise<BoardCard> {
  const response = await apiClient.post<BoardCard>('/cards', payload);
  return response.data;
}

export async function updateCard(cardId: string, payload: UpdateCardRequest): Promise<BoardCard> {
  const response = await apiClient.patch<BoardCard>(`/cards/${cardId}`, payload);
  return response.data;
}

export async function deleteCard(cardId: string): Promise<void> {
  await apiClient.delete(`/cards/${cardId}`);
}
