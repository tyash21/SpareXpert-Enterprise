import type Database from 'better-sqlite3';
import { DEFAULT_ADMIN } from '../constants/defaults';
import { createId, nowIso } from '../utils/id';
import { hashPassword } from '../utils/password';
import { SCHEMA_STATEMENTS } from './schema';

export function runMigrations(db: Database.Database): void {
  db.transaction(() => {
    for (const statement of SCHEMA_STATEMENTS) {
      db.exec(statement);
    }
    seedDefaultAdmin(db);
  })();
}

function seedDefaultAdmin(db: Database.Database): void {
  const countRow = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
  if (countRow.count > 0) {
    return;
  }

  const timestamp = nowIso();
  db.prepare(
    `INSERT INTO users (
      id, employee_id, username, password_hash, full_name, email, role, department, is_active, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
  ).run(
    createId(),
    DEFAULT_ADMIN.employeeId,
    DEFAULT_ADMIN.username,
    hashPassword(DEFAULT_ADMIN.password),
    DEFAULT_ADMIN.fullName,
    DEFAULT_ADMIN.email,
    DEFAULT_ADMIN.role,
    DEFAULT_ADMIN.department,
    timestamp,
    timestamp,
  );
}
