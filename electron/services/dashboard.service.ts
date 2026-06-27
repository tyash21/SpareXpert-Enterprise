import { failure, success, type IpcResult } from '../utils/response';
import { getDatabaseConnection } from '../database/sqlite';
import { computeStatus } from './inventory.service';
import { listRecentActivity, type ActivityLogRecord } from './activity.service';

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

export function getDashboardStats(): IpcResult<DashboardStats> {
  try {
    const db = getDatabaseConnection();
    if (!db) {
      throw new Error('Database connection is not initialized.');
    }

    const totalSpares = db.prepare('SELECT COUNT(*) as count FROM spares').get() as { count: number };
    const totalQuantity = db.prepare('SELECT COALESCE(SUM(quantity_on_hand), 0) as total FROM spares').get() as {
      total: number;
    };

    const spareRows = db.prepare('SELECT quantity_on_hand, minimum_stock FROM spares').all() as Array<{
      quantity_on_hand: number;
      minimum_stock: number;
    }>;

    let lowStock = 0;
    let outOfStock = 0;
    for (const row of spareRows) {
      const status = computeStatus(row.quantity_on_hand, row.minimum_stock);
      if (status === 'low_stock') {
        lowStock += 1;
      }
      if (status === 'out_of_stock') {
        outOfStock += 1;
      }
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayIso = today.toISOString();

    const todaysIssues = db
      .prepare('SELECT COUNT(*) as count FROM consumption_history WHERE issued_at >= ?')
      .get(todayIso) as { count: number };

    const recentWindow = new Date();
    recentWindow.setDate(recentWindow.getDate() - 7);
    const recentUpdates = db
      .prepare('SELECT COUNT(*) as count FROM spares WHERE updated_at >= ?')
      .get(recentWindow.toISOString()) as { count: number };

    return success({
      totalSpares: totalSpares.count,
      totalQuantity: totalQuantity.total,
      lowStock,
      outOfStock,
      todaysIssues: todaysIssues.count,
      recentUpdates: recentUpdates.count,
    });
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load dashboard statistics.');
  }
}

export function getCategoryDistribution(): IpcResult<CategoryDistributionItem[]> {
  try {
    const db = getDatabaseConnection();
    if (!db) {
      throw new Error('Database connection is not initialized.');
    }

    const rows = db
      .prepare('SELECT category, COUNT(*) as count FROM spares GROUP BY category ORDER BY count DESC')
      .all() as Array<{ category: string; count: number }>;

    return success(rows.map((row) => ({ category: row.category, count: row.count })));
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load category distribution.');
  }
}

export function getConsumptionTrend(days = 7): IpcResult<ConsumptionTrendItem[]> {
  try {
    const db = getDatabaseConnection();
    if (!db) {
      throw new Error('Database connection is not initialized.');
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (days - 1));
    startDate.setHours(0, 0, 0, 0);

    const rows = db
      .prepare(
        `SELECT DATE(issued_at) as date, COALESCE(SUM(quantity_issued), 0) as quantity
         FROM consumption_history
         WHERE issued_at >= ?
         GROUP BY DATE(issued_at)
         ORDER BY date ASC`,
      )
      .all(startDate.toISOString()) as Array<{ date: string; quantity: number }>;

    const trendMap = new Map(rows.map((row) => [row.date, row.quantity]));
    const trend: ConsumptionTrendItem[] = [];

    for (let index = 0; index < days; index += 1) {
      const current = new Date(startDate);
      current.setDate(startDate.getDate() + index);
      const key = current.toISOString().slice(0, 10);
      trend.push({
        date: key,
        quantity: trendMap.get(key) ?? 0,
      });
    }

    return success(trend);
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Unable to load consumption trend.');
  }
}

export function getRecentActivity(limit = 8): IpcResult<ActivityLogRecord[]> {
  return listRecentActivity(limit);
}
