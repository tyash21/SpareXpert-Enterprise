export const APP_BRANDING = {
  name: 'SpareXpert™',
  subtitle: 'Enterprise Inventory Management System',
  company: 'JSW Tarapur CCL',
  department: 'Electrical & Instrumentation',
  footer: {
    developedByLabel: 'Developed by',
    developerName: 'Yash Tiwari',
  },
} as const;

export const APP_METADATA = {
  version: '1.0.0',
  copyright: `© ${new Date().getFullYear()} JSW Tarapur CCL`,
} as const;

export const SESSION_STORAGE_KEY = 'sparexpert_auth_session';
export const REMEMBER_ME_STORAGE_KEY = 'sparexpert_remember_session';

export const SIDEBAR_WIDTH = 260;

export const HEADER_HEIGHT = 72;

export const FOOTER_HEIGHT = 48;
