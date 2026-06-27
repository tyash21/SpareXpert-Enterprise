import { ipcClient } from '@/services/ipcClient';
import type { ActivityLogEntry } from '@/types/Activity';
import type {
  CategoryDistributionItem,
  ConsumptionTrendItem,
  DashboardStats,
} from '@/types/Dashboard';
import type { IpcResult } from '@/types/Ipc';

class DashboardService {
  async getStats(): Promise<IpcResult<DashboardStats>> {
    return ipcClient.invoke(() => window.electronAPI!.dashboard.getStats<DashboardStats>());
  }

  async getCategoryDistribution(): Promise<IpcResult<CategoryDistributionItem[]>> {
    return ipcClient.invoke(() =>
      window.electronAPI!.dashboard.getCategoryDistribution<CategoryDistributionItem[]>(),
    );
  }

  async getConsumptionTrend(days = 7): Promise<IpcResult<ConsumptionTrendItem[]>> {
    return ipcClient.invoke(() =>
      window.electronAPI!.dashboard.getConsumptionTrend<ConsumptionTrendItem[]>(days),
    );
  }

  async getRecentActivity(limit = 8): Promise<IpcResult<ActivityLogEntry[]>> {
    return ipcClient.invoke(() =>
      window.electronAPI!.dashboard.getRecentActivity<ActivityLogEntry[]>(limit),
    );
  }
}

export const dashboardService = new DashboardService();
