import type { PerformanceIndicator, PerformanceScore, PerformanceTrend } from '../types';

export const mockIndicators: PerformanceIndicator[] = [
  { id: 'ind1', name: '工作质量', weight: 30, maxScore: 100, department: '通用', description: '工作完成质量与准确性' },
  { id: 'ind2', name: '工作效率', weight: 20, maxScore: 100, department: '通用', description: '工作完成速度与及时性' },
  { id: 'ind3', name: '团队协作', weight: 20, maxScore: 100, department: '通用', description: '与同事配合及协作能力' },
  { id: 'ind4', name: '学习创新', weight: 15, maxScore: 100, department: '通用', description: '学习新知识及创新能力' },
  { id: 'ind5', name: '服务态度', weight: 15, maxScore: 100, department: '通用', description: '服务意识与群众满意度' },
];

export const mockScores: PerformanceScore[] = [
  {
    id: 'ps1', employeeId: 'e1', employeeName: '张明', department: '办公室', period: '2024-Q1',
    scores: [
      { indicatorId: 'ind1', indicatorName: '工作质量', score: 90, maxScore: 100 },
      { indicatorId: 'ind2', indicatorName: '工作效率', score: 85, maxScore: 100 },
      { indicatorId: 'ind3', indicatorName: '团队协作', score: 88, maxScore: 100 },
      { indicatorId: 'ind4', indicatorName: '学习创新', score: 80, maxScore: 100 },
      { indicatorId: 'ind5', indicatorName: '服务态度', score: 92, maxScore: 100 },
    ],
    totalScore: 87.1, grade: 'A', evaluatedBy: '王主任', evaluatedAt: '2024-04-05',
  },
  {
    id: 'ps2', employeeId: 'e2', employeeName: '李婷', department: '财务处', period: '2024-Q1',
    scores: [
      { indicatorId: 'ind1', indicatorName: '工作质量', score: 95, maxScore: 100 },
      { indicatorId: 'ind2', indicatorName: '工作效率', score: 88, maxScore: 100 },
      { indicatorId: 'ind3', indicatorName: '团队协作', score: 82, maxScore: 100 },
      { indicatorId: 'ind4', indicatorName: '学习创新', score: 78, maxScore: 100 },
      { indicatorId: 'ind5', indicatorName: '服务态度', score: 85, maxScore: 100 },
    ],
    totalScore: 86.4, grade: 'A', evaluatedBy: '李处长', evaluatedAt: '2024-04-05',
  },
  {
    id: 'ps3', employeeId: 'e3', employeeName: '王强', department: '信息中心', period: '2024-Q1',
    scores: [
      { indicatorId: 'ind1', indicatorName: '工作质量', score: 92, maxScore: 100 },
      { indicatorId: 'ind2', indicatorName: '工作效率', score: 90, maxScore: 100 },
      { indicatorId: 'ind3', indicatorName: '团队协作', score: 85, maxScore: 100 },
      { indicatorId: 'ind4', indicatorName: '学习创新', score: 95, maxScore: 100 },
      { indicatorId: 'ind5', indicatorName: '服务态度', score: 80, maxScore: 100 },
    ],
    totalScore: 88.9, grade: 'S', evaluatedBy: '张处长', evaluatedAt: '2024-04-06',
  },
  {
    id: 'ps4', employeeId: 'e4', employeeName: '赵雪', department: '办公室', period: '2024-Q1',
    scores: [
      { indicatorId: 'ind1', indicatorName: '工作质量', score: 75, maxScore: 100 },
      { indicatorId: 'ind2', indicatorName: '工作效率', score: 70, maxScore: 100 },
      { indicatorId: 'ind3', indicatorName: '团队协作', score: 80, maxScore: 100 },
      { indicatorId: 'ind4', indicatorName: '学习创新', score: 72, maxScore: 100 },
      { indicatorId: 'ind5', indicatorName: '服务态度', score: 85, maxScore: 100 },
    ],
    totalScore: 76.1, grade: 'B', evaluatedBy: '王主任', evaluatedAt: '2024-04-05',
  },
  {
    id: 'ps5', employeeId: 'e6', employeeName: '刘芳', department: '服务中心', period: '2024-Q1',
    scores: [
      { indicatorId: 'ind1', indicatorName: '工作质量', score: 65, maxScore: 100 },
      { indicatorId: 'ind2', indicatorName: '工作效率', score: 60, maxScore: 100 },
      { indicatorId: 'ind3', indicatorName: '团队协作', score: 70, maxScore: 100 },
      { indicatorId: 'ind4', indicatorName: '学习创新', score: 55, maxScore: 100 },
      { indicatorId: 'ind5', indicatorName: '服务态度', score: 75, maxScore: 100 },
    ],
    totalScore: 64.5, grade: 'C', evaluatedBy: '王主任', evaluatedAt: '2024-04-07',
  },
];

export const mockTrends: PerformanceTrend[] = [
  { period: '2023-Q3', avgScore: 78.2, gradeDistribution: { S: 1, A: 2, B: 3, C: 1, D: 0 } },
  { period: '2023-Q4', avgScore: 80.5, gradeDistribution: { S: 1, A: 3, B: 2, C: 1, D: 0 } },
  { period: '2024-Q1', avgScore: 80.8, gradeDistribution: { S: 1, A: 2, B: 1, C: 1, D: 0 } },
];
