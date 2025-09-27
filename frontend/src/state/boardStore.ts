import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

import type { BoardFilter } from '@/types/board';

interface BoardState {
  filters: BoardFilter;
  updateFilters: (filters: Partial<BoardFilter>) => void;
  resetFilters: () => void;
}

const baseFilters: BoardFilter = {
  category: undefined,
  owner: undefined,
  search: undefined,
  tag: undefined
};

export const useBoardStore = create<BoardState>()(
  devtools((set) => ({
    filters: baseFilters,
    updateFilters: (filters) =>
      set((state) => ({
        filters: {
          ...state.filters,
          ...filters
        }
      })),
    resetFilters: () => set({ filters: baseFilters })
  }))
);
