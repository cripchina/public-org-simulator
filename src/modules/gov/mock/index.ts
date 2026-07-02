import type { RankInfo, AppointmentRecord, StaffingInfo } from '../types';

export const mockRanks: RankInfo[] = [
  { id: '1', name: '一级巡视员', level: '厅级', category: 'inspector', salaryGrade: '一级', promotionYears: 5, description: '对应正厅级' },
  { id: '2', name: '二级巡视员', level: '厅级', category: 'inspector', salaryGrade: '二级', promotionYears: 4, description: '对应副厅级' },
  { id: '3', name: '一级调研员', level: '处级', category: 'investigator', salaryGrade: '三级', promotionYears: 4, description: '对应正处级' },
  { id: '4', name: '二级调研员', level: '处级', category: 'investigator', salaryGrade: '四级', promotionYears: 3, description: '对应副处级' },
  { id: '5', name: '三级调研员', level: '处级', category: 'investigator', salaryGrade: '五级', promotionYears: 3 },
  { id: '6', name: '四级调研员', level: '处级', category: 'investigator', salaryGrade: '六级', promotionYears: 2 },
  { id: '7', name: '一级主任科员', level: '科级', category: 'director', salaryGrade: '七级', promotionYears: 2 },
  { id: '8', name: '二级主任科员', level: '科级', category: 'director', salaryGrade: '八级', promotionYears: 2 },
  { id: '9', name: '三级主任科员', level: '科级', category: 'director', salaryGrade: '九级', promotionYears: 1 },
  { id: '10', name: '四级主任科员', level: '科级', category: 'director', salaryGrade: '十级', promotionYears: 1 },
  { id: '11', name: '一级科员', level: '科员级', category: 'clerk', salaryGrade: '十一级', promotionYears: 0 },
  { id: '12', name: '二级科员', level: '科员级', category: 'clerk', salaryGrade: '十二级', promotionYears: 0 },
];

export const mockAppointments: AppointmentRecord[] = [
  {
    id: '1', employeeId: '2', employeeName: '李秀芳', department: '人事处',
    action: 'promote', fromPosition: '四级调研员', toPosition: '副处长',
    fromRank: '四级调研员', toRank: '三级调研员',
    decisionDate: '2024-01-15', documentNo: '干任〔2024〕15号',
    status: 'published', approver: '党组会议',
    remark: '试用期满考核合格，按期转正',
  },
  {
    id: '2', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处',
    action: 'appoint', toPosition: '副处长', toRank: '四级调研员',
    decisionDate: '2024-03-20', documentNo: '干任〔2024〕38号',
    status: 'published', approver: '党组会议',
    remark: '提拔任用，主持工作',
  },
  {
    id: '3', employeeId: '5', employeeName: '刘大伟', department: '信息中心',
    action: 'promote', fromPosition: '工程师', toPosition: '高级工程师',
    fromRank: '一级科员', toRank: '四级调研员',
    decisionDate: '2024-06-01', documentNo: '干任〔2024〕62号',
    status: 'reviewing', remark: '专业技术岗位晋升',
  },
  {
    id: '4', employeeId: '7', employeeName: '孙志强', department: '办公室',
    action: 'remove', fromPosition: '二级巡视员', fromRank: '二级巡视员',
    decisionDate: '2024-04-01', documentNo: '干免〔2024〕12号',
    status: 'published', approver: '党组会议',
    remark: '达到退休年龄，免去领导职务',
  },
];

export const mockStaffing: StaffingInfo[] = [
  {
    id: '1', department: '办公室', departmentCode: 'D001',
    totalQuota: 15, leadershipQuota: 3, managementQuota: 8, technicalQuota: 4,
    filledTotal: 12, filledLeadership: 2, filledManagement: 7, filledTechnical: 3,
    status: 'normal',
  },
  {
    id: '2', department: '人事处', departmentCode: 'D002',
    totalQuota: 10, leadershipQuota: 2, managementQuota: 6, technicalQuota: 2,
    filledTotal: 8, filledLeadership: 1, filledManagement: 5, filledTechnical: 2,
    status: 'normal',
  },
  {
    id: '3', department: '财务处', departmentCode: 'D003',
    totalQuota: 8, leadershipQuota: 2, managementQuota: 4, technicalQuota: 2,
    filledTotal: 6, filledLeadership: 1, filledManagement: 3, filledTechnical: 2,
    status: 'normal',
  },
  {
    id: '4', department: '政策法规处', departmentCode: 'D004',
    totalQuota: 6, leadershipQuota: 2, managementQuota: 3, technicalQuota: 1,
    filledTotal: 5, filledLeadership: 1, filledManagement: 3, filledTechnical: 1,
    status: 'normal',
  },
  {
    id: '5', department: '信息中心', departmentCode: 'D005',
    totalQuota: 12, leadershipQuota: 2, managementQuota: 4, technicalQuota: 6,
    filledTotal: 10, filledLeadership: 1, filledManagement: 4, filledTechnical: 5,
    status: 'normal',
  },
  {
    id: '6', department: '宣传处', departmentCode: 'D006',
    totalQuota: 5, leadershipQuota: 1, managementQuota: 3, technicalQuota: 1,
    filledTotal: 4, filledLeadership: 1, filledManagement: 2, filledTechnical: 1,
    status: 'normal',
  },
];
