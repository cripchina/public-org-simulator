import type { Contract } from '../types';
import { ContractType, ContractStatus } from '../types';

export const mockContracts: Contract[] = [
  {
    id: '1', employeeId: '1', employeeName: '张明远', department: '办公室', position: '主任',
    contractType: ContractType.UNFIXED, startDate: '2010-03-15', endDate: '2099-12-31',
    status: ContractStatus.ACTIVE, signDate: '2010-03-10',
  },
  {
    id: '2', employeeId: '2', employeeName: '李秀芳', department: '人事处', position: '副处长',
    contractType: ContractType.FIXED, startDate: '2022-07-01', endDate: '2025-06-30',
    status: ContractStatus.EXPIRING, signDate: '2022-06-25', expireDays: 365,
  },
  {
    id: '3', employeeId: '3', employeeName: '王建国', department: '财务处', position: '科员',
    contractType: ContractType.FIXED, startDate: '2023-09-01', endDate: '2026-08-31',
    status: ContractStatus.ACTIVE, signDate: '2023-08-28',
  },
  {
    id: '4', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处', position: '副处长',
    contractType: ContractType.FIXED, startDate: '2024-06-15', endDate: '2027-06-14',
    status: ContractStatus.ACTIVE, signDate: '2024-06-10',
  },
  {
    id: '5', employeeId: '5', employeeName: '刘大伟', department: '信息中心', position: '高级工程师',
    contractType: ContractType.FIXED, startDate: '2023-11-20', endDate: '2024-11-19',
    status: ContractStatus.EXPIRING, signDate: '2023-11-15', expireDays: 143,
  },
  {
    id: '6', employeeId: '6', employeeName: '赵丽华', department: '档案室', position: '馆员',
    contractType: ContractType.UNFIXED, startDate: '2000-01-10', endDate: '2099-12-31',
    status: ContractStatus.ACTIVE, signDate: '2000-01-05',
  },
  {
    id: '7', employeeId: '8', employeeName: '周婷婷', department: '宣传处', position: '科员',
    contractType: ContractType.FIXED, startDate: '2024-08-15', endDate: '2025-08-14',
    status: ContractStatus.EXPIRING, signDate: '2024-08-10', expireDays: 350,
  },
];
