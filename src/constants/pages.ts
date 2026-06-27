export interface PageDefinition {
  id: string;
  title: string;
  description: string;
}

export const PAGE_DEFINITIONS = {
  login: {
    id: 'login',
    title: 'Sign In',
    description: 'Access the SpareXpert™ enterprise inventory management platform.',
  },
  controlCenter: {
    id: 'control-center',
    title: 'Control Center',
    description:
      'Centralized operational overview for Electrical & Instrumentation spare inventory management.',
  },
  inventory: {
    id: 'inventory',
    title: 'Inventory',
    description: 'Manage spare parts catalog, stock levels, and storage locations.',
  },
  excelTools: {
    id: 'excel-tools',
    title: 'Excel Tools',
    description: 'Import and export inventory data using structured Excel workflows.',
  },
  spareIssue: {
    id: 'spare-issue',
    title: 'Spare Issue',
    description: 'Process spare part issuance requests and track departmental consumption.',
  },
  history: {
    id: 'history',
    title: 'Consumption History',
    description: 'Review historical spare consumption, returns, and audit trail records.',
  },
  users: {
    id: 'users',
    title: 'User Management',
    description: 'Administer user accounts, roles, and access permissions.',
  },
  reports: {
    id: 'reports',
    title: 'Reports',
    description: 'Generate analytical reports and inventory performance insights.',
  },
  settings: {
    id: 'settings',
    title: 'Settings',
    description: 'Configure application preferences, integrations, and system parameters.',
  },
} as const satisfies Record<string, PageDefinition>;

export type PageDefinitionKey = keyof typeof PAGE_DEFINITIONS;
