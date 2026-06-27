import {
  Button,
  Grid,
  List,
  ListItem,
  ListItemText,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import NumbersOutlinedIcon from '@mui/icons-material/NumbersOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import RemoveShoppingCartOutlinedIcon from '@mui/icons-material/RemoveShoppingCartOutlined';
import OutputOutlinedIcon from '@mui/icons-material/OutputOutlined';
import UpdateOutlinedIcon from '@mui/icons-material/UpdateOutlined';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { KpiCard } from '@/components/cards/KpiCard';
import { ContentCard } from '@/components/cards/ContentCard';
import { CategoryDistributionChart } from '@/components/charts/CategoryDistributionChart';
import { ConsumptionTrendChart } from '@/components/charts/ConsumptionTrendChart';
import { PageContainer } from '@/components/common/PageContainer';
import { KPI_DEFINITIONS, QUICK_ACTIONS } from '@/constants/dashboard';
import { PAGE_DEFINITIONS } from '@/constants/pages';
import { dashboardService } from '@/services/DashboardService';
import type { ActivityLogEntry } from '@/types/Activity';
import type {
  CategoryDistributionItem,
  ConsumptionTrendItem,
  DashboardStats,
} from '@/types/Dashboard';
import { formatDateTime } from '@/utils/helpers';

const KPI_ICONS = {
  totalSpares: <Inventory2OutlinedIcon />,
  totalQuantity: <NumbersOutlinedIcon />,
  lowStock: <WarningAmberOutlinedIcon />,
  outOfStock: <RemoveShoppingCartOutlinedIcon />,
  todaysIssues: <OutputOutlinedIcon />,
  recentUpdates: <UpdateOutlinedIcon />,
};

function DashboardSkeleton() {
  return (
    <Grid container spacing={2.5}>
      {Array.from({ length: 6 }).map((_, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
          <Skeleton variant="rounded" height={112} />
        </Grid>
      ))}
      <Grid size={{ xs: 12, lg: 6 }}>
        <Skeleton variant="rounded" height={360} />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <Skeleton variant="rounded" height={360} />
      </Grid>
    </Grid>
  );
}

function ControlCenterPage() {
  const page = PAGE_DEFINITIONS.controlCenter;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [categoryDistribution, setCategoryDistribution] = useState<CategoryDistributionItem[]>([]);
  const [consumptionTrend, setConsumptionTrend] = useState<ConsumptionTrendItem[]>([]);
  const [recentActivity, setRecentActivity] = useState<ActivityLogEntry[]>([]);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      const [statsRes, categoryRes, trendRes, activityRes] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getCategoryDistribution(),
        dashboardService.getConsumptionTrend(),
        dashboardService.getRecentActivity(),
      ]);

      if (!statsRes.success) {
        toast.error(statsRes.message);
      } else {
        setStats(statsRes.data);
      }

      if (categoryRes.success && categoryRes.data) {
        setCategoryDistribution(categoryRes.data);
      }
      if (trendRes.success && trendRes.data) {
        setConsumptionTrend(trendRes.data);
      }
      if (activityRes.success && activityRes.data) {
        setRecentActivity(activityRes.data);
      }

      setLoading(false);
    }

    void loadDashboard();
  }, []);

  const kpiValues = useMemo(() => {
    if (!stats) {
      return null;
    }
    return KPI_DEFINITIONS.map((item) => ({
      ...item,
      value: stats[item.key],
      icon: KPI_ICONS[item.key],
    }));
  }, [stats]);

  return (
    <PageContainer title={page.title} description={page.description}>
      {loading ? (
        <DashboardSkeleton />
      ) : (
        <Stack spacing={2.5}>
          <Grid container spacing={2.5}>
            {kpiValues?.map((item) => (
              <Grid key={item.key} size={{ xs: 12, sm: 6, lg: 4 }}>
                <KpiCard
                  title={item.title}
                  value={item.value}
                  icon={item.icon}
                  accentColor={item.accentColor}
                />
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <ContentCard title="Category Distribution">
                <CategoryDistributionChart data={categoryDistribution} />
              </ContentCard>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <ContentCard title="Consumption Trend">
                <ConsumptionTrendChart data={consumptionTrend} />
              </ContentCard>
            </Grid>
          </Grid>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <ContentCard title="Recent Activity">
                {recentActivity.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    Activity will appear here as inventory operations are performed.
                  </Typography>
                ) : (
                  <List dense>
                    {recentActivity.map((entry) => (
                      <ListItem key={entry.id} disableGutters sx={{ px: 0 }}>
                        <ListItemText
                          primary={entry.description}
                          secondary={`${entry.performedBy} · ${formatDateTime(entry.performedAt)}`}
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </ContentCard>
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <ContentCard title="Quick Actions">
                <Stack spacing={1.5}>
                  {QUICK_ACTIONS.map((action) => (
                    <Button
                      key={action.id}
                      variant="outlined"
                      fullWidth
                      sx={{ justifyContent: 'flex-start' }}
                      onClick={() =>
                        navigate(
                          action.path,
                          'state' in action ? { state: action.state } : undefined,
                        )
                      }
                    >
                      {action.label}
                    </Button>
                  ))}
                </Stack>
              </ContentCard>
            </Grid>
          </Grid>
        </Stack>
      )}
    </PageContainer>
  );
}

export default ControlCenterPage;
