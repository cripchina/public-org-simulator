/** 员工状态 */
export enum EmployeeStatus {
  ACTIVE = 'active',
  PROBATION = 'probation',
  RESIGNED = 'resigned',
  RETIRED = 'retired',
  TRANSFERRED = 'transferred',
}

/** 员工信息 */
export interface Employee {
  id: string;
  employeeNo: string;
  name: string;
  gender: 'male' | 'female';
  idCard: string;
  phone: string;
  email: string;
  department: string;
  position: string;
  rank?: string;          // 职级
  level?: string;         // 级别
  hireDate: string;
  status: EmployeeStatus;
  avatar?: string;
  education?: string;
  major?: string;
  school?: string;
  birthDate: string;
  nativePlace?: string;
  politicalStatus?: string;  // 政治面貌
  remark?: string;
}

/** 员工调动记录 */
export interface TransferRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  fromDepartment: string;
  toDepartment: string;
  fromPosition: string;
  toPosition: string;
  transferDate: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
}

/** 员工入职记录 */
export interface OnboardingRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  onboardDate: string;
  status: 'pending' | 'completed' | 'cancelled';
}
