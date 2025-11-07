export interface SummaryStat {
  label: string;
  value: number;
}

export interface DepartmentShare {
  department: string;
  percentage: number;
  [key: string]: unknown;
}

export interface ApprovalPoint {
  x: number;
  value: number;
}

export interface RepairRow {
  device: string;
  issuedTo: string;
  status: string;
}

export interface DashboardData {
  totalAssets: number;
  assignments: number;
  pendingApprovals: number;
  departments: DepartmentShare[];
  approvalsSeries: ApprovalPoint[];
  awaitingRepair: RepairRow[];
  awaitingReturn: RepairRow[];
}
