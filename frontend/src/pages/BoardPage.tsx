import { useEffect, useMemo } from 'react';
import { Alert, Anchor, Container, Group, Loader, ScrollArea, Stack, Text, Title } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'react-router-dom';
import { isAxiosError } from 'axios';

import { fetchUsers } from '@/api/userApi';
import { BoardFilterBar } from '@/components/BoardFilterBar';
import { BoardSummary } from '@/components/BoardSummary';
import { BoardColumn } from '@/components/BoardColumn';
import { useBoardData } from '@/hooks/useBoardData';
import { useBoardStore } from '@/state/boardStore';
import type { BoardCard, BoardColumn as BoardColumnType, BoardFilter, BoardSnapshot } from '@/types/board';
import { formatCategoryLabel } from '@/utils/category';

export function BoardPage(): JSX.Element {
  const { boardId } = useParams();
  const [searchParams] = useSearchParams();
  const filters = useBoardStore((state) => state.filters);
  const updateFilters = useBoardStore((state) => state.updateFilters);
  const { data: board, isLoading, error } = useBoardData(boardId);
  const { data: users } = useQuery({ queryKey: ['users'], queryFn: fetchUsers });

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      updateFilters({ category: category.toUpperCase() as BoardFilter['category'] });
    }
  }, [searchParams, updateFilters]);

  const filteredBoard: BoardSnapshot | undefined = useMemo(() => {
    if (!board) {
      return undefined;
    }

    const filteredColumns: BoardColumnType[] = board.columns.map((column) => ({
      ...column,
      cards: column.cards.filter((card) => matchesFilters(card, filters))
    }));

    return {
      ...board,
      columns: filteredColumns
    };
  }, [board, filters]);

  const cardCount = filteredBoard?.columns.reduce((count, column) => count + column.cards.length, 0) ?? 0;

  const columnOptions = board?.columns.map((col) => ({ value: col.id, label: col.name })) ?? [];
  const ownerOptions = users?.map((user) => ({
    value: user.id,
    label: user.name ?? user.email
  })) ?? [];

  const categoryOptions = useMemo(() => {
    if (!board) {
      return [] as Array<{ value: BoardCard['category']; label: string }>;
    }

    const categories = new Set<BoardCard['category']>();
    board.columns.forEach((column) => {
      column.cards.forEach((card) => {
        categories.add(card.category);
      });
    });

    return Array.from(categories)
      .sort((a, b) => formatCategoryLabel(a).localeCompare(formatCategoryLabel(b)))
      .map((category) => ({ value: category, label: formatCategoryLabel(category) }));
  }, [board]);

  return (
    <Container fluid>
      <Stack gap="lg">
        <Stack gap={4}>
          <Title order={2}>{board?.name ?? 'KonBon Operational Board'}</Title>
          <Text size="sm" c="dimmed">
            {board?.description ?? 'Cross-functional visibility across building, systems, automation, purified water, and engineering workflows.'}
          </Text>
        </Stack>

        {board && <BoardFilterBar board={board} categoryOptions={categoryOptions} />}

        {isLoading && (
          <Group justify="center" py="xl">
            <Loader color="blue" />
          </Group>
        )}

        {error && (
          <Alert color="red" icon={<IconAlertCircle size={18} />}>
            Unable to load the board data. Please confirm the database is running and try again.
            <br />
            <Text size="xs" mt="xs" fw={500}>
              {isAxiosError(error) && error.response?.data?.message
                ? `${error.message} (${error.response.data.message})`
                : error instanceof Error
                  ? error.message
                  : String(error)}
            </Text>
          </Alert>
        )}

        {filteredBoard && !isLoading && (
          <Stack gap="lg">
            <BoardSummary board={filteredBoard} />
            <Group justify="space-between" align="center">
              <Text size="sm">
                Showing <strong>{cardCount}</strong> cards after filters.
              </Text>
              <Anchor href="#" c="dimmed" size="sm">
                View saved perspectives
              </Anchor>
            </Group>
            <ScrollArea h="calc(100vh - 220px)" offsetScrollbars>
              <Group gap="md" align="flex-start" wrap="nowrap">
                {filteredBoard.columns.map((column) => (
                  <BoardColumn
                    key={column.id}
                    column={column}
                    boardId={filteredBoard.id}
                    columnOptions={columnOptions}
                    ownerOptions={ownerOptions}
                    categoryOptions={categoryOptions}
                  />
                ))}
              </Group>
            </ScrollArea>
          </Stack>
        )}
      </Stack>
    </Container>
  );
}

function matchesFilters(card: BoardCard, filters: BoardFilter): boolean {
  if (filters.category && card.category !== filters.category) {
    return false;
  }
  if (filters.owner && card.owner !== filters.owner) {
    return false;
  }
  if (filters.search) {
    const search = filters.search.toLowerCase();
    const haystack = `${card.title} ${card.summary} ${card.tags.join(' ')}`.toLowerCase();
    if (!haystack.includes(search)) {
      return false;
    }
  }
  if (filters.tag && !card.tags.includes(filters.tag)) {
    return false;
  }
  return true;
}
