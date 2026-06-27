export interface DatabaseStatus {
  connected: boolean;
  path: string;
  message: string;
}

export interface IpcResult<T> {
  success: boolean;
  data: T | null;
  message: string;
}

export type IpcChannels =
  | 'database:initialize'
  | 'database:getStatus'
  | 'auth:login'
  | 'auth:logout'
  | 'auth:validateSession'
  | 'inventory:list'
  | 'inventory:getById'
  | 'inventory:create'
  | 'inventory:update'
  | 'inventory:delete'
  | 'inventory:issue'
  | 'inventory:listAvailable'
  | 'dashboard:getStats'
  | 'dashboard:getCategoryDistribution'
  | 'dashboard:getConsumptionTrend'
  | 'dashboard:getRecentActivity'
  | 'activity:list'
  | 'search:global';

export const IPC_CHANNELS = {
  DATABASE_INITIALIZE: 'database:initialize' as const,
  DATABASE_GET_STATUS: 'database:getStatus' as const,
  AUTH_LOGIN: 'auth:login' as const,
  AUTH_LOGOUT: 'auth:logout' as const,
  AUTH_VALIDATE_SESSION: 'auth:validateSession' as const,
  INVENTORY_LIST: 'inventory:list' as const,
  INVENTORY_GET_BY_ID: 'inventory:getById' as const,
  INVENTORY_CREATE: 'inventory:create' as const,
  INVENTORY_UPDATE: 'inventory:update' as const,
  INVENTORY_DELETE: 'inventory:delete' as const,
  INVENTORY_ISSUE: 'inventory:issue' as const,
  INVENTORY_LIST_AVAILABLE: 'inventory:listAvailable' as const,
  DASHBOARD_GET_STATS: 'dashboard:getStats' as const,
  DASHBOARD_GET_CATEGORY_DISTRIBUTION: 'dashboard:getCategoryDistribution' as const,
  DASHBOARD_GET_CONSUMPTION_TREND: 'dashboard:getConsumptionTrend' as const,
  DASHBOARD_GET_RECENT_ACTIVITY: 'dashboard:getRecentActivity' as const,
  ACTIVITY_LIST: 'activity:list' as const,
  SEARCH_GLOBAL: 'search:global' as const,
};
