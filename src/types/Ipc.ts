export interface IpcResult<T> {
  success: boolean;
  data: T | null;
  message: string;
}

export interface DatabaseConnectionStatus {
  connected: boolean;
  path: string;
  message: string;
}
