import type Database from 'better-sqlite3';
import { createId, nowIso } from '../utils/id';
import { failure, success, type IpcResult } from '../utils/response';
import { getDatabaseConnection } from '../database/sqlite';
import {
  DEFAULT_ADMIN,
  REMEMBER_ME_DURATION_DAYS,
  SESSION_DURATION_HOURS,
} from '../constants/defaults';
import { verifyPassword } from '../utils/password';

export interface UserRecord {
  id: string;
  employeeId: string;
  username: string;
  fullName: string;
  email: string;
  role: 'admin' | 'electrician';
  department: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthSessionRecord {
  user: UserRecord;
  token: string;
  expiresAt: string;
}

export interface LoginPayload {
  username: string;
  password: string;
  rememberMe: boolean;
}

interface UserRow {
  id: string;
  employee_id: string;
  username: string;
  full_name: string;
  email: string;
  role: 'admin' | 'electrician';
  department: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

function getDb(): Database.Database {
  const db = getDatabaseConnection();
  if (!db) {
    throw new Error('Database connection is not initialized.');
  }
  return db;
}

function mapUser(row: UserRow): UserRecord {
  return {
    id: row.id,
    employeeId: row.employee_id,
    username: row.username,
    fullName: row.full_name,
    email: row.email,
    role: row.role,
    department: row.department,
    isActive: row.is_active === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function createExpiryDate(rememberMe: boolean): string {
  const expiresAt = new Date();
  if (rememberMe) {
    expiresAt.setDate(expiresAt.getDate() + REMEMBER_ME_DURATION_DAYS);
  } else {
    expiresAt.setHours(expiresAt.getHours() + SESSION_DURATION_HOURS);
  }
  return expiresAt.toISOString();
}

export function login(payload: LoginPayload): IpcResult<AuthSessionRecord> {
  try {
    const db = getDb();
    const userRow = db
      .prepare(
        `SELECT * FROM users
         WHERE (username = ? OR employee_id = ?) AND is_active = 1`,
      )
      .get(payload.username, payload.username) as (UserRow & { password_hash: string }) | undefined;

    if (!userRow) {
      return failure('Invalid username or password.');
    }

    if (!verifyPassword(payload.password, userRow.password_hash)) {
      return failure('Invalid username or password.');
    }

    const token = createId();
    const expiresAt = createExpiryDate(payload.rememberMe);
    const sessionId = createId();
    const createdAt = nowIso();

    db.prepare(
      `INSERT INTO sessions (id, user_id, token, remember_me, expires_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
    ).run(sessionId, userRow.id, token, payload.rememberMe ? 1 : 0, expiresAt, createdAt);

    return success(
      {
        user: mapUser(userRow),
        token,
        expiresAt,
      },
      'Signed in successfully.',
    );
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to sign in.');
  }
}

export function logout(token: string): IpcResult<null> {
  try {
    const db = getDb();
    db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    return success(null, 'Signed out successfully.');
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to sign out.');
  }
}

export function validateSession(token: string): IpcResult<AuthSessionRecord> {
  try {
    const db = getDb();
    const row = db
      .prepare(
        `SELECT s.token, s.expires_at, u.*
         FROM sessions s
         INNER JOIN users u ON u.id = s.user_id
         WHERE s.token = ? AND u.is_active = 1`,
      )
      .get(token) as (UserRow & { token: string; expires_at: string }) | undefined;

    if (!row) {
      return failure('Session is invalid or has expired.');
    }

    if (new Date(row.expires_at).getTime() < Date.now()) {
      db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
      return failure('Session has expired. Please sign in again.');
    }

    return success({
      user: mapUser(row),
      token: row.token,
      expiresAt: row.expires_at,
    });
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to validate session.');
  }
}

export function getDefaultAdminHint(): string {
  return `Default administrator: ${DEFAULT_ADMIN.username} / ${DEFAULT_ADMIN.password}`;
}
