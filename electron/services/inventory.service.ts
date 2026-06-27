import type Database from 'better-sqlite3';
import { createId, nowIso } from '../utils/id';
import { failure, success, type IpcResult } from '../utils/response';
import { getDatabaseConnection } from '../database/sqlite';
import { logActivity } from './activity.service';

export type SpareStatus = 'available' | 'low_stock' | 'out_of_stock';

export interface SpareRecord {
  id: string;
  sapCode: string;
  materialDescription: string;
  simpleDescription: string;
  category: string;
  location: string;
  application: string;
  unit: string;
  quantityOnHand: number;
  minimumStock: number;
  maximumStock: number;
  status: SpareStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SpareInput {
  sapCode: string;
  materialDescription: string;
  simpleDescription: string;
  category: string;
  location: string;
  application: string;
  unit: string;
  quantityOnHand: number;
  minimumStock: number;
  maximumStock: number;
}

export interface SpareListParams {
  page: number;
  pageSize: number;
  sortField?: keyof SpareRecord;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface SpareListResult {
  rows: SpareRecord[];
  total: number;
}

export interface IssueSpareInput {
  spareId: string;
  quantity: number;
  purpose: string;
  issuedTo: string;
  department: string;
  issuedBy: string;
  issuedById: string;
}

export interface ConsumptionRecord {
  id: string;
  spareId: string;
  sapCode: string;
  materialDescription: string;
  quantityIssued: number;
  quantityRemaining: number;
  issuedTo: string;
  department: string;
  purpose: string;
  issuedBy: string;
  issuedById: string;
  issuedAt: string;
}

interface SpareRow {
  id: string;
  sap_code: string;
  material_description: string;
  simple_description: string;
  category: string;
  location: string;
  application: string;
  unit: string;
  quantity_on_hand: number;
  minimum_stock: number;
  maximum_stock: number;
  created_at: string;
  updated_at: string;
}

const SORTABLE_FIELDS: Record<string, string> = {
  sapCode: 'sap_code',
  materialDescription: 'material_description',
  simpleDescription: 'simple_description',
  category: 'category',
  location: 'location',
  application: 'application',
  unit: 'unit',
  quantityOnHand: 'quantity_on_hand',
  minimumStock: 'minimum_stock',
  maximumStock: 'maximum_stock',
  createdAt: 'created_at',
  updatedAt: 'updated_at',
};

function getDb(): Database.Database {
  const db = getDatabaseConnection();
  if (!db) {
    throw new Error('Database connection is not initialized.');
  }
  return db;
}

export function computeStatus(quantityOnHand: number, minimumStock: number): SpareStatus {
  if (quantityOnHand <= 0) {
    return 'out_of_stock';
  }
  if (quantityOnHand <= minimumStock) {
    return 'low_stock';
  }
  return 'available';
}

function mapSpare(row: SpareRow): SpareRecord {
  return {
    id: row.id,
    sapCode: row.sap_code,
    materialDescription: row.material_description,
    simpleDescription: row.simple_description,
    category: row.category,
    location: row.location,
    application: row.application,
    unit: row.unit,
    quantityOnHand: row.quantity_on_hand,
    minimumStock: row.minimum_stock,
    maximumStock: row.maximum_stock,
    status: computeStatus(row.quantity_on_hand, row.minimum_stock),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function buildSearchClause(search?: string): { clause: string; params: string[] } {
  if (!search?.trim()) {
    return { clause: '', params: [] };
  }

  const term = `%${search.trim()}%`;
  return {
    clause: `WHERE (
      sap_code LIKE ? OR
      material_description LIKE ? OR
      simple_description LIKE ? OR
      category LIKE ? OR
      location LIKE ? OR
      application LIKE ?
    )`,
    params: [term, term, term, term, term, term],
  };
}

export function listSpares(params: SpareListParams): IpcResult<SpareListResult> {
  try {
    const db = getDb();
    const page = Math.max(params.page, 1);
    const pageSize = Math.min(Math.max(params.pageSize, 1), 100);
    const offset = (page - 1) * pageSize;
    const { clause, params: searchParams } = buildSearchClause(params.search);
    const sortColumn = SORTABLE_FIELDS[params.sortField ?? 'updatedAt'] ?? 'updated_at';
    const sortOrder = params.sortOrder === 'asc' ? 'ASC' : 'DESC';

    const totalRow = db
      .prepare(`SELECT COUNT(*) as count FROM spares ${clause}`)
      .get(...searchParams) as { count: number };

    const rows = db
      .prepare(
        `SELECT * FROM spares ${clause}
         ORDER BY ${sortColumn} ${sortOrder}
         LIMIT ? OFFSET ?`,
      )
      .all(...searchParams, pageSize, offset) as SpareRow[];

    return success({
      rows: rows.map(mapSpare),
      total: totalRow.count,
    });
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load inventory.');
  }
}

export function getSpareById(id: string): IpcResult<SpareRecord> {
  try {
    const db = getDb();
    const row = db.prepare('SELECT * FROM spares WHERE id = ?').get(id) as SpareRow | undefined;
    if (!row) {
      return failure('Spare record not found.');
    }
    return success(mapSpare(row));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load spare details.');
  }
}

export function createSpare(
  input: SpareInput,
  actor: { name: string; id: string },
): IpcResult<SpareRecord> {
  try {
    const db = getDb();
    const id = createId();
    const timestamp = nowIso();

    db.prepare(
      `INSERT INTO spares (
        id, sap_code, material_description, simple_description, category, location, application,
        unit, quantity_on_hand, minimum_stock, maximum_stock, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      id,
      input.sapCode.trim(),
      input.materialDescription.trim(),
      input.simpleDescription.trim(),
      input.category.trim(),
      input.location.trim(),
      input.application.trim(),
      input.unit.trim(),
      input.quantityOnHand,
      input.minimumStock,
      input.maximumStock,
      timestamp,
      timestamp,
    );

    logActivity({
      entityType: 'spare',
      entityId: id,
      action: 'create',
      description: `Created spare ${input.sapCode}`,
      performedBy: actor.name,
      performedById: actor.id,
      metadata: { sapCode: input.sapCode },
    });

    return getSpareById(id);
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return failure('SAP Code already exists in inventory.');
    }
    return failure(error instanceof Error ? error.message : 'Unable to create spare.');
  }
}

export function updateSpare(
  id: string,
  input: SpareInput,
  actor: { name: string; id: string },
): IpcResult<SpareRecord> {
  try {
    const db = getDb();
    const existing = db.prepare('SELECT id FROM spares WHERE id = ?').get(id);
    if (!existing) {
      return failure('Spare record not found.');
    }

    const timestamp = nowIso();
    db.prepare(
      `UPDATE spares SET
        sap_code = ?, material_description = ?, simple_description = ?, category = ?,
        location = ?, application = ?, unit = ?, quantity_on_hand = ?, minimum_stock = ?,
        maximum_stock = ?, updated_at = ?
       WHERE id = ?`,
    ).run(
      input.sapCode.trim(),
      input.materialDescription.trim(),
      input.simpleDescription.trim(),
      input.category.trim(),
      input.location.trim(),
      input.application.trim(),
      input.unit.trim(),
      input.quantityOnHand,
      input.minimumStock,
      input.maximumStock,
      timestamp,
      id,
    );

    logActivity({
      entityType: 'spare',
      entityId: id,
      action: 'update',
      description: `Updated spare ${input.sapCode}`,
      performedBy: actor.name,
      performedById: actor.id,
      metadata: { sapCode: input.sapCode },
    });

    return getSpareById(id);
  } catch (error) {
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return failure('SAP Code already exists in inventory.');
    }
    return failure(error instanceof Error ? error.message : 'Unable to update spare.');
  }
}

export function deleteSpare(id: string, actor: { name: string; id: string }): IpcResult<null> {
  try {
    const db = getDb();
    const row = db.prepare('SELECT sap_code FROM spares WHERE id = ?').get(id) as
      | { sap_code: string }
      | undefined;

    if (!row) {
      return failure('Spare record not found.');
    }

    db.prepare('DELETE FROM spares WHERE id = ?').run(id);

    logActivity({
      entityType: 'spare',
      entityId: id,
      action: 'delete',
      description: `Deleted spare ${row.sap_code}`,
      performedBy: actor.name,
      performedById: actor.id,
      metadata: { sapCode: row.sap_code },
    });

    return success(null, 'Spare deleted successfully.');
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to delete spare.');
  }
}

export function issueSpare(input: IssueSpareInput): IpcResult<ConsumptionRecord> {
  try {
    const db = getDb();
    const transaction = db.transaction(() => {
      const spare = db.prepare('SELECT * FROM spares WHERE id = ?').get(input.spareId) as
        | SpareRow
        | undefined;

      if (!spare) {
        throw new Error('Spare record not found.');
      }

      if (input.quantity <= 0) {
        throw new Error('Issue quantity must be greater than zero.');
      }

      if (input.quantity > spare.quantity_on_hand) {
        throw new Error('Issue quantity exceeds available stock.');
      }

      const remaining = spare.quantity_on_hand - input.quantity;
      const timestamp = nowIso();

      db.prepare('UPDATE spares SET quantity_on_hand = ?, updated_at = ? WHERE id = ?').run(
        remaining,
        timestamp,
        input.spareId,
      );

      const consumptionId = createId();
      db.prepare(
        `INSERT INTO consumption_history (
          id, spare_id, sap_code, material_description, quantity_issued, quantity_remaining,
          issued_to, department, purpose, issued_by, issued_by_id, issued_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        consumptionId,
        spare.id,
        spare.sap_code,
        spare.material_description,
        input.quantity,
        remaining,
        input.issuedTo.trim(),
        input.department.trim(),
        input.purpose.trim(),
        input.issuedBy,
        input.issuedById,
        timestamp,
      );

      logActivity({
        entityType: 'issue',
        entityId: consumptionId,
        action: 'issue',
        description: `Issued ${input.quantity} ${spare.unit} of ${spare.sap_code} to ${input.issuedTo}`,
        performedBy: input.issuedBy,
        performedById: input.issuedById,
        metadata: {
          sapCode: spare.sap_code,
          quantityIssued: input.quantity,
          quantityRemaining: remaining,
        },
      });

      return {
        id: consumptionId,
        spareId: spare.id,
        sapCode: spare.sap_code,
        materialDescription: spare.material_description,
        quantityIssued: input.quantity,
        quantityRemaining: remaining,
        issuedTo: input.issuedTo.trim(),
        department: input.department.trim(),
        purpose: input.purpose.trim(),
        issuedBy: input.issuedBy,
        issuedById: input.issuedById,
        issuedAt: timestamp,
      } satisfies ConsumptionRecord;
    });

    return success(transaction(), 'Spare issued successfully.');
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to issue spare.');
  }
}

export function searchSpares(query: string, limit = 8): IpcResult<SpareRecord[]> {
  try {
    const db = getDb();
    const term = `%${query.trim()}%`;
    const rows = db
      .prepare(
        `SELECT * FROM spares
         WHERE sap_code LIKE ? OR material_description LIKE ? OR simple_description LIKE ?
         ORDER BY updated_at DESC
         LIMIT ?`,
      )
      .all(term, term, term, limit) as SpareRow[];

    return success(rows.map(mapSpare));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to search inventory.');
  }
}

export function listAvailableSpares(): IpcResult<SpareRecord[]> {
  try {
    const db = getDb();
    const rows = db
      .prepare('SELECT * FROM spares WHERE quantity_on_hand > 0 ORDER BY material_description ASC')
      .all() as SpareRow[];
    return success(rows.map(mapSpare));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load available spares.');
  }
}
