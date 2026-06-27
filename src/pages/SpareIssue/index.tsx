import {
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import toast from 'react-hot-toast';
import { FormTextField } from '@/components/forms/FormTextField';
import { PageContainer } from '@/components/common/PageContainer';
import { StockStatusChip } from '@/components/common/StockStatusChip';
import { APP_BRANDING } from '@/constants/app';
import { PAGE_DEFINITIONS } from '@/constants/pages';
import { useAuth } from '@/hooks/useAuth';
import { inventoryService } from '@/services/InventoryService';
import type { IssueSpareInput, Spare } from '@/types/Spare';

interface IssueFormValues {
  spareId: string;
  quantity: number;
  issuedTo: string;
  department: string;
  purpose: string;
}

function SpareIssuePage() {
  const page = PAGE_DEFINITIONS.spareIssue;
  const { user } = useAuth();
  const [availableSpares, setAvailableSpares] = useState<Spare[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<IssueFormValues>({
    defaultValues: {
      spareId: '',
      quantity: 1,
      issuedTo: '',
      department: APP_BRANDING.department,
      purpose: '',
    },
  });

  const selectedSpareId = useWatch({ control, name: 'spareId' });
  const selectedSpare = useMemo(
    () => availableSpares.find((spare) => spare.id === selectedSpareId) ?? null,
    [availableSpares, selectedSpareId],
  );

  useEffect(() => {
    async function loadAvailableSpares() {
      setLoading(true);
      const response = await inventoryService.listAvailable();
      if (response.success && response.data) {
        setAvailableSpares(response.data);
      } else {
        toast.error(response.message);
      }
      setLoading(false);
    }

    void loadAvailableSpares();
  }, []);

  const onSubmit = async (values: IssueFormValues) => {
    if (!user || !selectedSpare) {
      toast.error('Select a valid spare before issuing stock.');
      return;
    }

    if (values.quantity > selectedSpare.quantityOnHand) {
      toast.error('Issue quantity exceeds available stock.');
      return;
    }

    const payload: IssueSpareInput = {
      spareId: values.spareId,
      quantity: values.quantity,
      issuedTo: values.issuedTo,
      department: values.department,
      purpose: values.purpose,
      issuedBy: user.fullName,
      issuedById: user.id,
    };

    setSubmitting(true);
    const response = await inventoryService.issue(payload);
    setSubmitting(false);

    if (!response.success || !response.data) {
      toast.error(response.message);
      return;
    }

    toast.success(
      `Issued ${response.data.quantityIssued} ${selectedSpare.unit}. Remaining quantity: ${response.data.quantityRemaining}.`,
    );

    reset({
      spareId: '',
      quantity: 1,
      issuedTo: '',
      department: APP_BRANDING.department,
      purpose: '',
    });

    const refresh = await inventoryService.listAvailable();
    if (refresh.success && refresh.data) {
      setAvailableSpares(refresh.data);
    }
  };

  return (
    <PageContainer title={page.title} description={page.description}>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Issue Spare
            </Typography>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2}>
                <FormTextField
                  label="Select Spare"
                  select
                  disabled={loading}
                  error={Boolean(errors.spareId)}
                  helperText={errors.spareId?.message}
                  {...register('spareId', { required: 'Spare selection is required.' })}
                >
                  {availableSpares.map((spare) => (
                    <MenuItem key={spare.id} value={spare.id}>
                      {spare.sapCode} · {spare.materialDescription} ({spare.quantityOnHand}{' '}
                      {spare.unit})
                    </MenuItem>
                  ))}
                </FormTextField>

                <FormTextField
                  label="Issue Quantity"
                  type="number"
                  error={Boolean(errors.quantity)}
                  helperText={errors.quantity?.message}
                  {...register('quantity', {
                    valueAsNumber: true,
                    required: 'Quantity is required.',
                    min: { value: 1, message: 'Quantity must be at least 1.' },
                  })}
                />

                <FormTextField
                  label="Issued To"
                  error={Boolean(errors.issuedTo)}
                  helperText={errors.issuedTo?.message}
                  {...register('issuedTo', { required: 'Issued to is required.' })}
                />

                <FormTextField
                  label="Department"
                  error={Boolean(errors.department)}
                  helperText={errors.department?.message}
                  {...register('department', { required: 'Department is required.' })}
                />

                <FormTextField
                  label="Purpose"
                  multiline
                  minRows={3}
                  error={Boolean(errors.purpose)}
                  helperText={errors.purpose?.message}
                  {...register('purpose', { required: 'Purpose is required.' })}
                />

                <Button type="submit" variant="contained" disabled={submitting || loading}>
                  Issue Spare
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Selected Spare Summary
            </Typography>
            {selectedSpare ? (
              <Stack spacing={1.5}>
                <Typography variant="subtitle1">{selectedSpare.sapCode}</Typography>
                <StockStatusChip status={selectedSpare.status} />
                <Typography variant="body2">{selectedSpare.materialDescription}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Available: {selectedSpare.quantityOnHand} {selectedSpare.unit}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Location: {selectedSpare.location || '—'}
                </Typography>
              </Stack>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Select a spare with available stock to preview issue details.
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </PageContainer>
  );
}

export default SpareIssuePage;
