import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS, type DatabaseStatus, type IpcChannels, type IpcResult } from './ipc/channels';

const electronAPI = {
  platform: process.platform,
  database: {
    initialize: (): Promise<DatabaseStatus> =>
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE_INITIALIZE),
    getStatus: (): Promise<DatabaseStatus> =>
      ipcRenderer.invoke(IPC_CHANNELS.DATABASE_GET_STATUS),
  },
  auth: {
    login: <T>(payload: unknown): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.AUTH_LOGIN, payload),
    logout: (token: string): Promise<IpcResult<null>> =>
      ipcRenderer.invoke(IPC_CHANNELS.AUTH_LOGOUT, token),
    validateSession: <T>(token: string): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.AUTH_VALIDATE_SESSION, token),
  },
  inventory: {
    list: <T>(params: unknown): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_LIST, params),
    getById: <T>(id: string): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_GET_BY_ID, id),
    create: <T>(payload: unknown): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_CREATE, payload),
    update: <T>(payload: unknown): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_UPDATE, payload),
    delete: (payload: unknown): Promise<IpcResult<null>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_DELETE, payload),
    issue: <T>(payload: unknown): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_ISSUE, payload),
    listAvailable: <T>(): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.INVENTORY_LIST_AVAILABLE),
  },
  dashboard: {
    getStats: <T>(): Promise<IpcResult<T>> => ipcRenderer.invoke(IPC_CHANNELS.DASHBOARD_GET_STATS),
    getCategoryDistribution: <T>(): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.DASHBOARD_GET_CATEGORY_DISTRIBUTION),
    getConsumptionTrend: <T>(days?: number): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.DASHBOARD_GET_CONSUMPTION_TREND, days),
    getRecentActivity: <T>(limit?: number): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.DASHBOARD_GET_RECENT_ACTIVITY, limit),
  },
  activity: {
    list: <T>(limit?: number): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.ACTIVITY_LIST, limit),
  },
  search: {
    global: <T>(query: string): Promise<IpcResult<T>> =>
      ipcRenderer.invoke(IPC_CHANNELS.SEARCH_GLOBAL, query),
  },
  invoke: <T>(channel: IpcChannels, ...args: unknown[]): Promise<T> =>
    ipcRenderer.invoke(channel, ...args),
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);

export type ElectronAPI = typeof electronAPI;
