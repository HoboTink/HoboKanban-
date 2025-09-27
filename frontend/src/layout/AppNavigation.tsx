import { Badge, Group, NavLink, Stack, Text, Title } from '@mantine/core';
import {
  IconBook,
  IconBuildingEstate,
  IconDeviceDesktopAnalytics,
  IconDroplet,
  IconRobot,
  IconSettingsAutomation
} from '@tabler/icons-react';
import { Link, useLocation } from 'react-router-dom';

const categories = [
  {
    key: 'building',
    label: 'Building',
    description: 'Structure, envelope, and facilities readiness',
    icon: <IconBuildingEstate size={18} />
  },
  {
    key: 'system',
    label: 'System',
    description: 'Core systems and maintenance tasks',
    icon: <IconDeviceDesktopAnalytics size={18} />
  },
  {
    key: 'automation',
    label: 'Automation',
    description: 'Controls, PLCs, and robotics',
    icon: <IconSettingsAutomation size={18} />
  },
  {
    key: 'purified_water',
    label: 'Purified Water',
    description: 'Water plants, filtration, and monitoring',
    icon: <IconDroplet size={18} />
  },
  {
    key: 'engineering',
    label: 'Engineering Systems',
    description: 'Capital projects and sustaining engineering',
    icon: <IconRobot size={18} />
  }
];

interface AppNavigationProps {
  onNavigate?: () => void;
}

export function AppNavigation({ onNavigate }: AppNavigationProps): JSX.Element {
  const location = useLocation();

  return (
    <Stack px="md" py="lg" gap="lg">
      <Stack gap={2}>
        <Title order={5}>Knowledge Views</Title>
        <Text size="sm" c="dimmed">
          Switch between operational categories and saved perspectives.
        </Text>
      </Stack>
      <NavLink
        component={Link}
        to="/help"
        label={
          <Group gap="xs">
            <IconBook size={18} />
            <Text fw={500}>Help &amp; Manual</Text>
          </Group>
        }
        description="Open the full KonBon user guide"
        active={location.pathname === '/help'}
        onClick={onNavigate}
      />
      <Stack>
        {categories.map((category) => (
          <NavLink
            key={category.key}
            component={Link}
            to={{ pathname: '/', search: `?category=${category.key}` }}
            label={
              <Group gap="xs">
                {category.icon}
                <Text fw={500}>{category.label}</Text>
              </Group>
            }
            description={category.description}
            rightSection={<Badge variant="light">Live</Badge>}
            active={location.search.includes(category.key)}
            onClick={onNavigate}
          />
        ))}
      </Stack>
    </Stack>
  );
}
