import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createCard, deleteCard, type CreateCardRequest, type UpdateCardRequest, updateCard } from '@/api/boardApi';
import { DEFAULT_BOARD_ID } from '@/hooks/useBoardData';

export function useCardMutations(boardId?: string) {
  const queryClient = useQueryClient();
  const resolvedBoardId = boardId ?? DEFAULT_BOARD_ID;

  const createMutation = useMutation({
    mutationFn: (payload: CreateCardRequest) => createCard(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['board', resolvedBoardId] })
  });

  const updateMutation = useMutation({
    mutationFn: ({ cardId, data }: { cardId: string; data: UpdateCardRequest }) => updateCard(cardId, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['board', resolvedBoardId] })
  });

  const deleteMutation = useMutation({
    mutationFn: (cardId: string) => deleteCard(cardId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['board', resolvedBoardId] })
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation
  };
}
