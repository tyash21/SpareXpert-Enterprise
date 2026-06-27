import { ipcMain } from 'electron';
import {
  closeDatabaseConnection,
  getDatabaseConnection,
  getDatabasePath,
  initializeDatabaseConnection,
} from '../database/sqlite';
import { runMigrations } from '../database/migrate';
import { login, logout, validateSession } from '../services/auth.service';
import {
  createSpare,
  deleteSpare,
  getSpareById,
  issueSpare,
  listAvailableSpares,
  listSpares,
  updateSpare,
} from '../services/inventory.service';
import {
  getCategoryDistribution,
  getConsumptionTrend,
  getDashboardStats,
  getRecentActivity,
} from '../services/dashboard.service';
import { listRecentActivity } from '../services/activity.service';
import { globalSearch } from '../services/search.service';
import type { DatabaseStatus } from './channels';
import { IPC_CHANNELS } from './channels';

function buildStatus(connected: boolean, message: string): DatabaseStatus {
  return {
    connected,
    path: getDatabasePath(),
    message,
  };
}

export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.DATABASE_INITIALIZE, (): DatabaseStatus => {
    try {
      const db = initializeDatabaseConnection();
      runMigrations(db);
      return buildStatus(true, 'Database initialized successfully with schema migration.');
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to initialize database connection.';
      return buildStatus(false, message);
    }
  });

  ipcMain.handle(IPC_CHANNELS.DATABASE_GET_STATUS, (): DatabaseStatus => {
    const connection = getDatabaseConnection();
    if (connection) {
      return buildStatus(true, 'Database connection is active.');
    }
    return buildStatus(false, 'Database connection has not been initialized.');
  });

  ipcMain.handle(IPC_CHANNELS.AUTH_LOGIN, (_event, payload) => login(payload));
  ipcMain.handle(IPC_CHANNELS.AUTH_LOGOUT, (_event, token: string) => logout(token));
  ipcMain.handle(IPC_CHANNELS.AUTH_VALIDATE_SESSION, (_event, token: string) => validateSession(token));

  ipcMain.handle(IPC_CHANNELS.INVENTORY_LIST, (_event, params) => listSpares(params));
  ipcMain.handle(IPC_CHANNELS.INVENTORY_GET_BY_ID, (_event, id: string) => getSpareById(id));
  ipcMain.handle(IPC_CHANNELS.INVENTORY_CREATE, (_event, payload) =>
    createSpare(payload.input, payload.actor),
  );
  ipcMain.handle(IPC_CHANNELS.INVENTORY_UPDATE, (_event, payload) =>
    updateSpare(payload.id, payload.input, payload.actor),
  );
  ipcMain.handle(IPC_CHANNELS.INVENTORY_DELETE, (_event, payload) =>
    deleteSpare(payload.id, payload.actor),
  );
  ipcMain.handle(IPC_CHANNELS.INVENTORY_ISSUE, (_event, payload) => issueSpare(payload));
  ipcMain.handle(IPC_CHANNELS.INVENTORY_LIST_AVAILABLE, () => listAvailableSpares());

  ipcMain.handle(IPC_CHANNELS.DASHBOARD_GET_STATS, () => getDashboardStats());
  ipcMain.handle(IPC_CHANNELS.DASHBOARD_GET_CATEGORY_DISTRIBUTION, () => getCategoryDistribution());
  ipcMain.handle(IPC_CHANNELS.DASHBOARD_GET_CONSUMPTION_TREND, (_event, days?: number) =>
    getConsumptionTrend(days),
  );
  ipcMain.handle(IPC_CHANNELS.DASHBOARD_GET_RECENT_ACTIVITY, (_event, limit?: number) =>
    getRecentActivity(limit),
  );

  ipcMain.handle(IPC_CHANNELS.ACTIVITY_LIST, (_event, limit?: number) => listRecentActivity(limit));
  ipcMain.handle(IPC_CHANNELS.SEARCH_GLOBAL, (_event, query: string) => globalSearch(query));

  process.on('exit', () => {
    closeDatabaseConnection();
  });
}
