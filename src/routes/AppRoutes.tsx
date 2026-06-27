import { Suspense } from 'react';
import { Navigate, type RouteObject } from 'react-router-dom';
import { GuestRoute } from '@/components/auth/GuestRoute';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { LoadingFallback } from '@/components/common/LoadingFallback';
import { AppLayout } from '@/components/layout/AppLayout';
import { ROUTE_PATHS } from '@/constants/navigation';
import {
  ControlCenterPage,
  ExcelToolsPage,
  HistoryPage,
  InventoryPage,
  LoginPage,
  ReportsPage,
  SettingsPage,
  SpareIssuePage,
  UsersPage,
} from '@/routes/lazyPages';

function suspense(element: React.ReactElement) {
  return <Suspense fallback={<LoadingFallback />}>{element}</Suspense>;
}

export const appRoutes: RouteObject[] = [
  {
    path: ROUTE_PATHS.LOGIN,
    element: suspense(
      <GuestRoute>
        <LoginPage />
      </GuestRoute>,
    ),
  },
  {
    path: ROUTE_PATHS.ROOT,
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={ROUTE_PATHS.CONTROL_CENTER} replace />,
      },
      {
        path: 'control-center',
        element: suspense(<ControlCenterPage />),
      },
      {
        path: 'inventory',
        element: suspense(<InventoryPage />),
      },
      {
        path: 'excel-tools',
        element: suspense(<ExcelToolsPage />),
      },
      {
        path: 'spare-issue',
        element: suspense(<SpareIssuePage />),
      },
      {
        path: 'history',
        element: suspense(<HistoryPage />),
      },
      {
        path: 'users',
        element: suspense(<UsersPage />),
      },
      {
        path: 'reports',
        element: suspense(<ReportsPage />),
      },
      {
        path: 'settings',
        element: suspense(<SettingsPage />),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to={ROUTE_PATHS.CONTROL_CENTER} replace />,
  },
];

export default appRoutes;
