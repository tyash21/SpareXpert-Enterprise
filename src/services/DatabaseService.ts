import { ipcClient } from '@/services/ipcClient';
import type { DatabaseConnectionStatus } from '@/types/Ipc';
import type { IpcResult } from '@/types/Ipc';

class DatabaseService {
  async initialize(): Promise<IpcResult<DatabaseConnectionStatus>> {
    return ipcClient.invoke(async () => {
      const status = await window.electronAPI!.database.initialize();
      return {
        success: status.connected,
        data: status,
        message: status.message,
      };
    });
  }

  async getStatus(): Promise<IpcResult<DatabaseConnectionStatus>> {
    return ipcClient.invoke(async () => {
      const status = await window.electronAPI!.database.getStatus();
      return {
        success: status.connected,
        data: status,
        message: status.message,
      };
    });
  }
}

export const databaseService = new DatabaseService();
