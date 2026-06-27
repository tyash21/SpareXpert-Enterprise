import { CssBaseline, ThemeProvider } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import { useRoutes } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { AuthProvider } from '@/contexts/AuthContext';
import { appRoutes } from '@/routes/AppRoutes';
import theme from '@/theme/theme';

function App() {
  const routes = useRoutes(appRoutes);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <ErrorBoundary>{routes}</ErrorBoundary>
      </AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: theme.typography.fontFamily,
          },
        }}
      />
    </ThemeProvider>
  );
}

export default App;
