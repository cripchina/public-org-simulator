import type { Department, OrgPosition } from '../types';

export const mockDepartments: Department[] = [
  {
    id: '1', code: 'D001', name: '办公室', parentId: null,
    leader: '1', leaderName: '张明远', sort: 1,
    description: '负责单位日常行政事务、公文处理、会议组织',
    establishedDate: '2000-01-01', staffCount: 12, status: 'active',
  },
  {
    id: '2', code: 'D002', name: '人事处', parentId: null,
    leader: '2', leaderName: '李秀芳', sort: 2,
    description: '负责人事管理、招聘、培训、考核',
    establishedDate: '2000-01-01', staffCount: 8, status: 'active',
  },
  {
    id: '3', code: 'D003', name: '财务处', parentId: null,
    leader: '3', leaderName: '王建国', sort: 3,
    description: '负责财务管理、预算编制、资金监管',
    establishedDate: '2000-01-01', staffCount: 6, status: 'active',
  },
  {
    id: '4', code: 'D004', name: '政策法规处', parentId: null,
    leader: '4', leaderName: '陈晓燕', sort: 4,
    description: '负责政策法规研究、合法性审查',
    establishedDate: '2005-06-01', staffCount: 5, status: 'active',
  },
  {
    id: '5', code: 'D005', name: '信息中心', parentId: null,
    leader: '5', leaderName: '刘大伟', sort: 5,
    description: '负责信息化建设、系统运维、数据管理',
    establishedDate: '2010-03-01', staffCount: 10, status: 'active',
  },
  {
    id: '6', code: 'D006', name: '宣传处', parentId: null,
    leader: '8', leaderName: '周婷婷', sort: 6,
    description: '负责新闻宣传、舆情管理、信息公开',
    establishedDate: '2012-09-01', staffCount: 4, status: 'active',
  },
  {
    id: '7', code: 'D007', name: '档案室', parentId: '1',
    leader: '6', leaderName: '赵丽华', sort: 1,
    description: '负责档案管理、机要保密',
    establishedDate: '2000-01-01', staffCount: 3, status: 'active',
  },
  {
    id: '8', code: 'D008', name: '审计处', parentId: null,
    sort: 7, description: '负责内部审计、监督检查',
    establishedDate: '2015-04-01', staffCount: 4, status: 'inactive',
  },
];

export const mockPositions: OrgPosition[] = [
  {
    id: '1', code: 'P001', name: '主任', departmentId: '1', departmentName: '办公室',
    type: 'management', level: '正处级', headcount: 1, filledCount: 1, description: '部门主要负责人',
  },
  {
    id: '2', code: 'P002', name: '副主任', departmentId: '1', departmentName: '办公室',
    type: 'management', level: '副处级', headcount: 2, filledCount: 1, description: '分管副主任',
  },
  {
    id: '3', code: 'P003', name: '一级调研员', departmentId: '1', departmentName: '办公室',
    type: 'management', level: '正处级', headcount: 1, filledCount: 1, description: '职级公务员',
  },
  {
    id: '4', code: 'P004', name: '处长', departmentId: '2', departmentName: '人事处',
    type: 'management', level: '正处级', headcount: 1, filledCount: 0, description: '部门正职',
  },
  {
    id: '5', code: 'P005', name: '副处长', departmentId: '2', departmentName: '人事处',
    type: 'management', level: '副处级', headcount: 1, filledCount: 1, description: '部门副职',
  },
  {
    id: '6', code: 'P006', name: '科员', departmentId: '3', departmentName: '财务处',
    type: 'professional', level: '科员级', headcount: 4, filledCount: 3, description: '一般工作人员',
  },
  {
    id: '7', code: 'P007', name: '高级工程师', departmentId: '5', departmentName: '信息中心',
    type: 'technical', level: '副高级', headcount: 3, filledCount: 2, description: '高级技术岗位',
  },
  {
    id: '8', code: 'P008', name: '工程师', departmentId: '5', departmentName: '信息中心',
    type: 'technical', level: '中级', headcount: 5, filledCount: 4, description: '中级技术岗位',
  },
  {
    id: '9', code: 'P009', name: '副处长', departmentId: '4', departmentName: '政策法规处',
    type: 'management', level: '副处级', headcount: 1, filledCount: 1, description: '主持工作',
  },
  {
    id: '10', code: 'P010', name: '科员', departmentId: '6', departmentName: '宣传处',
    type: 'professional', level: '科员级', headcount: 3, filledCount: 2, description: '宣传干事',
  },
];
