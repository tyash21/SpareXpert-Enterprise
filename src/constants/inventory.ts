import type { SpareStatus } from '@/types/Spare';

export const STOCK_STATUS_CONFIG: Record<
  SpareStatus,
  { label: string; backgroundColor: string; color: string }
> = {
  available: {
    label: 'Available',
    backgroundColor: '#E8F5EE',
    color: '#1B7F4B',
  },
  low_stock: {
    label: 'Low Stock',
    backgroundColor: '#FFF4E5',
    color: '#B76E00',
  },
  out_of_stock: {
    label: 'Out of Stock',
    backgroundColor: '#FDECEA',
    color: '#B42318',
  },
};

export const SPARE_UNITS = ['EA', 'SET', 'MTR', 'KG', 'LTR'] as const;

export const SPARE_FORM_DEFAULTS = {
  sapCode: '',
  materialDescription: '',
  simpleDescription: '',
  category: '',
  location: '',
  application: '',
  unit: 'EA',
  quantityOnHand: 0,
  minimumStock: 0,
  maximumStock: 0,
};

export const INVENTORY_PAGE_SIZE_OPTIONS = [10, 25, 50] as const;
export const DEFAULT_INVENTORY_PAGE_SIZE = 25;
