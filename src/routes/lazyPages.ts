import { lazy } from 'react';

export const LoginPage = lazy(() => import('@/pages/Login'));
export const ControlCenterPage = lazy(() => import('@/pages/ControlCenter'));
export const InventoryPage = lazy(() => import('@/pages/Inventory'));
export const ExcelToolsPage = lazy(() => import('@/pages/ExcelTools'));
export const SpareIssuePage = lazy(() => import('@/pages/SpareIssue'));
export const HistoryPage = lazy(() => import('@/pages/History'));
export const UsersPage = lazy(() => import('@/pages/Users'));
export const ReportsPage = lazy(() => import('@/pages/Reports'));
export const SettingsPage = lazy(() => import('@/pages/Settings'));
