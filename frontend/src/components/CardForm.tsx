import { useMemo, useState } from 'react';
import { Alert, Button, Group, NumberInput, Select, Stack, TextInput, Textarea } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

import type { CardCategory, CardStatus } from '@/types/board';
import { formatCategoryLabel } from '@/utils/category';

const statusOptions: Array<{ value: CardStatus; label: string }> = [
  { value: 'BACKLOG', label: 'Backlog' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'REVIEW', label: 'Review' },
  { value: 'COMPLETE', label: 'Complete' }
];

export interface CardFormValues {
  columnId: string;
  title: string;
  summary?: string;
  body?: string;
  category: CardCategory;
  status: CardStatus;
  priority: number;
  ownerId?: string | null;
  tags: string[];
}

interface CardFormProps {
  initialValues: CardFormValues;
  categoryOptions: Array<{ value: CardCategory; label: string }>;
  columnOptions: Array<{ value: string; label: string }>;
  ownerOptions: Array<{ value: string; label: string }>;
  submitLabel: string;
  onSubmit: (values: CardFormValues) => Promise<void>;
  onCancel: () => void;
  submitting: boolean;
}

export function CardForm({
  initialValues,
  categoryOptions,
  columnOptions,
  ownerOptions,
  submitLabel,
  onSubmit,
  onCancel,
  submitting
}: CardFormProps): JSX.Element {
  const [values, setValues] = useState<CardFormValues>(initialValues);
  const [tagsInput, setTagsInput] = useState(initialValues.tags.join(', '));
  const [error, setError] = useState<string | null>(null);

  const mergedCategoryOptions = useMemo(() => {
    if (!values.category) {
      return categoryOptions;
    }

    const exists = categoryOptions.some((option) => option.value === values.category);
    return exists
      ? categoryOptions
      : [
          ...categoryOptions,
          {
            value: values.category,
            label: formatCategoryLabel(values.category)
          }
        ];
  }, [categoryOptions, values.category]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedTags = tagsInput
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    try {
      await onSubmit({
        ...values,
        tags: normalizedTags
      });
      setError(null);
    } catch {
      setError('We could not save the card. Please check your connection and try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap="md">
        {error && (
          <Alert color="red" icon={<IconAlertCircle size={16} />}>
            {error}
          </Alert>
        )}
        <TextInput
          label="Title"
          placeholder="Describe the work item"
          required
          value={values.title}
          onChange={(event) => setValues((current) => ({ ...current, title: event.currentTarget.value }))}
        />
        <TextInput
          label="Summary"
          placeholder="Short summary"
          value={values.summary ?? ''}
          onChange={(event) => setValues((current) => ({ ...current, summary: event.currentTarget.value }))}
        />
        <Textarea
          label="Details"
          placeholder="Additional context"
          minRows={3}
          value={values.body ?? ''}
          onChange={(event) => setValues((current) => ({ ...current, body: event.currentTarget.value }))}
        />
        <Group grow>
          <Select
            label="Category"
            data={mergedCategoryOptions}
            value={values.category}
            onChange={(value) =>
              setValues((current) => ({ ...current, category: (value as CardCategory) ?? current.category }))
            }
            required
          />
          <Select
            label="Status"
            data={statusOptions}
            value={values.status}
            onChange={(value) =>
              setValues((current) => ({ ...current, status: (value as CardStatus) ?? current.status }))
            }
            required
          />
        </Group>
        <Group grow>
          <Select
            label="Column"
            data={columnOptions}
            value={values.columnId}
            onChange={(value) =>
              setValues((current) => ({ ...current, columnId: value ?? current.columnId }))
            }
            required
          />
          <NumberInput
            label="Priority"
            value={values.priority}
            onChange={(value) =>
              setValues((current) => ({ ...current, priority: typeof value === 'number' ? value : current.priority }))
            }
            min={0}
            max={10}
          />
        </Group>
        <Select
          label="Owner"
          data={[{ value: 'none', label: 'Unassigned' }, ...ownerOptions]}
          value={values.ownerId ?? 'none'}
          onChange={(value) =>
            setValues((current) => ({ ...current, ownerId: value && value !== 'none' ? value : null }))
          }
        />
        <TextInput
          label="Tags"
          placeholder="Comma separated"
          value={tagsInput}
          onChange={(event) => setTagsInput(event.currentTarget.value)}
        />
        <Group justify="flex-end">
          <Button variant="subtle" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting}>
            {submitLabel}
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
