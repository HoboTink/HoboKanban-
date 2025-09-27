import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { PrismaClient, type CardCategory, type CardStatus } from '@prisma/client';
import XLSX from 'xlsx';

const prisma = new PrismaClient();

const BOARD_ID = 'bootstrap-board';
const TRACKER_FILENAME = 'ActionTracker.xlsx';
const TARGET_OWNER = 'Steve';

interface TrackerRow {
  itemNumber: string;
  department: string;
  area: string;
  campus: string;
  description: string;
  startDate: string;
  owner: string;
  targetDate: string;
  status: string;
  comments: string;
}

interface StatusMappingResult {
  columnId: string;
  cardStatus: CardStatus;
}

const columnDefinitions: Array<{ id: string; name: string; position: number }> = [
  { id: 'PLANNING', name: 'Planning / Scheduled', position: 1 },
  { id: 'IN_PROGRESS', name: 'In Progress', position: 2 },
  { id: 'ON_HOLD', name: 'On Hold', position: 3 },
  { id: 'COMPLETE', name: 'Complete', position: 4 }
];

async function main(): Promise<void> {
  const rows = loadTrackerRows();
  if (rows.length === 0) {
    console.info('No tracker rows found to import.');
    return;
  }

  console.info(`Loaded ${rows.length} tracker rows.`);

  const ownerDirectory = await ensureOwners(rows);

  await prisma.board.upsert({
    where: { id: BOARD_ID },
    update: {
      name: 'KonBon Action Tracker',
      description: 'Live sync of the action tracker spreadsheet with KonBon columns.',
      updatedAt: new Date()
    },
    create: {
      id: BOARD_ID,
      name: 'KonBon Action Tracker',
      description: 'Live sync of the action tracker spreadsheet with KonBon columns.'
    }
  });

  await prisma.column.deleteMany({ where: { boardId: BOARD_ID } });

  for (const column of columnDefinitions) {
    await prisma.column.create({
      data: {
        id: column.id,
        name: column.name,
        position: column.position,
        boardId: BOARD_ID
      }
    });
  }

  await prisma.card.deleteMany({ where: { boardId: BOARD_ID } });

  let prioritySeed = rows.length;

  for (const row of rows) {
    const { columnId, cardStatus } = mapStatus(row.status);
    const category = mapDepartment(row.department);
    const ownerId = ownerDirectory.get(row.owner) ?? null;

    const summary = buildSummary(row);
    const body = buildBody(row);
    const tags = buildTags(row);

    await prisma.card.create({
      data: {
        title: row.description,
        summary,
        body,
        status: cardStatus,
        priority: prioritySeed,
        category,
        tags,
        boardId: BOARD_ID,
        columnId,
        ownerId
      }
    });

    prioritySeed -= 1;
  }

  console.info('Imported tracker rows into KonBon board.');
}

function loadTrackerRows(): TrackerRow[] {
  const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
  const trackerPath = path.resolve(projectRoot, TRACKER_FILENAME);

  const workbook = XLSX.readFile(trackerPath, { cellDates: true });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json<Array<string | number | Date>>(sheet, { header: 1, defval: '' });
  const headerRow = rows[0] ?? [];
  const dataRows = rows.slice(1);

  const headerMap = buildHeaderMap(headerRow);

  const records: TrackerRow[] = [];
  for (const cells of dataRows) {
    const rawRecord: Record<string, string> = {};

    headerMap.forEach((header, index) => {
      const cellValue = cells[index];
      if (cellValue === undefined || cellValue === null) {
        rawRecord[header] = '';
        return;
      }

      if (cellValue instanceof Date) {
        rawRecord[header] = cellValue.toISOString();
      } else {
        rawRecord[header] = cellValue.toString();
      }
    });

    const description = rawRecord['Item Description']?.trim();
    if (!description) {
      continue;
    }

    const owner = rawRecord['Owner']?.trim() ?? '';
    if (!owner || !matchesTargetOwner(owner)) {
      continue;
    }

    records.push({
      itemNumber: rawRecord['Item Number']?.trim() ?? '',
      department: rawRecord['Department']?.trim() ?? '',
      area: rawRecord['Area']?.trim() ?? '',
      campus: rawRecord['Campus']?.trim() ?? '',
      description,
      startDate: normalizeDate(rawRecord['Date']),
      owner,
      targetDate: normalizeDate(rawRecord['Target Completion Date']),
      status: rawRecord['Status']?.trim() ?? '',
      comments: rawRecord['Comments']?.trim() ?? ''
    });
  }

  return records;
}

function matchesTargetOwner(owner: string): boolean {
  if (!TARGET_OWNER) {
    return true;
  }

  return owner.trim().toLowerCase() === TARGET_OWNER.toLowerCase();
}

function buildHeaderMap(headerRow: Array<string | number | Date>): string[] {
  const counts = new Map<string, number>();

  return headerRow.map((header, index) => {
    const raw = typeof header === 'string' ? header.trim() : header?.toString() ?? '';
    const base = raw.length > 0 ? raw : `Column${index}`;

    if (base === 'Item') {
      const occurrence = counts.get(base) ?? 0;
      counts.set(base, occurrence + 1);
      return occurrence === 0 ? 'Item Number' : 'Item Description';
    }

    const occurrence = counts.get(base) ?? 0;
    counts.set(base, occurrence + 1);
    return occurrence === 0 ? base : `${base} ${occurrence + 1}`;
  });
}

function mapStatus(status: string): StatusMappingResult {
  const normalized = status.trim().toLowerCase();

  if (normalized.includes('progress')) {
    return { columnId: 'IN_PROGRESS', cardStatus: 'IN_PROGRESS' };
  }
  if (normalized.includes('hold')) {
    return { columnId: 'ON_HOLD', cardStatus: 'REVIEW' };
  }
  if (normalized.includes('complete')) {
    return { columnId: 'COMPLETE', cardStatus: 'COMPLETE' };
  }

  return { columnId: 'PLANNING', cardStatus: 'BACKLOG' };
}

function mapDepartment(department: string): CardCategory {
  const normalized = department.trim().toLowerCase();

  const lookup: Record<string, CardCategory> = {
    automation: 'AUTOMATION',
    'purified water': 'PURIFIED_WATER',
    reliability: 'RELIABILITY',
    'property mgmt': 'PROPERTY_MGMT',
    'property mgmt - steve': 'PROPERTY_MGMT',
    'property mgmts.': 'PROPERTY_MGMT',
    'engineering systems': 'ENGINEERING_SYSTEMS',
    'all sites': 'ALL_SITES',
    people: 'PEOPLE',
    'rh-pw': 'RH_PW'
  };

  return lookup[normalized] ?? 'GENERAL';
}

function normalizeDate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return '';
  }

  const numeric = Number(trimmed);
  if (!Number.isNaN(numeric) && numeric > 0) {
    const epoch = Date.UTC(1899, 11, 30);
    const date = new Date(epoch + numeric * 24 * 60 * 60 * 1000);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString();
  }

  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString();
}

function buildSummary(row: TrackerRow): string {
  const parts: string[] = [];
  if (row.department) {
    parts.push(`Dept: ${row.department}`);
  }
  if (row.area) {
    parts.push(`Area: ${row.area}`);
  }
  if (row.campus) {
    parts.push(`Campus: ${row.campus}`);
  }
  if (row.targetDate) {
    parts.push(`Target: ${formatDate(row.targetDate)}`);
  }

  return parts.length > 0 ? parts.join(' • ') : 'Tracker action item imported from spreadsheet.';
}

function buildBody(row: TrackerRow): string {
  const sections: string[] = [];
  if (row.comments) {
    sections.push(row.comments);
  }

  if (row.startDate) {
    sections.push(`Opened: ${formatDate(row.startDate)}`);
  }
  if (row.targetDate) {
    sections.push(`Target completion: ${formatDate(row.targetDate)}`);
  }

  return sections.join('\n\n');
}

function buildTags(row: TrackerRow): string[] {
  const tags = new Set<string>();

  if (row.area) {
    tags.add(row.area);
  }
  if (row.campus) {
    tags.add(row.campus);
  }
  if (row.status) {
    tags.add(row.status);
  }

  return Array.from(tags);
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

async function ensureOwners(rows: TrackerRow[]): Promise<Map<string, string>> {
  const owners = new Set<string>();
  rows.forEach((row) => {
    const owner = row.owner.trim();
    if (owner) {
      owners.add(owner);
    }
  });

  const ownerDirectory = new Map<string, string>();

  for (const owner of owners) {
    const email = `${slugify(owner)}@action.konbon.test`;
    const result = await prisma.user.upsert({
      where: { email },
      update: { name: owner },
      create: { email, name: owner }
    });

    ownerDirectory.set(owner, result.id);
  }

  return ownerDirectory;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/\.\.+/g, '.')
    .replace(/^\.|\.$/g, '')
    .replace(/^$/, 'owner');
}

main()
  .catch((error) => {
    console.error('Failed to import action tracker rows.', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
