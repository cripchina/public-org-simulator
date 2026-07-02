import type { SalaryRecord, SalaryAdjustment, PayrollRecord, SalaryReport } from '../types';

export const mockSalaryRecords: SalaryRecord[] = [
  { id: 's1', employeeId: 'e1', employeeName: '张明', department: '办公室', baseSalary: 8000, allowance: 2000, bonus: 1500, deduction: 500, total: 11000, month: '2024-03' },
  { id: 's2', employeeId: 'e2', employeeName: '李婷', department: '财务处', baseSalary: 7500, allowance: 1800, bonus: 1200, deduction: 300, total: 10200, month: '2024-03' },
  { id: 's3', employeeId: 'e3', employeeName: '王强', department: '信息中心', baseSalary: 9000, allowance: 2200, bonus: 2000, deduction: 600, total: 12600, month: '2024-03' },
  { id: 's4', employeeId: 'e4', employeeName: '赵雪', department: '办公室', baseSalary: 7000, allowance: 1500, bonus: 1000, deduction: 200, total: 9300, month: '2024-03' },
  { id: 's5', employeeId: 'e5', employeeName: '陈伟', department: '信息中心', baseSalary: 8500, allowance: 2000, bonus: 1800, deduction: 400, total: 11900, month: '2024-03' },
  { id: 's6', employeeId: 'e6', employeeName: '刘芳', department: '服务中心', baseSalary: 6000, allowance: 1200, bonus: 800, deduction: 100, total: 7900, month: '2024-03' },
  { id: 's7', employeeId: 'e7', employeeName: '孙丽', department: '政策法规处', baseSalary: 8200, allowance: 1900, bonus: 1300, deduction: 350, total: 11050, month: '2024-03' },
  { id: 's8', employeeId: 'e1', employeeName: '张明', department: '办公室', baseSalary: 8000, allowance: 2000, bonus: 1000, deduction: 500, total: 10500, month: '2024-02' },
  { id: 's9', employeeId: 'e2', employeeName: '李婷', department: '财务处', baseSalary: 7500, allowance: 1800, bonus: 1000, deduction: 300, total: 10000, month: '2024-02' },
  { id: 's10', employeeId: 'e3', employeeName: '王强', department: '信息中心', baseSalary: 9000, allowance: 2200, bonus: 1500, deduction: 600, total: 12100, month: '2024-02' },
];

export const mockAdjustments: SalaryAdjustment[] = [
  { id: 'adj1', employeeId: 'e1', employeeName: '张明', type: 'raise', amount: 500, reason: '年度调薪', effectiveDate: '2024-04-01', approvedBy: '张局长' },
  { id: 'adj2', employeeId: 'e3', employeeName: '王强', type: 'bonus', amount: 2000, reason: '项目奖金', effectiveDate: '2024-03-15', approvedBy: '李处长' },
  { id: 'adj3', employeeId: 'e6', employeeName: '刘芳', type: 'raise', amount: 300, reason: '岗位调整', effectiveDate: '2024-04-01', approvedBy: '王主任' },
];

export const mockPayrolls: PayrollRecord[] = [
  { id: 'pay1', period: '2024年2月', totalAmount: 73900, employeeCount: 7, status: 'paid', paidAt: '2024-03-05' },
  { id: 'pay2', period: '2024年3月', totalAmount: 83950, employeeCount: 7, status: 'draft' },
];

export const mockSalaryReport: SalaryReport[] = [
  { department: '办公室', avgSalary: 10150, totalAmount: 20300, headcount: 2 },
  { department: '财务处', avgSalary: 10100, totalAmount: 10200, headcount: 1 },
  { department: '信息中心', avgSalary: 12250, totalAmount: 24500, headcount: 2 },
  { department: '服务中心', avgSalary: 7900, totalAmount: 7900, headcount: 1 },
  { department: '政策法规处', avgSalary: 11050, totalAmount: 11050, headcount: 1 },
];
