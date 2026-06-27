export type SpareStatus = 'available' | 'low_stock' | 'out_of_stock';

export interface Spare {
  id: string;
  sapCode: string;
  materialDescription: string;
  simpleDescription: string;
  category: string;
  location: string;
  application: string;
  unit: string;
  quantityOnHand: number;
  minimumStock: number;
  maximumStock: number;
  status: SpareStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SpareInput {
  sapCode: string;
  materialDescription: string;
  simpleDescription: string;
  category: string;
  location: string;
  application: string;
  unit: string;
  quantityOnHand: number;
  minimumStock: number;
  maximumStock: number;
}

export interface SpareListParams {
  page: number;
  pageSize: number;
  sortField?: keyof Spare;
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface SpareListResult {
  rows: Spare[];
  total: number;
}

export interface IssueSpareInput {
  spareId: string;
  quantity: number;
  purpose: string;
  issuedTo: string;
  department: string;
  issuedBy: string;
  issuedById: string;
}

export interface ConsumptionRecord {
  id: string;
  spareId: string;
  sapCode: string;
  materialDescription: string;
  quantityIssued: number;
  quantityRemaining: number;
  issuedTo: string;
  department: string;
  purpose: string;
  issuedBy: string;
  issuedById: string;
  issuedAt: string;
}
