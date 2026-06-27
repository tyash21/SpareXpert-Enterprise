import type { ActivityLogEntry } from '@/types/Activity';

export interface DashboardStats {
  totalSpares: number;
  totalQuantity: number;
  lowStock: number;
  outOfStock: number;
  todaysIssues: number;
  recentUpdates: number;
}

export interface CategoryDistributionItem {
  category: string;
  count: number;
}

export interface ConsumptionTrendItem {
  date: string;
  quantity: number;
}

export interface DashboardData {
  stats: DashboardStats;
  categoryDistribution: CategoryDistributionItem[];
  consumptionTrend: ConsumptionTrendItem[];
  recentActivity: ActivityLogEntry[];
}
