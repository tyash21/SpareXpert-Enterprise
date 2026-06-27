import type { DatabaseConnectionStatus } from '@/types/Ipc';
import { databaseService } from '@/services/DatabaseService';

class SQLiteService {
  async initialize(): Promise<DatabaseConnectionStatus> {
    const response = await databaseService.initialize();
    if (!response.success || !response.data) {
      return {
        connected: false,
        path: '',
        message: response.message,
      };
    }
    return response.data;
  }

  async getStatus(): Promise<DatabaseConnectionStatus> {
    const response = await databaseService.getStatus();
    if (!response.success || !response.data) {
      return {
        connected: false,
        path: '',
        message: response.message,
      };
    }
    return response.data;
  }
}

export const sqliteService = new SQLiteService();

export async function initializeDatabase(): Promise<DatabaseConnectionStatus> {
  return sqliteService.initialize();
}

export async function getDatabaseStatus(): Promise<DatabaseConnectionStatus> {
  return sqliteService.getStatus();
}

export type { DatabaseConnectionStatus };
