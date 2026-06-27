import { failure, success, type IpcResult } from '../utils/response';
import { searchSpares, type SpareRecord } from './inventory.service';

export interface SearchResultItem {
  id: string;
  type: 'spare' | 'navigation' | 'command';
  label: string;
  description: string;
  path?: string;
  action?: string;
}

const NAVIGATION_ITEMS = [
  { id: 'control-center', label: 'Control Center', path: '/control-center' },
  { id: 'inventory', label: 'Inventory', path: '/inventory' },
  { id: 'excel-tools', label: 'Excel Tools', path: '/excel-tools' },
  { id: 'spare-issue', label: 'Spare Issue', path: '/spare-issue' },
  { id: 'history', label: 'Consumption History', path: '/history' },
  { id: 'users', label: 'User Management', path: '/users' },
  { id: 'reports', label: 'Reports', path: '/reports' },
  { id: 'settings', label: 'Settings', path: '/settings' },
];

const COMMAND_ITEMS = [
  { id: 'add-spare', label: 'Add Spare', description: 'Create a new spare inventory record', action: 'inventory:add' },
  { id: 'issue-spare', label: 'Issue Spare', description: 'Open spare issue workflow', path: '/spare-issue' },
  { id: 'view-inventory', label: 'View Inventory', description: 'Open inventory module', path: '/inventory' },
];

function mapSpareResults(spares: SpareRecord[]): SearchResultItem[] {
  return spares.map((spare) => ({
    id: spare.id,
    type: 'spare',
    label: spare.sapCode,
    description: spare.materialDescription,
    path: '/inventory',
    action: `spare:${spare.id}`,
  }));
}

export function globalSearch(query: string): IpcResult<SearchResultItem[]> {
  try {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return success([]);
    }

    const navigationMatches = NAVIGATION_ITEMS.filter((item) =>
      item.label.toLowerCase().includes(normalized),
    ).map((item) => ({
      id: item.id,
      type: 'navigation' as const,
      label: item.label,
      description: 'Navigation',
      path: item.path,
    }));

    const commandMatches = COMMAND_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized),
    ).map((item) => ({
      id: item.id,
      type: 'command' as const,
      label: item.label,
      description: item.description,
      path: item.path,
      action: item.action,
    }));

    const spareResult = searchSpares(query, 8);
    const spareMatches = spareResult.success && spareResult.data ? mapSpareResults(spareResult.data) : [];

    return success([...commandMatches, ...navigationMatches, ...spareMatches].slice(0, 12));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to perform search.');
  }
}
