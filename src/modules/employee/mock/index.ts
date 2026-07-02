import type { Employee, TransferRecord, OnboardingRecord } from '../types';
import { EmployeeStatus } from '../types';

export const mockEmployees: Employee[] = [
  {
    id: '1', employeeNo: 'E20240001', name: '张明远', gender: 'male',
    idCard: '110101198501011234', phone: '13800138001', email: 'zhangmy@gov.cn',
    department: '办公室', position: '主任', rank: '一级调研员', level: '正处级',
    hireDate: '2010-03-15', status: EmployeeStatus.ACTIVE,
    education: '研究生', major: '行政管理', school: '北京大学',
    birthDate: '1985-01-01', nativePlace: '北京市', politicalStatus: '中共党员',
  },
  {
    id: '2', employeeNo: 'E20240002', name: '李秀芳', gender: 'female',
    idCard: '110101198802022345', phone: '13800138002', email: 'lixf@gov.cn',
    department: '人事处', position: '副处长', rank: '三级调研员', level: '副处级',
    hireDate: '2012-07-01', status: EmployeeStatus.ACTIVE,
    education: '本科', major: '人力资源管理', school: '中国人民大学',
    birthDate: '1988-02-02', nativePlace: '上海市', politicalStatus: '中共党员',
  },
  {
    id: '3', employeeNo: 'E20240003', name: '王建国', gender: 'male',
    idCard: '110101199003033456', phone: '13800138003', email: 'wangjg@gov.cn',
    department: '财务处', position: '科员', rank: '一级科员', level: '科员级',
    hireDate: '2018-09-01', status: EmployeeStatus.ACTIVE,
    education: '本科', major: '会计学', school: '中央财经大学',
    birthDate: '1990-03-03', nativePlace: '广州市', politicalStatus: '共青团员',
  },
  {
    id: '4', employeeNo: 'E20240004', name: '陈晓燕', gender: 'female',
    idCard: '110101199104044567', phone: '13800138004', email: 'chenxy@gov.cn',
    department: '政策法规处', position: '副处长', rank: '四级调研员', level: '副处级',
    hireDate: '2015-06-15', status: EmployeeStatus.ACTIVE,
    education: '研究生', major: '法学', school: '中国政法大学',
    birthDate: '1991-04-04', nativePlace: '深圳市', politicalStatus: '中共党员',
  },
  {
    id: '5', employeeNo: 'E20240005', name: '刘大伟', gender: 'male',
    idCard: '110101198205055678', phone: '13800138005', email: 'liudw@gov.cn',
    department: '信息中心', position: '高级工程师', rank: '高级工程师', level: '副处级',
    hireDate: '2008-11-20', status: EmployeeStatus.PROBATION,
    education: '研究生', major: '计算机科学', school: '清华大学',
    birthDate: '1982-05-05', nativePlace: '杭州市', politicalStatus: '群众',
  },
  {
    id: '6', employeeNo: 'E20240006', name: '赵丽华', gender: 'female',
    idCard: '110101197506066789', phone: '13800138006', email: 'zhaolh@gov.cn',
    department: '档案室', position: '馆员', rank: '二级主任科员', level: '科级',
    hireDate: '2000-01-10', status: EmployeeStatus.ACTIVE,
    education: '本科', major: '档案学', school: '武汉大学',
    birthDate: '1975-06-06', nativePlace: '武汉市', politicalStatus: '中共党员',
  },
  {
    id: '7', employeeNo: 'E20240007', name: '孙志强', gender: 'male',
    idCard: '110101196007077890', phone: '13800138007', email: 'sunzq@gov.cn',
    department: '办公室', position: '二级巡视员', level: '厅级',
    hireDate: '1990-05-01', status: EmployeeStatus.RETIRED,
    education: '研究生', major: '政治学', school: '中央党校',
    birthDate: '1960-07-07', nativePlace: '南京市', politicalStatus: '中共党员',
  },
  {
    id: '8', employeeNo: 'E20240008', name: '周婷婷', gender: 'female',
    idCard: '110101199308088901', phone: '13800138008', email: 'zhoutt@gov.cn',
    department: '宣传处', position: '科员', rank: '二级科员', level: '科员级',
    hireDate: '2020-08-15', status: EmployeeStatus.ACTIVE,
    education: '本科', major: '新闻传播学', school: '复旦大学',
    birthDate: '1993-08-08', nativePlace: '成都市', politicalStatus: '共青团员',
  },
];

export const mockTransfers: TransferRecord[] = [
  {
    id: '1', employeeId: '5', employeeName: '刘大伟',
    fromDepartment: '办公室', toDepartment: '信息中心',
    fromPosition: '副主任', toPosition: '高级工程师',
    transferDate: '2024-01-15', reason: '工作需要，专业技术岗位调整',
    status: 'approved',
  },
  {
    id: '2', employeeId: '8', employeeName: '周婷婷',
    fromDepartment: '人事处', toDepartment: '宣传处',
    fromPosition: '科员', toPosition: '科员',
    transferDate: '2024-03-01', reason: '个人申请，专业对口',
    status: 'approved',
  },
  {
    id: '3', employeeId: '3', employeeName: '王建国',
    fromDepartment: '财务处', toDepartment: '审计处',
    fromPosition: '科员', toPosition: '科员',
    transferDate: '2024-06-01', reason: '部门间轮岗',
    status: 'pending',
  },
];

export const mockOnboardings: OnboardingRecord[] = [
  {
    id: '1', employeeId: '5', employeeName: '刘大伟',
    department: '信息中心', position: '高级工程师',
    onboardDate: '2024-07-01', status: 'pending',
  },
];
