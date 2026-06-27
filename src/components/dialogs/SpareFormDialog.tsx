import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  MenuItem,
} from '@mui/material';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FormTextField } from '@/components/forms/FormTextField';
import { SPARE_FORM_DEFAULTS, SPARE_UNITS } from '@/constants/inventory';
import type { Spare, SpareInput } from '@/types/Spare';

interface SpareFormDialogProps {
  open: boolean;
  mode: 'add' | 'edit';
  initialValues?: Spare | null;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (values: SpareInput) => Promise<void>;
}

export function SpareFormDialog({
  open,
  mode,
  initialValues,
  loading = false,
  onClose,
  onSubmit,
}: SpareFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SpareInput>({
    defaultValues: SPARE_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    reset(
      initialValues
        ? {
            sapCode: initialValues.sapCode,
            materialDescription: initialValues.materialDescription,
            simpleDescription: initialValues.simpleDescription,
            category: initialValues.category,
            location: initialValues.location,
            application: initialValues.application,
            unit: initialValues.unit,
            quantityOnHand: initialValues.quantityOnHand,
            minimumStock: initialValues.minimumStock,
            maximumStock: initialValues.maximumStock,
          }
        : SPARE_FORM_DEFAULTS,
    );
  }, [open, initialValues, reset]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{mode === 'add' ? 'Add Spare' : 'Edit Spare'}</DialogTitle>
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormTextField
                label="SAP Code"
                error={Boolean(errors.sapCode)}
                helperText={errors.sapCode?.message}
                {...register('sapCode', { required: 'SAP Code is required.' })}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <FormTextField
                label="Category"
                error={Boolean(errors.category)}
                helperText={errors.category?.message}
                {...register('category', { required: 'Category is required.' })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormTextField
                label="Material Description"
                error={Boolean(errors.materialDescription)}
                helperText={errors.materialDescription?.message}
                {...register('materialDescription', { required: 'Material description is required.' })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormTextField label="Simple Description" {...register('simpleDescription')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Location" {...register('location')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Application" {...register('application')} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField label="Unit" select {...register('unit', { required: 'Unit is required.' })}>
                {SPARE_UNITS.map((unit) => (
                  <MenuItem key={unit} value={unit}>
                    {unit}
                  </MenuItem>
                ))}
              </FormTextField>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="Quantity On Hand"
                type="number"
                error={Boolean(errors.quantityOnHand)}
                helperText={errors.quantityOnHand?.message}
                {...register('quantityOnHand', {
                  valueAsNumber: true,
                  min: { value: 0, message: 'Quantity cannot be negative.' },
                })}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="Minimum Stock"
                type="number"
                {...register('minimumStock', {
                  valueAsNumber: true,
                  min: { value: 0, message: 'Minimum stock cannot be negative.' },
                })}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormTextField
                label="Maximum Stock"
                type="number"
                {...register('maximumStock', {
                  valueAsNumber: true,
                  min: { value: 0, message: 'Maximum stock cannot be negative.' },
                })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {mode === 'add' ? 'Create Spare' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}

export default SpareFormDialog;
