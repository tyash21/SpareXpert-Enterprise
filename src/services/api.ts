import { authService } from '@/services/AuthService';
import { databaseService } from '@/services/DatabaseService';
import type { DatabaseConnectionStatus, IpcResult } from '@/types/Ipc';
import type { AuthSession, LoginCredentials } from '@/types/User';

export type ApiResponse<T> = IpcResult<T>;

class ApiService {
  async initializeDatabase(): Promise<ApiResponse<DatabaseConnectionStatus>> {
    return databaseService.initialize();
  }

  async getDatabaseStatus(): Promise<ApiResponse<DatabaseConnectionStatus>> {
    return databaseService.getStatus();
  }

  async login(credentials: LoginCredentials): Promise<ApiResponse<AuthSession>> {
    return authService.login(credentials);
  }

  async logout(token: string): Promise<ApiResponse<null>> {
    return authService.logout(token);
  }

  async validateSession(token: string): Promise<ApiResponse<AuthSession>> {
    return authService.validateSession(token);
  }
}

export const api = new ApiService();
