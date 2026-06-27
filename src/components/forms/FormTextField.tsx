import { TextField, type TextFieldProps } from '@mui/material';
import { forwardRef } from 'react';

export const FormTextField = forwardRef<HTMLInputElement, TextFieldProps>(function FormTextField(
  props,
  ref,
) {
  return <TextField fullWidth size="small" {...props} inputRef={ref} />;
});

export default FormTextField;
