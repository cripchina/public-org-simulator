/** 社保类型 */
export enum InsuranceType {
  PENSION = 'pension',         // 养老保险
  MEDICAL = 'medical',         // 医疗保险
  UNEMPLOYMENT = 'unemployment', // 失业保险
  INJURY = 'injury',           // 工伤保险
  MATERNITY = 'maternity',     // 生育保险
  HOUSING_FUND = 'housing_fund', // 住房公积金
}

/** 社保缴纳记录 */
export interface InsuranceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  period: string;              // 缴纳月份 2024-06
  baseAmount: number;          // 缴费基数
  personalPension: number;     // 个人养老
  companyPension: number;      // 单位养老
  personalMedical: number;     // 个人医疗
  companyMedical: number;      // 单位医疗
  personalUnemployment: number; // 个人失业
  companyUnemployment: number;  // 单位失业
  companyInjury: number;       // 单位工伤
  companyMaternity: number;    // 单位生育
  personalHousingFund: number; // 个人公积金
  companyHousingFund: number;  // 单位公积金
  totalPersonal: number;       // 个人合计
  totalCompany: number;        // 单位合计
}

/** 社保配置 */
export interface InsuranceConfig {
  id: string;
  type: InsuranceType;
  typeName: string;
  personalRate: number;        // 个人比例
  companyRate: number;         // 单位比例
  minBase: number;             // 最低基数
  maxBase: number;             // 最高基数
  status: 'active' | 'inactive';
}
