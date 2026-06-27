import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { StockStatusChip } from '@/components/common/StockStatusChip';
import { formatDateTime } from '@/utils/helpers';
import type { Spare } from '@/types/Spare';

interface SpareDetailDrawerProps {
  open: boolean;
  spare: Spare | null;
  onClose: () => void;
  onEdit: (spare: Spare) => void;
  onDelete: (spare: Spare) => void;
}

function DetailRow({ label, value }: { label: string; value: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 500 }}>
        {value}
      </Typography>
    </Box>
  );
}

export function SpareDetailDrawer({
  open,
  spare,
  onClose,
  onEdit,
  onDelete,
}: SpareDetailDrawerProps) {
  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{ paper: { sx: { width: { xs: '100%', sm: 420 } } } }}
    >
      {spare ? (
        <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h6">{spare.sapCode}</Typography>
              <Typography variant="body2" color="text.secondary">
                Spare Details
              </Typography>
            </Box>
            <IconButton onClick={onClose} aria-label="Close spare details">
              <CloseIcon />
            </IconButton>
          </Stack>

          <StockStatusChip status={spare.status} />

          <Divider />

          <Stack spacing={2}>
            <DetailRow label="Material Description" value={spare.materialDescription} />
            <DetailRow label="Simple Description" value={spare.simpleDescription || '—'} />
            <DetailRow label="Category" value={spare.category} />
            <DetailRow label="Location" value={spare.location || '—'} />
            <DetailRow label="Application" value={spare.application || '—'} />
            <DetailRow label="Unit" value={spare.unit} />
            <DetailRow label="Quantity On Hand" value={spare.quantityOnHand} />
            <DetailRow label="Minimum Stock" value={spare.minimumStock} />
            <DetailRow label="Maximum Stock" value={spare.maximumStock} />
            <DetailRow label="Last Updated" value={formatDateTime(spare.updatedAt)} />
          </Stack>

          <Box sx={{ mt: 'auto', display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<EditOutlinedIcon />}
              fullWidth
              onClick={() => onEdit(spare)}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              startIcon={<DeleteOutlinedIcon />}
              fullWidth
              onClick={() => onDelete(spare)}
            >
              Delete
            </Button>
          </Box>
        </Box>
      ) : null}
    </Drawer>
  );
}

export default SpareDetailDrawer;
