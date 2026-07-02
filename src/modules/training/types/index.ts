/** 培训类型 */
export enum TrainingType {
  INDUCTION = 'induction',     // 入职培训
  ON_JOB = 'on_job',           // 在职培训
  PROFESSIONAL = 'professional', // 专业培训
  LEADERSHIP = 'leadership',   // 领导力培训
  POLICY = 'policy',           // 政策学习
}

/** 培训计划 */
export interface TrainingPlan {
  id: string;
  name: string;
  type: TrainingType;
  organizer: string;
  startDate: string;
  endDate: string;
  location: string;
  capacity: number;
  enrolledCount: number;
  status: 'planning' | 'ongoing' | 'completed' | 'cancelled';
  description?: string;
  budget?: number;
}

/** 培训记录 */
export interface TrainingRecord {
  id: string;
  planId: string;
  planName: string;
  employeeId: string;
  employeeName: string;
  department: string;
  status: 'enrolled' | 'completed' | 'absent' | 'cancelled';
  score?: number;
  certificate?: string;
}
