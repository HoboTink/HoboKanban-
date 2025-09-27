import { useMemo } from 'react';
import { ActionIcon, Button, Group, Select, TextInput, Tooltip } from '@mantine/core';
import { IconFilter, IconRefresh, IconSearch } from '@tabler/icons-react';

import type { BoardSnapshot, CardCategory } from '@/types/board';
import { useBoardStore } from '@/state/boardStore';

interface BoardFilterBarProps {
  board: BoardSnapshot;
  categoryOptions: Array<{ value: CardCategory; label: string }>;
}

export function BoardFilterBar({ board, categoryOptions }: BoardFilterBarProps): JSX.Element {
  const { filters, updateFilters, resetFilters } = useBoardStore();

  const ownerOptions = useMemo(() => {
    const owners = new Set<string>();
    board.columns.forEach((column) => {
      column.cards.forEach((card) => {
        if (card.owner) {
          owners.add(card.owner);
        }
      });
    });
    return Array.from(owners).map((owner) => ({ value: owner, label: owner }));
  }, [board.columns]);

  return (
    <Group gap="xs" justify="space-between" wrap="wrap">
      <Group gap="xs" wrap="wrap">
        <TextInput
          placeholder="Search title or summary"
          leftSection={<IconSearch size={16} />}
          value={filters.search ?? ''}
          onChange={(event) => updateFilters({ search: event.currentTarget.value })}
        />
        <Select
          placeholder="Category"
          data={categoryOptions}
          value={filters.category}
          onChange={(value) => updateFilters({ category: value as CardCategory | undefined })}
          clearable
          aria-label="Filter by category"
        />
        <Select
          placeholder="Owner"
          data={ownerOptions}
          value={filters.owner}
          onChange={(value) => updateFilters({ owner: value ?? undefined })}
          clearable
          aria-label="Filter by owner"
        />
      </Group>
      <Group>
        <Tooltip label="Reset filters" withArrow>
          <ActionIcon variant="subtle" aria-label="Reset filters" onClick={resetFilters}>
            <IconRefresh size={18} />
          </ActionIcon>
        </Tooltip>
        <Button leftSection={<IconFilter size={18} />} variant="light">
          Filters
        </Button>
      </Group>
    </Group>
  );
}
