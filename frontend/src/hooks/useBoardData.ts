import { useQuery } from '@tanstack/react-query';

import { fetchBoard } from '@/api/boardApi';
export const DEFAULT_BOARD_ID = 'bootstrap-board';

export function useBoardData(boardId?: string) {
  const resolvedBoardId = boardId ?? DEFAULT_BOARD_ID;

  return useQuery({
    queryKey: ['board', resolvedBoardId],
    queryFn: () => fetchBoard(resolvedBoardId),
    staleTime: 10_000
  });
}
