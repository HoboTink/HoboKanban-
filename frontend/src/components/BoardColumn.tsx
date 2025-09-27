import { Box, Button, Group, Stack, Text, Title } from '@mantine/core';
import { useModals } from '@mantine/modals';
import { IconPlus } from '@tabler/icons-react';

import { BoardCard } from '@/components/BoardCard';
import { CardForm, type CardFormValues } from '@/components/CardForm';
import { useCardMutations } from '@/hooks/useCardMutations';
import type { BoardCard as BoardCardType, BoardColumn as BoardColumnType, CardCategory } from '@/types/board';

type SelectOption = { value: string; label: string };
const STATUS_VALUES: CardFormValues['status'][] = ['BACKLOG', 'IN_PROGRESS', 'REVIEW', 'COMPLETE'];

interface BoardColumnProps {
  column: BoardColumnType;
  boardId: string;
  columnOptions: SelectOption[];
  ownerOptions: SelectOption[];
  categoryOptions: Array<{ value: CardCategory; label: string }>;
}

export function BoardColumn({ column, boardId, columnOptions, ownerOptions, categoryOptions }: BoardColumnProps): JSX.Element {
  const modals = useModals();
  const { createMutation, updateMutation, deleteMutation } = useCardMutations(boardId);

  const defaultCategory = (categoryOptions[0]?.value ?? 'GENERAL') as CardFormValues['category'];

  const openCreateModal = () => {
    const modalId = modals.openModal({
      title: `Add card to ${column.name}`,
      children: (
        <CardForm
          initialValues={{
            columnId: column.id,
            title: '',
            summary: '',
            body: '',
            category: defaultCategory,
            status: STATUS_VALUES.includes(column.id as CardFormValues['status'])
              ? (column.id as CardFormValues['status'])
              : 'BACKLOG',
            priority: column.cards.length + 1,
            ownerId: null,
            tags: []
          }}
          categoryOptions={categoryOptions}
          columnOptions={columnOptions}
          ownerOptions={ownerOptions}
          submitLabel="Create card"
          submitting={createMutation.isPending}
          onCancel={() => modals.closeModal(modalId)}
          onSubmit={async (values) => {
            await createMutation.mutateAsync({
              boardId,
              columnId: values.columnId,
              title: values.title,
              summary: values.summary,
              body: values.body,
              category: values.category,
              status: values.status,
              priority: values.priority,
              tags: values.tags,
              ownerId: values.ownerId ?? undefined
            });
            modals.closeModal(modalId);
          }}
        />
      )
    });
  };

  const openEditModal = (card: BoardCardType) => {
    const modalId = modals.openModal({
      title: `Edit ${card.title}`,
      children: (
        <CardForm
          initialValues={{
            columnId: card.columnId,
            title: card.title,
            summary: card.summary,
            body: card.body,
            category: card.category,
            status: card.status,
            priority: card.priority,
            ownerId: card.ownerId ?? null,
            tags: card.tags
          }}
          categoryOptions={categoryOptions}
          columnOptions={columnOptions}
          ownerOptions={ownerOptions}
          submitLabel="Save changes"
          submitting={updateMutation.isPending}
          onCancel={() => modals.closeModal(modalId)}
          onSubmit={async (values) => {
            await updateMutation.mutateAsync({
              cardId: card.id,
              data: {
                columnId: values.columnId,
                title: values.title,
                summary: values.summary,
                body: values.body,
                category: values.category,
                status: values.status,
                priority: values.priority,
                tags: values.tags,
                ownerId: values.ownerId ?? null
              }
            });
            modals.closeModal(modalId);
          }}
        />
      )
    });
  };

  const handleDelete = (card: BoardCardType) => {
    modals.openConfirmModal({
      title: `Delete ${card.title}?`,
      children: <Text size="sm">This action cannot be undone.</Text>,
      labels: { confirm: 'Delete', cancel: 'Cancel' },
      confirmProps: { color: 'red', loading: deleteMutation.isPending },
      onConfirm: async () => {
        await deleteMutation.mutateAsync(card.id);
      }
    });
  };

  return (
    <Stack gap="sm" style={{ minWidth: 280 }}>
      <Group justify="space-between" align="center">
        <Title order={4}>{column.name}</Title>
        <Text size="sm" c="dimmed">
          {column.cards.length} cards
        </Text>
      </Group>
      <Button leftSection={<IconPlus size={16} />} variant="light" size="xs" onClick={openCreateModal}>
        Add card
      </Button>
      <Stack gap="sm">
        {column.cards.map((card: BoardCardType) => (
          <BoardCard key={card.id} card={card} onEdit={() => openEditModal(card)} onDelete={() => handleDelete(card)} />
        ))}
        {column.cards.length === 0 && (
          <Box c="dimmed" px="sm" py="md" style={{ border: '1px dashed var(--mantine-color-gray-4)', borderRadius: 12 }}>
            <Text size="sm">Drop work items here to start progress.</Text>
          </Box>
        )}
      </Stack>
    </Stack>
  );
}
