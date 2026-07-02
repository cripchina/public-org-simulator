/** 请假类型 */
export enum LeaveType {
  ANNUAL = 'annual',
  SICK = 'sick',
  PERSONAL = 'personal',
  MATERNITY = 'maternity',
  MARRIAGE = 'marriage',
  FUNERAL = 'funeral',
  COMPENSATORY = 'compensatory',
}

/** 考勤记录 */
export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: 'normal' | 'late' | 'early' | 'absent' | 'leave' | 'overtime';
  workHours?: number;
  overtimeHours?: number;
  remark?: string;
}

/** 请假申请 */
export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approver?: string;
  approveTime?: string;
}

/** 加班申请 */
export interface OvertimeRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  overtimeDate: string;
  hours: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  approver?: string;
}

/** 考勤统计 */
export interface AttendanceStats {
  totalEmployees: number;
  presentToday: number;
  onLeave: number;
  lateToday: number;
  absentToday: number;
  avgWorkHours: number;
  overtimeTotal: number;
}
