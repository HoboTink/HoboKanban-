import { Badge, Card, Group, Menu, Stack, Text, Tooltip, ActionIcon } from '@mantine/core';
import { IconDotsVertical, IconTrash, IconUser, IconPencil } from '@tabler/icons-react';

import type { BoardCard as BoardCardType } from '@/types/board';
import { dayjs } from '@/utils/dayjs';
import { formatCategoryLabel } from '@/utils/category';

interface BoardCardProps {
  card: BoardCardType;
  onEdit?: () => void;
  onDelete?: () => void;
}

const statusColors: Record<string, string> = {
  BACKLOG: 'gray',
  IN_PROGRESS: 'yellow',
  REVIEW: 'blue',
  COMPLETE: 'green'
};

export function BoardCard({ card, onEdit, onDelete }: BoardCardProps): JSX.Element {
  return (
    <Card shadow="sm" padding="md" radius="md" withBorder>
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <Text fw={600}>{card.title}</Text>
          <Badge color={statusColors[card.status]}>{card.status.replace('_', ' ')}</Badge>
        </Group>
        {(onEdit || onDelete) && (
          <Group justify="flex-end" gap={4}>
            <Menu shadow="md" withinPortal position="bottom-end">
              <Menu.Target>
                <ActionIcon variant="subtle" aria-label="Card actions">
                  <IconDotsVertical size={16} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                {onEdit && (
                  <Menu.Item leftSection={<IconPencil size={16} />} onClick={onEdit}>
                    Edit
                  </Menu.Item>
                )}
                {onDelete && (
                  <Menu.Item leftSection={<IconTrash size={16} />} color="red" onClick={onDelete}>
                    Delete
                  </Menu.Item>
                )}
              </Menu.Dropdown>
            </Menu>
          </Group>
        )}
        <Text size="sm" c="dimmed">
          {card.summary}
        </Text>
        <Group gap="xs">
          <Badge variant="light">{formatCategoryLabel(card.category)}</Badge>
          {card.tags.map((tag) => (
            <Badge key={tag} variant="outline" color="gray">
              {tag}
            </Badge>
          ))}
        </Group>
        <Group justify="space-between" align="center">
          {card.owner ? (
            <Group gap={4}>
              <IconUser size={14} />
              <Text size="sm">{card.owner}</Text>
            </Group>
          ) : (
            <Text size="sm" c="dimmed">
              Unassigned
            </Text>
          )}
          <Tooltip label={`Updated ${dayjs(card.updatedAt).fromNow()}`}>
            <Text size="xs" c="dimmed">
              {dayjs(card.updatedAt).format('MMM D, HH:mm')}
            </Text>
          </Tooltip>
        </Group>
      </Stack>
    </Card>
  );
}
