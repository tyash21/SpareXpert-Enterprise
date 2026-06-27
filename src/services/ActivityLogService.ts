import { ipcClient } from '@/services/ipcClient';
import type { ActivityLogEntry } from '@/types/Activity';
import type { IpcResult } from '@/types/Ipc';

class ActivityLogService {
  async listRecent(limit = 10): Promise<IpcResult<ActivityLogEntry[]>> {
    return ipcClient.invoke(() => window.electronAPI!.activity.list<ActivityLogEntry[]>(limit));
  }
}

export const activityLogService = new ActivityLogService();
