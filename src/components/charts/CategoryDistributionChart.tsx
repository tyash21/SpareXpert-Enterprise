import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Box, Typography } from '@mui/material';
import type { CategoryDistributionItem } from '@/types/Dashboard';
import { CHART_COLORS } from '@/constants/dashboard';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

interface CategoryDistributionChartProps {
  data: CategoryDistributionItem[];
}

export function CategoryDistributionChart({ data }: CategoryDistributionChartProps) {
  const chartData = {
    labels: data.map((item) => item.category),
    datasets: [
      {
        label: 'Spares',
        data: data.map((item) => item.count),
        backgroundColor: CHART_COLORS,
        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  return (
    <Box sx={{ height: 280 }}>
      {data.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          Category distribution will appear once spare records are added.
        </Typography>
      ) : (
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false } },
              y: { beginAtZero: true, ticks: { precision: 0 } },
            },
          }}
        />
      )}
    </Box>
  );
}

export default CategoryDistributionChart;
