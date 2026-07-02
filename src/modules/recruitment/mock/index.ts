import type { Position, Candidate, Interview, Approval } from '../types';

export const mockPositions: Position[] = [
  { id: 'p1', name: '综合管理岗', department: '办公室', headcount: 2, status: 'open', description: '负责日常行政管理工作', requirements: '本科及以上学历，3年以上相关经验', createdAt: '2024-01-10' },
  { id: 'p2', name: '财务会计', department: '财务处', headcount: 1, status: 'open', description: '负责财务核算与报表编制', requirements: '财务专业，持有会计证', createdAt: '2024-01-15' },
  { id: 'p3', name: '信息化工程师', department: '信息中心', headcount: 3, status: 'open', description: '负责信息系统开发与维护', requirements: '计算机专业，熟悉Java/Python', createdAt: '2024-02-01' },
  { id: 'p4', name: '政策研究员', department: '政策法规处', headcount: 1, status: 'paused', description: '负责政策研究与文件起草', requirements: '硕士学历，中文或法律专业', createdAt: '2024-02-10' },
  { id: 'p5', name: '窗口服务岗', department: '服务中心', headcount: 4, status: 'open', description: '负责群众接待与业务办理', requirements: '大专及以上学历，沟通能力强', createdAt: '2024-03-01' },
  { id: 'p6', name: '党务干事', department: '机关党委', headcount: 1, status: 'closed', description: '负责党务工作与组织建设', requirements: '中共党员，党务工作经验', createdAt: '2024-01-20' },
];

export const mockCandidates: Candidate[] = [
  { id: 'c1', name: '张明', gender: '男', age: 28, education: '本科', experience: 5, positionId: 'p1', positionName: '综合管理岗', status: 'pending', phone: '13800138001', email: 'zhangming@mail.com', createdAt: '2024-03-05' },
  { id: 'c2', name: '李婷', gender: '女', age: 25, education: '硕士', experience: 2, positionId: 'p1', positionName: '综合管理岗', status: 'interviewing', phone: '13800138002', email: 'liting@mail.com', createdAt: '2024-03-06' },
  { id: 'c3', name: '王强', gender: '男', age: 32, education: '本科', experience: 8, positionId: 'p2', positionName: '财务会计', status: 'approved', phone: '13800138003', email: 'wangqiang@mail.com', createdAt: '2024-03-08' },
  { id: 'c4', name: '赵雪', gender: '女', age: 26, education: '本科', experience: 3, positionId: 'p3', positionName: '信息化工程师', status: 'pending', phone: '13800138004', email: 'zhaoxue@mail.com', createdAt: '2024-03-10' },
  { id: 'c5', name: '陈伟', gender: '男', age: 30, education: '硕士', experience: 6, positionId: 'p3', positionName: '信息化工程师', status: 'interviewing', phone: '13800138005', email: 'chenwei@mail.com', createdAt: '2024-03-12' },
  { id: 'c6', name: '刘芳', gender: '女', age: 24, education: '本科', experience: 1, positionId: 'p5', positionName: '窗口服务岗', status: 'pending', phone: '13800138006', email: 'liufang@mail.com', createdAt: '2024-03-15' },
  { id: 'c7', name: '周杰', gender: '男', age: 29, education: '硕士', experience: 4, positionId: 'p4', positionName: '政策研究员', status: 'rejected', phone: '13800138007', email: 'zhoujie@mail.com', createdAt: '2024-02-20' },
  { id: 'c8', name: '孙丽', gender: '女', age: 27, education: '本科', experience: 4, positionId: 'p5', positionName: '窗口服务岗', status: 'approved', phone: '13800138008', email: 'sunli@mail.com', createdAt: '2024-03-18' },
];

export const mockInterviews: Interview[] = [
  { id: 'i1', candidateId: 'c2', candidateName: '李婷', positionId: 'p1', positionName: '综合管理岗', interviewer: '王主任', round: 1, scheduledAt: '2024-03-20T09:00:00', result: 'pass', feedback: '综合素质优秀' },
  { id: 'i2', candidateId: 'c4', candidateName: '赵雪', positionId: 'p3', positionName: '信息化工程师', interviewer: '李工', round: 1, scheduledAt: '2024-03-22T14:00:00', result: 'pending' },
  { id: 'i3', candidateId: 'c5', candidateName: '陈伟', positionId: 'p3', positionName: '信息化工程师', interviewer: '李工', round: 1, scheduledAt: '2024-03-21T10:00:00', result: 'pass', feedback: '技术能力突出' },
  { id: 'i4', candidateId: 'c5', candidateName: '陈伟', positionId: 'p3', positionName: '信息化工程师', interviewer: '张处长', round: 2, scheduledAt: '2024-03-25T09:00:00', result: 'pending' },
];

export const mockApprovals: Approval[] = [
  {
    id: 'a1', candidateId: 'c3', candidateName: '王强', positionId: 'p2', positionName: '财务会计',
    proposer: '李处长', status: 'approved',
    steps: [
      { step: 1, approver: '李处长', status: 'approved', comment: '同意录用', operatedAt: '2024-03-15T10:00:00' },
      { step: 2, approver: '张局长', status: 'approved', comment: '批准', operatedAt: '2024-03-16T14:00:00' },
    ],
    createdAt: '2024-03-14',
  },
  {
    id: 'a2', candidateId: 'c8', candidateName: '孙丽', positionId: 'p5', positionName: '窗口服务岗',
    proposer: '王主任', status: 'pending',
    steps: [
      { step: 1, approver: '王主任', status: 'approved', comment: '表现优秀，建议录用', operatedAt: '2024-03-25T09:00:00' },
      { step: 2, approver: '张局长', status: 'pending' },
    ],
    createdAt: '2024-03-24',
  },
];
