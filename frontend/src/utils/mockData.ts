import type { BoardSnapshot, CardCategory, CardStatus } from '@/types/board';

const now = () => new Date().toISOString();

const createCard = (
  id: string,
  title: string,
  category: CardCategory,
  status: CardStatus,
  priority: number,
  summary: string,
  owner?: string,
  tags: string[] = []
) => ({
  id,
  boardId: bootstrapBoardId,
  columnId: status,
  title,
  category,
  status,
  priority,
  summary,
  body: '',
  owner,
  ownerId: undefined,
  tags,
  updatedAt: now()
});

const bootstrapBoardId = 'bootstrap-board';

export const bootstrapBoard: BoardSnapshot = {
  id: bootstrapBoardId,
  name: 'KonBon Operational Overview',
  description: 'Pilot board bridging facilities, automation, water, and engineering teams.',
  updatedAt: now(),
  columns: [
    {
      id: 'BACKLOG',
      name: 'Backlog',
      position: 1,
      cards: [
        createCard(
          'card-1',
          'Baseline facility walkthrough',
          'BUILDING',
          'BACKLOG',
          2,
          'Schedule updated mechanical walkthrough for Building A.',
          'Jamie',
          ['facility', 'inspection']
        ),
        createCard(
          'card-2',
          'Automation firmware audit',
          'AUTOMATION',
          'BACKLOG',
          3,
          'Compile PLC firmware revisions and map against current standards.',
          'Sam',
          ['audit']
        )
      ]
    },
    {
      id: 'IN_PROGRESS',
      name: 'In Progress',
      position: 2,
      cards: [
        createCard(
          'card-3',
          'Purified water loop sanitization',
          'PURIFIED_WATER',
          'IN_PROGRESS',
          5,
          'Executing sanitization cycle for PW Loop 2; verify conductivity logs after cycle.',
          'Taylor',
          ['sanitization']
        )
      ]
    },
    {
      id: 'REVIEW',
      name: 'Review',
      position: 3,
      cards: [
        createCard(
          'card-4',
          'BMS alert tuning',
          'SYSTEM',
          'REVIEW',
          1,
          'Review updated Building Management System alert thresholds.',
          'Morgan',
          ['bms', 'alerts']
        )
      ]
    },
    {
      id: 'COMPLETE',
      name: 'Complete',
      position: 4,
      cards: [
        createCard(
          'card-5',
          'Engineering change EC-2217',
          'ENGINEERING',
          'COMPLETE',
          4,
          'Closed out EC-2217 for automated valve assemblies; pending documentation upload.',
          'Riley',
          ['change-control']
        )
      ]
    }
  ]
};
