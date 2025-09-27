export type CardCategory =
  | 'BUILDING'
  | 'SYSTEM'
  | 'AUTOMATION'
  | 'PURIFIED_WATER'
  | 'ENGINEERING'
  | 'ENGINEERING_SYSTEMS'
  | 'PROPERTY_MGMT'
  | 'RELIABILITY'
  | 'ALL_SITES'
  | 'PEOPLE'
  | 'RH_PW'
  | 'GENERAL';

export type CardStatus = 'BACKLOG' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETE';

export interface BoardCard {
  id: string;
  boardId: string;
  columnId: string;
  title: string;
  summary: string;
  body: string;
  category: CardCategory;
  status: CardStatus;
  priority: number;
  owner?: string;
  ownerId?: string | null;
  tags: string[];
  updatedAt: string;
}

export interface BoardColumn {
  id: string;
  name: string;
  position: number;
  cards: BoardCard[];
}

export interface BoardSnapshot {
  id: string;
  name: string;
  description?: string;
  columns: BoardColumn[];
  updatedAt: string;
}

export interface BoardFilter {
  category?: CardCategory;
  tag?: string;
  owner?: string;
  search?: string;
}

export interface BoardSummary {
  currentFocus: string;
  riskCallouts: string[];
}
