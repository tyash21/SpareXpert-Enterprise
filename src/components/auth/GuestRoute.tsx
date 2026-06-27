import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTE_PATHS } from '@/constants/navigation';

interface GuestRouteProps {
  children: React.ReactElement;
}

export function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();
  const redirectPath =
    (location.state as { from?: string } | null)?.from ?? ROUTE_PATHS.CONTROL_CENTER;

  if (isLoading) {
    return children;
  }

  if (isAuthenticated) {
    return <Navigate to={redirectPath} replace />;
  }

  return children;
}

export default GuestRoute;
