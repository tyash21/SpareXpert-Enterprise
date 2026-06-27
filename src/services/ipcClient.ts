import type { IpcResult } from '@/types/Ipc';
import { isElectronRuntime } from '@/utils/helpers';

class IpcClient {
  private ensureElectron(): void {
    if (!isElectronRuntime() || !window.electronAPI) {
      throw new Error('This operation requires the SpareXpert desktop runtime.');
    }
  }

  async invoke<T>(handler: () => Promise<IpcResult<T>>): Promise<IpcResult<T>> {
    try {
      this.ensureElectron();
      return await handler();
    } catch (error) {
      return {
        success: false,
        data: null,
        message: error instanceof Error ? error.message : 'Unexpected IPC failure.',
      };
    }
  }
}

export const ipcClient = new IpcClient();
