import type { TrainingPlan, TrainingRecord } from '../types';
import { TrainingType } from '../types';

export const mockTrainingPlans: TrainingPlan[] = [
  {
    id: '1', name: '2024年新入职公务员初任培训', type: TrainingType.INDUCTION,
    organizer: '人事处', startDate: '2024-07-01', endDate: '2024-07-15',
    location: '市委党校', capacity: 30, enrolledCount: 25,
    status: 'ongoing', description: '新入职公务员岗前培训，内容包括政治理论、业务知识、公务礼仪等',
    budget: 150000,
  },
  {
    id: '2', name: '领导干部数字素养提升班', type: TrainingType.LEADERSHIP,
    organizer: '办公室', startDate: '2024-08-05', endDate: '2024-08-09',
    location: '浙江大学', capacity: 20, enrolledCount: 18,
    status: 'planning', description: '面向处级以上领导干部的数字化转型专题培训',
    budget: 200000,
  },
  {
    id: '3', name: '财务制度更新培训', type: TrainingType.PROFESSIONAL,
    organizer: '财务处', startDate: '2024-06-15', endDate: '2024-06-16',
    location: '单位会议室', capacity: 50, enrolledCount: 45,
    status: 'completed', description: '最新政府会计准则解读与实操',
    budget: 20000,
  },
  {
    id: '4', name: '政务信息写作能力提升', type: TrainingType.ON_JOB,
    organizer: '宣传处', startDate: '2024-09-01', endDate: '2024-09-03',
    location: '单位会议室', capacity: 40, enrolledCount: 35,
    status: 'planning', description: '政务信息撰写技巧与案例分析',
    budget: 30000,
  },
  {
    id: '5', name: '廉政教育专题学习', type: TrainingType.POLICY,
    organizer: '纪检室', startDate: '2024-06-20', endDate: '2024-06-20',
    location: '廉政教育基地', capacity: 60, enrolledCount: 58,
    status: 'completed', description: '参观廉政教育基地，接受警示教育',
    budget: 15000,
  },
];

export const mockTrainingRecords: TrainingRecord[] = [
  { id: '1', planId: '1', planName: '2024年新入职公务员初任培训', employeeId: '3', employeeName: '王建国', department: '财务处', status: 'enrolled' },
  { id: '2', planId: '1', planName: '2024年新入职公务员初任培训', employeeId: '8', employeeName: '周婷婷', department: '宣传处', status: 'enrolled' },
  { id: '3', planId: '3', planName: '财务制度更新培训', employeeId: '3', employeeName: '王建国', department: '财务处', status: 'completed', score: 92 },
  { id: '4', planId: '5', planName: '廉政教育专题学习', employeeId: '1', employeeName: '张明远', department: '办公室', status: 'completed' },
  { id: '5', planId: '5', planName: '廉政教育专题学习', employeeId: '2', employeeName: '李秀芳', department: '人事处', status: 'completed' },
  { id: '6', planId: '5', planName: '廉政教育专题学习', employeeId: '4', employeeName: '陈晓燕', department: '政策法规处', status: 'absent' },
];
