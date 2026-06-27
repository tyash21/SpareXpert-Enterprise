/// <reference types="vite/client" />

import type { DatabaseConnectionStatus, IpcResult } from '@/types/Ipc';

interface ElectronAPI {
  platform: NodeJS.Platform;
  database: {
    initialize: () => Promise<DatabaseConnectionStatus>;
    getStatus: () => Promise<DatabaseConnectionStatus>;
  };
  auth: {
    login: <T>(payload: unknown) => Promise<IpcResult<T>>;
    logout: (token: string) => Promise<IpcResult<null>>;
    validateSession: <T>(token: string) => Promise<IpcResult<T>>;
  };
  inventory: {
    list: <T>(params: unknown) => Promise<IpcResult<T>>;
    getById: <T>(id: string) => Promise<IpcResult<T>>;
    create: <T>(payload: unknown) => Promise<IpcResult<T>>;
    update: <T>(payload: unknown) => Promise<IpcResult<T>>;
    delete: (payload: unknown) => Promise<IpcResult<null>>;
    issue: <T>(payload: unknown) => Promise<IpcResult<T>>;
    listAvailable: <T>() => Promise<IpcResult<T>>;
  };
  dashboard: {
    getStats: <T>() => Promise<IpcResult<T>>;
    getCategoryDistribution: <T>() => Promise<IpcResult<T>>;
    getConsumptionTrend: <T>(days?: number) => Promise<IpcResult<T>>;
    getRecentActivity: <T>(limit?: number) => Promise<IpcResult<T>>;
  };
  activity: {
    list: <T>(limit?: number) => Promise<IpcResult<T>>;
  };
  search: {
    global: <T>(query: string) => Promise<IpcResult<T>>;
  };
  invoke: <T>(channel: string, ...args: unknown[]) => Promise<T>;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}

export {};
