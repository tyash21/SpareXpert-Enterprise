import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Box } from '@mui/material';
import type { ConsumptionTrendItem } from '@/types/Dashboard';
import { formatChartDate } from '@/utils/helpers';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

interface ConsumptionTrendChartProps {
  data: ConsumptionTrendItem[];
}

export function ConsumptionTrendChart({ data }: ConsumptionTrendChartProps) {
  const chartData = {
    labels: data.map((item) => formatChartDate(item.date)),
    datasets: [
      {
        label: 'Quantity Issued',
        data: data.map((item) => item.quantity),
        borderColor: '#005BAC',
        backgroundColor: 'rgba(0, 91, 172, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 4,
      },
    ],
  };

  return (
    <Box sx={{ height: 280 }}>
      <Line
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
    </Box>
  );
}

export default ConsumptionTrendChart;
