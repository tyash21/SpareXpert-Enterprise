export interface ActivityLogEntry {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  description: string;
  performedBy: string;
  performedById: string;
  metadata: Record<string, string | number | boolean>;
  performedAt: string;
}
