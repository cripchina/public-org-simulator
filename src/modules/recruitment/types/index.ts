export interface Position {
  id: string;
  name: string;
  department: string;
  headcount: number;
  status: 'open' | 'closed' | 'paused';
  description: string;
  requirements: string;
  createdAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  gender: '男' | '女';
  age: number;
  education: string;
  experience: number;
  positionId: string;
  positionName?: string;
  status: 'pending' | 'interviewing' | 'approved' | 'rejected';
  phone: string;
  email: string;
  createdAt: string;
}

export interface Interview {
  id: string;
  candidateId: string;
  candidateName?: string;
  positionId: string;
  positionName?: string;
  interviewer: string;
  round: number;
  scheduledAt: string;
  result?: 'pass' | 'fail' | 'pending';
  feedback?: string;
}

export interface ApprovalStep {
  step: number;
  approver: string;
  status: 'pending' | 'approved' | 'rejected';
  comment?: string;
  operatedAt?: string;
}

export interface Approval {
  id: string;
  candidateId: string;
  candidateName?: string;
  positionId: string;
  positionName?: string;
  proposer: string;
  status: 'pending' | 'approved' | 'rejected';
  steps: ApprovalStep[];
  createdAt: string;
}
