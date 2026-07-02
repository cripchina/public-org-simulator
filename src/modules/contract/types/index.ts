/** 合同类型 */
export enum ContractType {
  FIXED = 'fixed',           // 固定期限
  UNFIXED = 'unfixed',       // 无固定期限
  PROJECT = 'project',       // 项目合同
}

/** 合同状态 */
export enum ContractStatus {
  ACTIVE = 'active',         // 生效中
  EXPIRING = 'expiring',     // 即将到期
  EXPIRED = 'expired',       // 已到期
  TERMINATED = 'terminated', // 已终止
}

/** 合同信息 */
export interface Contract {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  contractType: ContractType;
  startDate: string;
  endDate: string;
  status: ContractStatus;
  signDate: string;
  expireDays?: number;       // 距到期天数
  remark?: string;
}
