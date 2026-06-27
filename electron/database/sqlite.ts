import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';

let database: Database.Database | null = null;
let databasePath = '';

export function initializeDatabaseConnection(): Database.Database {
  if (database) {
    return database;
  }

  databasePath = path.join(app.getPath('userData'), 'sparexpert.db');
  database = new Database(databasePath);
  database.pragma('journal_mode = WAL');
  database.pragma('foreign_keys = ON');

  return database;
}

export function getDatabaseConnection(): Database.Database | null {
  return database;
}

export function getDatabasePath(): string {
  return databasePath;
}

export function closeDatabaseConnection(): void {
  if (database) {
    database.close();
    database = null;
  }
}
