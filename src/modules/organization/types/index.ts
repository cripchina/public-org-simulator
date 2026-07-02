/** 部门信息 */
export interface Department {
  id: string;
  code: string;
  name: string;
  parentId: string | null;
  parentName?: string;
  leader?: string;
  leaderName?: string;
  sort: number;
  description?: string;
  establishedDate?: string;
  staffCount: number;
  status: 'active' | 'inactive';
}

/** 岗位信息 */
export interface OrgPosition {
  id: string;
  code: string;
  name: string;
  departmentId: string;
  departmentName: string;
  type: 'management' | 'professional' | 'technical' | 'service';
  level: string;
  headcount: number;
  filledCount: number;
  description?: string;
}

/** 组织树节点 */
export interface OrgTreeNode {
  id: string;
  name: string;
  code: string;
  type: 'dept' | 'position';
  leader?: string;
  staffCount?: number;
  children?: OrgTreeNode[];
}
