import { Card, Group, Progress, Stack, Text, Tooltip } from '@mantine/core';

import type { BoardSnapshot } from '@/types/board';

type SummaryMetric = {
  label: string;
  value: number;
  color: string;
};

export function BoardSummary({ board }: { board: BoardSnapshot }): JSX.Element {
  const metrics: SummaryMetric[] = board.columns.map((column) => ({
    label: column.name,
    value: column.cards.length,
    color: pickColor(column.id)
  }));

  const totalCards = metrics.reduce((sum, metric) => sum + metric.value, 0);

  return (
    <Card withBorder radius="md" padding="md">
      <Stack gap="xs">
        <Group justify="space-between">
          <Text fw={600}>Board Pulse</Text>
          <Tooltip label={`Updated ${new Date(board.updatedAt).toLocaleString()}`} withArrow>
            <Text size="xs" c="dimmed">
              live snapshot
            </Text>
          </Tooltip>
        </Group>
        <Progress.Root size="lg">
          {metrics.map((metric) => (
            <Progress.Section
              key={metric.label}
              value={totalCards === 0 ? 0 : (metric.value / totalCards) * 100}
              color={metric.color}
            />
          ))}
        </Progress.Root>
        <Group gap="lg">
          {metrics.map((metric) => (
            <Stack key={metric.label} gap={0}>
              <Text fw={600}>{metric.value}</Text>
              <Text size="xs" c="dimmed">
                {metric.label}
              </Text>
            </Stack>
          ))}
        </Group>
      </Stack>
    </Card>
  );
}

function pickColor(columnId: string): string {
  if (columnId.includes('IN_PROGRESS')) {
    return 'yellow';
  }
  if (columnId.includes('HOLD') || columnId.includes('REVIEW')) {
    return 'blue';
  }
  if (columnId.includes('COMPLETE')) {
    return 'green';
  }
  return 'gray';
}
