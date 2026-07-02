import type { InsuranceRecord, InsuranceConfig } from '../types';
import { InsuranceType } from '../types';

export const mockInsuranceRecords: InsuranceRecord[] = [
  {
    id: '1', employeeId: '1', employeeName: '张明远', department: '办公室', period: '2024-06',
    baseAmount: 15000,
    personalPension: 1200, companyPension: 2400,
    personalMedical: 300, companyMedical: 1350,
    personalUnemployment: 75, companyUnemployment: 150,
    companyInjury: 60, companyMaternity: 120,
    personalHousingFund: 1800, companyHousingFund: 1800,
    totalPersonal: 3375, totalCompany: 5880,
  },
  {
    id: '2', employeeId: '2', employeeName: '李秀芳', department: '人事处', period: '2024-06',
    baseAmount: 12000,
    personalPension: 960, companyPension: 1920,
    personalMedical: 240, companyMedical: 1080,
    personalUnemployment: 60, companyUnemployment: 120,
    companyInjury: 48, companyMaternity: 96,
    personalHousingFund: 1440, companyHousingFund: 1440,
    totalPersonal: 2700, totalCompany: 4704,
  },
  {
    id: '3', employeeId: '3', employeeName: '王建国', department: '财务处', period: '2024-06',
    baseAmount: 8000,
    personalPension: 640, companyPension: 1280,
    personalMedical: 160, companyMedical: 720,
    personalUnemployment: 40, companyUnemployment: 80,
    companyInjury: 32, companyMaternity: 64,
    personalHousingFund: 960, companyHousingFund: 960,
    totalPersonal: 1800, totalCompany: 3136,
  },
  {
    id: '4', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处', period: '2024-06',
    baseAmount: 11000,
    personalPension: 880, companyPension: 1760,
    personalMedical: 220, companyMedical: 990,
    personalUnemployment: 55, companyUnemployment: 110,
    companyInjury: 44, companyMaternity: 88,
    personalHousingFund: 1320, companyHousingFund: 1320,
    totalPersonal: 2475, totalCompany: 4312,
  },
  {
    id: '5', employeeId: '5', employeeName: '刘大伟', department: '信息中心', period: '2024-06',
    baseAmount: 13000,
    personalPension: 1040, companyPension: 2080,
    personalMedical: 260, companyMedical: 1170,
    personalUnemployment: 65, companyUnemployment: 130,
    companyInjury: 52, companyMaternity: 104,
    personalHousingFund: 1560, companyHousingFund: 1560,
    totalPersonal: 2925, totalCompany: 5096,
  },
];

export const mockInsuranceConfigs: InsuranceConfig[] = [
  { id: '1', type: InsuranceType.PENSION, typeName: '养老保险', personalRate: 0.08, companyRate: 0.16, minBase: 4000, maxBase: 30000, status: 'active' },
  { id: '2', type: InsuranceType.MEDICAL, typeName: '医疗保险', personalRate: 0.02, companyRate: 0.09, minBase: 4000, maxBase: 30000, status: 'active' },
  { id: '3', type: InsuranceType.UNEMPLOYMENT, typeName: '失业保险', personalRate: 0.005, companyRate: 0.01, minBase: 4000, maxBase: 30000, status: 'active' },
  { id: '4', type: InsuranceType.INJURY, typeName: '工伤保险', personalRate: 0, companyRate: 0.004, minBase: 4000, maxBase: 30000, status: 'active' },
  { id: '5', type: InsuranceType.MATERNITY, typeName: '生育保险', personalRate: 0, companyRate: 0.008, minBase: 4000, maxBase: 30000, status: 'active' },
  { id: '6', type: InsuranceType.HOUSING_FUND, typeName: '住房公积金', personalRate: 0.12, companyRate: 0.12, minBase: 2000, maxBase: 35000, status: 'active' },
];
