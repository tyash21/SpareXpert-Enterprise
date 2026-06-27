import { Chip } from '@mui/material';
import { STOCK_STATUS_CONFIG } from '@/constants/inventory';
import type { SpareStatus } from '@/types/Spare';

interface StockStatusChipProps {
  status: SpareStatus;
}

export function StockStatusChip({ status }: StockStatusChipProps) {
  const config = STOCK_STATUS_CONFIG[status];
  return (
    <Chip
      label={config.label}
      size="small"
      sx={{
        backgroundColor: config.backgroundColor,
        color: config.color,
        fontWeight: 600,
      }}
    />
  );
}

export default StockStatusChip;
