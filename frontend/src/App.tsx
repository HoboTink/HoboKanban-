import { AppShell, Burger, Button, Group, ScrollArea, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconBrandTrello } from '@tabler/icons-react';
import { Link, Outlet } from 'react-router-dom';

import { AppNavigation } from '@/layout/AppNavigation';
import { AppRoutes } from '@/routes';

export function App(): JSX.Element {
  const [opened, { toggle }] = useDisclosure(false);

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={{ width: 260, breakpoint: 'sm', collapsed: { mobile: !opened } }}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Toggle navigation" />
            <Group gap="xs">
              <IconBrandTrello size={24} />
              <Title order={3}>KonBon Operations Board</Title>
            </Group>
          </Group>
          <Button
            component={Link}
            to="/help"
            variant="light"
            size="sm"
            aria-label="Open user manual"
          >
            Help
          </Button>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar>
        <ScrollArea h="100%">
          <AppNavigation onNavigate={toggle} />
        </ScrollArea>
      </AppShell.Navbar>
      <AppShell.Main>
        <AppRoutes />
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
