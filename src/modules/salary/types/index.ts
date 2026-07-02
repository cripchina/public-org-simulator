export interface SalaryRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  baseSalary: number;
  allowance: number;
  bonus: number;
  deduction: number;
  total: number;
  month: string;
}

export interface SalaryAdjustment {
  id: string;
  employeeId: string;
  employeeName?: string;
  type: 'raise' | 'cut' | 'bonus';
  amount: number;
  reason: string;
  effectiveDate: string;
  approvedBy: string;
}

export interface PayrollRecord {
  id: string;
  period: string;
  totalAmount: number;
  employeeCount: number;
  status: 'draft' | 'paid';
  paidAt?: string;
}

export interface SalaryReport {
  department: string;
  avgSalary: number;
  totalAmount: number;
  headcount: number;
}
