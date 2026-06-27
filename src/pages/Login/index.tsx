import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { APP_BRANDING } from '@/constants/app';
import { PAGE_DEFINITIONS } from '@/constants/pages';
import { ROUTE_PATHS } from '@/constants/navigation';
import { useAuth } from '@/hooks/useAuth';
import type { LoginCredentials } from '@/types/User';
import jswLogo from '@/assets/logo/jsw-logo.svg';

function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath =
    (location.state as { from?: string } | null)?.from ?? ROUTE_PATHS.CONTROL_CENTER;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>({
    defaultValues: {
      username: '',
      password: '',
      rememberMe: false,
    },
  });

  const onSubmit = async (credentials: LoginCredentials) => {
    const errorMessage = await login(credentials);
    if (errorMessage) {
      toast.error(errorMessage);
      return;
    }

    toast.success('Signed in successfully.');
    navigate(redirectPath, { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default',
        p: 3,
      }}
    >
      <Paper sx={{ width: '100%', maxWidth: 440, p: 4 }}>
        <Stack spacing={3} sx={{ alignItems: 'center' }}>
          <Box component="img" src={jswLogo} alt={`${APP_BRANDING.company} logo`} sx={{ width: 64, height: 64 }} />
          <Stack spacing={0.5} sx={{ textAlign: 'center' }}>
            <Typography variant="h5" color="primary.main">
              {APP_BRANDING.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {PAGE_DEFINITIONS.login.description}
            </Typography>
          </Stack>
        </Stack>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 4 }}>
          <Stack spacing={2.5}>
            <TextField
              label="Username"
              fullWidth
              autoComplete="username"
              error={Boolean(errors.username)}
              helperText={errors.username?.message}
              {...register('username', { required: 'Username is required.' })}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              autoComplete="current-password"
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              {...register('password', { required: 'Password is required.' })}
            />
            <FormControlLabel
              control={<Checkbox {...register('rememberMe')} />}
              label="Remember me"
            />
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isSubmitting || isLoading}
            >
              {PAGE_DEFINITIONS.login.title}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginPage;
