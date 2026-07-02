export interface PerformanceIndicator {
  id: string;
  name: string;
  weight: number;
  maxScore: number;
  department: string;
  description: string;
}

export interface PerformanceScore {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  period: string;
  scores: { indicatorId: string; indicatorName: string; score: number; maxScore: number }[];
  totalScore: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  evaluatedBy: string;
  evaluatedAt: string;
}

export interface PerformanceTrend {
  period: string;
  avgScore: number;
  gradeDistribution: { S: number; A: number; B: number; C: number; D: number };
}
