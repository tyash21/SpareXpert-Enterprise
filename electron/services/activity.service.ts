import type Database from 'better-sqlite3';
import { createId, nowIso } from '../utils/id';
import { failure, success, type IpcResult } from '../utils/response';
import { getDatabaseConnection } from '../database/sqlite';

export interface ActivityLogRecord {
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

interface ActivityRow {
  id: string;
  entity_type: string;
  entity_id: string;
  action: string;
  description: string;
  performed_by: string;
  performed_by_id: string;
  metadata: string;
  performed_at: string;
}

function getDb(): Database.Database {
  const db = getDatabaseConnection();
  if (!db) {
    throw new Error('Database connection is not initialized.');
  }
  return db;
}

function mapActivity(row: ActivityRow): ActivityLogRecord {
  return {
    id: row.id,
    entityType: row.entity_type,
    entityId: row.entity_id,
    action: row.action,
    description: row.description,
    performedBy: row.performed_by,
    performedById: row.performed_by_id,
    metadata: JSON.parse(row.metadata) as Record<string, string | number | boolean>,
    performedAt: row.performed_at,
  };
}

export function logActivity(input: {
  entityType: string;
  entityId: string;
  action: string;
  description: string;
  performedBy: string;
  performedById: string;
  metadata?: Record<string, string | number | boolean>;
}): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO activity_log (
      id, entity_type, entity_id, action, description, performed_by, performed_by_id, metadata, performed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    createId(),
    input.entityType,
    input.entityId,
    input.action,
    input.description,
    input.performedBy,
    input.performedById,
    JSON.stringify(input.metadata ?? {}),
    nowIso(),
  );
}

export function listRecentActivity(limit = 10): IpcResult<ActivityLogRecord[]> {
  try {
    const db = getDb();
    const rows = db
      .prepare('SELECT * FROM activity_log ORDER BY performed_at DESC LIMIT ?')
      .all(limit) as ActivityRow[];
    return success(rows.map(mapActivity));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load activity log.');
  }
}
