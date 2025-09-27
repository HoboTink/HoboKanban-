import { describe, expect, it } from 'vitest';

import { useBoardStore } from '@/state/boardStore';

describe('board store', () => {
  it('updates filters incrementally', () => {
    const { updateFilters, filters } = useBoardStore.getState();

    expect(filters.category).toBeUndefined();

    updateFilters({ category: 'BUILDING' });
    expect(useBoardStore.getState().filters.category).toBe('BUILDING');

    updateFilters({ search: 'water' });
    const nextFilters = useBoardStore.getState().filters;
    expect(nextFilters.category).toBe('BUILDING');
    expect(nextFilters.search).toBe('water');
  });

  it('resets filters to defaults', () => {
    const { updateFilters, resetFilters } = useBoardStore.getState();

    updateFilters({ category: 'SYSTEM', owner: 'Jamie' });
    resetFilters();

    expect(useBoardStore.getState().filters).toEqual({
      category: undefined,
      owner: undefined,
      search: undefined,
      tag: undefined
    });
  });
});
