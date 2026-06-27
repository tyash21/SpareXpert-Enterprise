export interface HistoryEntry {
  id: string;
  entityType: HistoryEntityType;
  entityId: string;
  action: HistoryAction;
  description: string;
  performedBy: string;
  performedAt: string;
  metadata: Record<string, string | number | boolean>;
}

export type HistoryEntityType =
  | 'spare'
  | 'issue'
  | 'inventory'
  | 'user'
  | 'import'
  | 'export';

export type HistoryAction =
  | 'create'
  | 'update'
  | 'delete'
  | 'issue'
  | 'return'
  | 'import'
  | 'export';

export interface HistoryFilter {
  entityType?: HistoryEntityType;
  action?: HistoryAction;
  startDate?: string;
  endDate?: string;
  searchQuery?: string;
}
