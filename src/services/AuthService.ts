import { ipcClient } from '@/services/ipcClient';
import type { IpcResult } from '@/types/Ipc';
import type { AuthSession, LoginCredentials } from '@/types/User';

class AuthService {
  async login(credentials: LoginCredentials): Promise<IpcResult<AuthSession>> {
    return ipcClient.invoke(() => window.electronAPI!.auth.login<AuthSession>(credentials));
  }

  async logout(token: string): Promise<IpcResult<null>> {
    return ipcClient.invoke(() => window.electronAPI!.auth.logout(token));
  }

  async validateSession(token: string): Promise<IpcResult<AuthSession>> {
    return ipcClient.invoke(() => window.electronAPI!.auth.validateSession<AuthSession>(token));
  }
}

export const authService = new AuthService();
