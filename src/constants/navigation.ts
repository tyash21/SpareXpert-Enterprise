import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import OutputOutlinedIcon from '@mui/icons-material/OutputOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import type { SvgIconComponent } from '@mui/icons-material';

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: SvgIconComponent;
}

export const NAVIGATION_ITEMS: NavigationItem[] = [
  {
    id: 'control-center',
    label: 'Control Center',
    path: '/control-center',
    icon: DashboardOutlinedIcon,
  },
  {
    id: 'inventory',
    label: 'Inventory',
    path: '/inventory',
    icon: Inventory2OutlinedIcon,
  },
  {
    id: 'excel-tools',
    label: 'Excel Tools',
    path: '/excel-tools',
    icon: TableChartOutlinedIcon,
  },
  {
    id: 'spare-issue',
    label: 'Spare Issue',
    path: '/spare-issue',
    icon: OutputOutlinedIcon,
  },
  {
    id: 'history',
    label: 'Consumption History',
    path: '/history',
    icon: HistoryOutlinedIcon,
  },
  {
    id: 'users',
    label: 'User Management',
    path: '/users',
    icon: PeopleOutlinedIcon,
  },
  {
    id: 'reports',
    label: 'Reports',
    path: '/reports',
    icon: AssessmentOutlinedIcon,
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: SettingsOutlinedIcon,
  },
];

export const ROUTE_PATHS = {
  LOGIN: '/login',
  ROOT: '/',
  CONTROL_CENTER: '/control-center',
  INVENTORY: '/inventory',
  EXCEL_TOOLS: '/excel-tools',
  SPARE_ISSUE: '/spare-issue',
  HISTORY: '/history',
  USERS: '/users',
  REPORTS: '/reports',
  SETTINGS: '/settings',
} as const;

export type RoutePath = (typeof ROUTE_PATHS)[keyof typeof ROUTE_PATHS];
