import { Anchor, Container, Divider, Image, List, Stack, Text, Title } from '@mantine/core';
import { IconExternalLink } from '@tabler/icons-react';

import boardOverviewSvg from '@assets/screenshots/board-overview.svg?url';
import filterBarSvg from '@assets/screenshots/filter-bar.svg?url';
import cardEditorSvg from '@assets/screenshots/card-editor.svg?url';

export function HelpPage(): JSX.Element {
  return (
    <Container size="lg" py="xl">
      <Stack gap="lg">
        <Stack gap={4}>
          <Title order={2}>KonBon Board Manual</Title>
          <Text c="dimmed">Quick reference for starting the stack, navigating the board, and editing cards.</Text>
        </Stack>

        <Stack gap="sm">
          <Title order={3}>1. Start the App</Title>
          <Text>
            From Terminal run <code>docker compose up -d --build</code> in the project folder and open{' '}
            <Anchor href="http://localhost:5173" target="_blank" rel="noreferrer">
              http://localhost:5173 <IconExternalLink size={14} style={{ verticalAlign: 'middle' }} />
            </Anchor>
            . Postgres, the API, and the frontend will start automatically.
          </Text>
        </Stack>

        <Divider label="Board overview" labelPosition="center" />
        <Image src={boardOverviewSvg} alt="KonBon board overview" radius="md" />
        <Text>
          Columns reflect the workflow stages. Cards display titles, summaries, categories, tags, owners, and last
          update timestamps.
        </Text>

        <Divider label="Filtering cards" labelPosition="center" />
        <Image src={filterBarSvg} alt="Filter bar controls" radius="md" />
        <List spacing="xs" withPadding>
          <List.Item>Use search to match titles or summaries.</List.Item>
          <List.Item>Select a category or owner to focus on specific work streams.</List.Item>
          <List.Item>Click the reset icon to clear every filter.</List.Item>
        </List>

        <Divider label="Editing cards" labelPosition="center" />
        <Text>
          Use the **Add card** button inside any column to open the editor. Fill in the fields, choose a column and
          owner, then press <strong>Create card</strong>. Existing cards have a menu with **Edit** and **Delete**
          actions.
        </Text>
        <Image src={cardEditorSvg} alt="Editing a card inside KonBon" radius="md" />
        <List spacing="xs" withPadding>
          <List.Item>Changing the column or status moves the card between workflow stages immediately.</List.Item>
          <List.Item>Assign “Unassigned” if no owner should be attached yet.</List.Item>
          <List.Item>Deleting a card permanently removes it from the database—there’s no recycle bin yet.</List.Item>
        </List>
      </Stack>
    </Container>
  );
}
