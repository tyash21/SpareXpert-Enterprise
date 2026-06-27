export interface IpcResult<T> {
  success: boolean;
  data: T | null;
  message: string;
}

export function success<T>(data: T, message = 'Operation completed successfully.'): IpcResult<T> {
  return { success: true, data, message };
}

export function failure<T>(message: string, data: T | null = null): IpcResult<T> {
  return { success: false, data, message };
}
