export function formatCategoryLabel(category: string | undefined | null): string {
  if (!category) {
    return 'Uncategorized';
  }

  const normalized = category.trim().toUpperCase();

  const overrides: Record<string, string> = {
    BUILDING: 'Building',
    SYSTEM: 'System',
    AUTOMATION: 'Automation',
    PURIFIED_WATER: 'Purified Water',
    ENGINEERING: 'Engineering Systems',
    ENGINEERING_SYSTEMS: 'Engineering Systems',
    PROPERTY_MGMT: 'Property Mgmt',
    RELIABILITY: 'Reliability',
    ALL_SITES: 'All Sites',
    PEOPLE: 'People',
    RH_PW: 'RH-PW',
    GENERAL: 'General'
  };

  if (overrides[normalized]) {
    return overrides[normalized];
  }

  const prettified = normalized
    .split('_')
    .map((segment) => segment.charAt(0) + segment.slice(1).toLowerCase())
    .join(' ');

  return prettified.length > 0 ? prettified : 'Uncategorized';
}
