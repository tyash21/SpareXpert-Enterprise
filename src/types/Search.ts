export interface SearchResultItem {
  id: string;
  type: 'spare' | 'navigation' | 'command';
  label: string;
  description: string;
  path?: string;
  action?: string;
}
