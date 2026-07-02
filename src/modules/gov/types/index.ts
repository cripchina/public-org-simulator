/** 职级信息 */
export interface RankInfo {
  id: string;
  name: string;              // 职级名称
  level: string;             // 对应级别
  category: 'investigator' | 'director' | 'clerk' | 'inspector'; // 类别
  salaryGrade: string;       // 对应工资档次
  promotionYears: number;    // 晋升所需年限
  description?: string;
}

/** 干部任免记录 */
export interface AppointmentRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  action: 'appoint' | 'remove' | 'transfer' | 'promote';
  fromPosition?: string;
  toPosition?: string;
  fromRank?: string;
  toRank?: string;
  decisionDate: string;
  documentNo: string;        // 文号
  status: 'draft' | 'reviewing' | 'approved' | 'published';
  approver?: string;
  remark?: string;
}

/** 编制信息 */
export interface StaffingInfo {
  id: string;
  department: string;
  departmentCode: string;
  totalQuota: number;        // 总编制数
  leadershipQuota: number;   // 领导职数
  managementQuota: number;   // 管理岗编制
  technicalQuota: number;    // 专技岗编制
  filledTotal: number;       // 已使用
  filledLeadership: number;  // 领导职数已用
  filledManagement: number;  // 管理岗已用
  filledTechnical: number;   // 专技岗已用
  status: 'normal' | 'over' | 'critical';
}
