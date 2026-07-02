import type { AttendanceRecord, LeaveRequest, OvertimeRequest, AttendanceStats } from '../types';
import { LeaveType } from '../types';

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: '1', employeeId: '1', employeeName: '张明远', department: '办公室', date: '2024-06-28', checkIn: '08:55', checkOut: '18:05', status: 'normal', workHours: 9 },
  { id: '2', employeeId: '2', employeeName: '李秀芳', department: '人事处', date: '2024-06-28', checkIn: '09:10', checkOut: '18:00', status: 'late', workHours: 8.8 },
  { id: '3', employeeId: '3', employeeName: '王建国', department: '财务处', date: '2024-06-28', checkIn: '08:50', checkOut: '17:30', status: 'early', workHours: 8.5 },
  { id: '4', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处', date: '2024-06-28', checkIn: '08:58', checkOut: '19:30', status: 'overtime', workHours: 10.5, overtimeHours: 1.5 },
  { id: '5', employeeId: '5', employeeName: '刘大伟', department: '信息中心', date: '2024-06-28', status: 'leave', remark: '年假' },
  { id: '6', employeeId: '6', employeeName: '赵丽华', department: '档案室', date: '2024-06-28', checkIn: '08:45', checkOut: '17:50', status: 'normal', workHours: 9 },
  { id: '7', employeeId: '8', employeeName: '周婷婷', department: '宣传处', date: '2024-06-28', checkIn: '09:00', checkOut: '18:10', status: 'normal', workHours: 9.1 },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: '1', employeeId: '5', employeeName: '刘大伟', department: '信息中心',
    leaveType: LeaveType.ANNUAL, startDate: '2024-06-28', endDate: '2024-06-28',
    days: 1, reason: '个人事务', status: 'approved', approver: '张明远', approveTime: '2024-06-27 10:00',
  },
  {
    id: '2', employeeId: '3', employeeName: '王建国', department: '财务处',
    leaveType: LeaveType.SICK, startDate: '2024-07-01', endDate: '2024-07-02',
    days: 2, reason: '感冒发烧，需休息', status: 'pending',
  },
  {
    id: '3', employeeId: '8', employeeName: '周婷婷', department: '宣传处',
    leaveType: LeaveType.MARRIAGE, startDate: '2024-07-10', endDate: '2024-07-16',
    days: 7, reason: '婚假', status: 'approved', approver: '张明远', approveTime: '2024-06-20 14:00',
  },
  {
    id: '4', employeeId: '2', employeeName: '李秀芳', department: '人事处',
    leaveType: LeaveType.PERSONAL, startDate: '2024-07-05', endDate: '2024-07-05',
    days: 1, reason: '家中有事', status: 'pending',
  },
];

export const mockOvertimeRequests: OvertimeRequest[] = [
  {
    id: '1', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处',
    overtimeDate: '2024-06-28', hours: 1.5, reason: '紧急文件处理', status: 'approved', approver: '张明远',
  },
  {
    id: '2', employeeId: '1', employeeName: '张明远', department: '办公室',
    overtimeDate: '2024-06-29', hours: 3, reason: '重要会议筹备', status: 'pending',
  },
];

export const mockAttendanceStats: AttendanceStats = {
  totalEmployees: 8,
  presentToday: 6,
  onLeave: 1,
  lateToday: 1,
  absentToday: 0,
  avgWorkHours: 8.9,
  overtimeTotal: 4.5,
};
