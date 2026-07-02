# 公共组织模拟器 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 完成公共组织模拟器的招聘管理、薪资系统、绩效考核三大模块，构建一个完整的政府风格人事管理开源模板。

**Architecture:** 按领域组织模块，每个模块自包含（pages/components/services/types/mock），共享基础设施放在 shared 目录。服务层使用 mock 数据 + 预留 API 接口，便于对接真实后端。

**Tech Stack:** React 18 + TypeScript + Vite + Ant Design 5 + ECharts + React Router DOM v6

---

## Task 1: 共享基础设施 - 请求工具

**Files:**
- Create: `src/shared/utils/request.ts`
- Create: `src/shared/utils/format.ts`
- Create: `src/shared/types/common.ts`

- [ ] **Step 1: 创建公共类型定义**

```typescript
// src/shared/types/common.ts
export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
}

export type StatusColor = 'success' | 'warning' | 'error' | 'default' | 'processing';
```

- [ ] **Step 2: 创建请求工具**

```typescript
// src/shared/utils/request.ts
import type { ApiResponse } from '../types/common';

/**
 * 统一请求函数
 * 替换此函数内部实现即可对接真实后端
 * 
 * 示例（使用 fetch）：
 * const res = await fetch(config.url, {
 *   method: config.method || 'GET',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: config.data ? JSON.stringify(config.data) : undefined,
 * });
 * return res.json();
 */
export async function request<T>(config: {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
}): Promise<ApiResponse<T>> {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));

  // 动态导入 mock 数据处理器
  const { handleMockRequest } = await import('./mock-handler');
  const data = handleMockRequest<T>(config);

  return {
    code: 0,
    message: 'success',
    data,
  };
}
```

- [ ] **Step 3: 创建格式化工具**

```typescript
// src/shared/utils/format.ts
/** 金额格式化：10000 -> ¥10,000.00 */
export function formatMoney(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** 日期格式化：2024-01-15T08:00:00 -> 2024-01-15 */
export function formatDate(dateStr: string): string {
  return dateStr.slice(0, 10);
}

/** 日期时间格式化 */
export function formatDateTime(dateStr: string): string {
  return dateStr.replace('T', ' ').slice(0, 16);
}

/** 状态文本映射 */
export const statusTextMap: Record<string, string> = {
  // 通用
  active: '正常',
  inactive: '停用',
  pending: '待处理',
  // 招聘
  open: '招聘中',
  closed: '已关闭',
  paused: '已暂停',
  interviewing: '面试中',
  approved: '已通过',
  rejected: '已拒绝',
  // 薪资
  draft: '草稿',
  paid: '已发放',
  // 绩效
  S: '优秀',
  A: '良好',
  B: '合格',
  C: '待改进',
  D: '不合格',
};
```

- [ ] **Step 4: 创建 mock 请求处理器**

```typescript
// src/shared/utils/mock-handler.ts
import type { PageResult } from '../types/common';

// 各模块 mock 数据注册
const mockHandlers: Record<string, (config: any) => any> = {};

export function registerMockHandler(pattern: string, handler: (config: any) => any) {
  mockHandlers[pattern] = handler;
}

export function handleMockRequest<T>(config: { url: string; method?: string; data?: any }): T {
  for (const [pattern, handler] of Object.entries(mockHandlers)) {
    if (config.url.includes(pattern)) {
      return handler(config) as T;
    }
  }
  // 默认返回空数据
  return { list: [], total: 0, page: 1, pageSize: 10 } as T;
}

/** 通用分页处理 */
export function paginate<T>(list: T[], page: number = 1, pageSize: number = 10): PageResult<T> {
  const start = (page - 1) * pageSize;
  return {
    list: list.slice(start, start + pageSize),
    total: list.length,
    page,
    pageSize,
  };
}
```

---

## Task 2: 共享基础设施 - 通用组件

**Files:**
- Create: `src/shared/components/PageHeader.tsx`
- Create: `src/shared/components/SearchBar.tsx`
- Create: `src/shared/components/StatusTag.tsx`
- Create: `src/shared/hooks/useTable.ts`

- [ ] **Step 1: 创建 PageHeader 组件**

```tsx
// src/shared/components/PageHeader.tsx
import React from 'react';
import { Typography } from 'antd';

const { Title } = Typography;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  extra?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, extra }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
      <div>
        <Title level={4} style={{ margin: 0 }}>{title}</Title>
        {subtitle && <span style={{ color: '#888', fontSize: 13 }}>{subtitle}</span>}
      </div>
      {extra && <div>{extra}</div>}
    </div>
  );
};
```

- [ ] **Step 2: 创建 SearchBar 组件**

```tsx
// src/shared/components/SearchBar.tsx
import React from 'react';
import { Input, Select, Space } from 'antd';
import type { PaginationParams } from '../types/common';

const { Search } = Input;

interface SearchBarProps {
  onSearch: (params: PaginationParams) => void;
  placeholder?: string;
  filters?: {
    name: string;
    label: string;
    options: { label: string; value: string }[];
  }[];
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = '请输入关键词', filters }) => {
  const [keyword, setKeyword] = React.useState('');
  const [filterValues, setFilterValues] = React.useState<Record<string, string>>({});

  const handleSearch = () => {
    onSearch({ keyword, page: 1, pageSize: 10, ...filterValues });
  };

  return (
    <Space wrap style={{ marginBottom: 16 }}>
      <Search
        placeholder={placeholder}
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        onSearch={handleSearch}
        style={{ width: 240 }}
        allowClear
      />
      {filters?.map(f => (
        <Select
          key={f.name}
          placeholder={f.label}
          style={{ width: 140 }}
          value={filterValues[f.name] || undefined}
          onChange={val => {
            const newVals = { ...filterValues, [f.name]: val };
            setFilterValues(newVals);
            onSearch({ keyword, page: 1, pageSize: 10, ...newVals });
          }}
          options={[{ label: `全部${f.label}`, value: '' }, ...f.options]}
          allowClear
        />
      ))}
    </Space>
  );
};
```

- [ ] **Step 3: 创建 StatusTag 组件**

```tsx
// src/shared/components/StatusTag.tsx
import React from 'react';
import { Tag } from 'antd';
import { statusTextMap } from '../utils/format';

const colorMap: Record<string, string> = {
  active: 'success',
  inactive: 'default',
  pending: 'processing',
  open: 'processing',
  closed: 'default',
  paused: 'warning',
  interviewing: 'processing',
  approved: 'success',
  rejected: 'error',
  draft: 'default',
  paid: 'success',
  S: 'success',
  A: 'blue',
  B: 'processing',
  C: 'warning',
  D: 'error',
};

interface StatusTagProps {
  status: string;
}

export const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const color = colorMap[status] || 'default';
  const text = statusTextMap[status] || status;
  return <Tag color={color}>{text}</Tag>;
};
```

- [ ] **Step 4: 创建 useTable hook**

```typescript
// src/shared/hooks/useTable.ts
import { useState, useCallback } from 'react';
import type { ApiResponse, PageResult, PaginationParams } from '../types/common';

type FetchFn<T> = (params: PaginationParams) => Promise<ApiResponse<PageResult<T>>>;

export function useTable<T>(fetchFn: FetchFn<T>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [params, setParams] = useState<PaginationParams>({ page: 1, pageSize: 10 });

  const fetchData = useCallback(async (p?: PaginationParams) => {
    const query = { ...params, ...p };
    setParams(query);
    setLoading(true);
    try {
      const res = await fetchFn(query);
      if (res.code === 0) {
        setData(res.data.list);
        setTotal(res.data.total);
      }
    } finally {
      setLoading(false);
    }
  }, [params, fetchFn]);

  const refresh = useCallback(() => fetchData(), [fetchData]);

  return { data, loading, total, params, fetchData, refresh, setParams };
}
```

---

## Task 3: 招聘管理 - 类型与 Mock 数据

**Files:**
- Create: `src/modules/recruitment/types/index.ts`
- Create: `src/modules/recruitment/mock/index.ts`
- Create: `src/modules/recruitment/services/position.ts`
- Create: `src/modules/recruitment/services/candidate.ts`
- Create: `src/modules/recruitment/services/interview.ts`
- Create: `src/modules/recruitment/services/approval.ts`

- [ ] **Step 1: 创建招聘模块类型**

```typescript
// src/modules/recruitment/types/index.ts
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
```

- [ ] **Step 2: 创建招聘模块 Mock 数据**

```typescript
// src/modules/recruitment/mock/index.ts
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
```

- [ ] **Step 3: 创建职位服务**

```typescript
// src/modules/recruitment/services/position.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { Position } from '../types';
import { mockPositions } from '../mock';

// 注册 mock 处理器
registerMockHandler('/api/positions', (config) => {
  let list = [...mockPositions];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(p => p.name.includes(kw) || p.department.includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(p => p.status === config.data.status);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const positionService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Position>>({ url: '/api/positions', data: params }),
  getById: (id: string) =>
    request<Position>({ url: `/api/positions/${id}` }),
  create: (data: Partial<Position>) =>
    request<Position>({ url: '/api/positions', method: 'POST', data }),
  update: (id: string, data: Partial<Position>) =>
    request<Position>({ url: `/api/positions/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/positions/${id}`, method: 'DELETE' }),
};
```

- [ ] **Step 4: 创建候选人服务**

```typescript
// src/modules/recruitment/services/candidate.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { Candidate } from '../types';
import { mockCandidates } from '../mock';

registerMockHandler('/api/candidates', (config) => {
  let list = [...mockCandidates];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(c => c.name.includes(kw) || c.phone.includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(c => c.status === config.data.status);
  }
  if (config.data?.positionId) {
    list = list.filter(c => c.positionId === config.data.positionId);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const candidateService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Candidate>>({ url: '/api/candidates', data: params }),
  getById: (id: string) =>
    request<Candidate>({ url: `/api/candidates/${id}` }),
  create: (data: Partial<Candidate>) =>
    request<Candidate>({ url: '/api/candidates', method: 'POST', data }),
  update: (id: string, data: Partial<Candidate>) =>
    request<Candidate>({ url: `/api/candidates/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/candidates/${id}`, method: 'DELETE' }),
};
```

- [ ] **Step 5: 创建面试服务**

```typescript
// src/modules/recruitment/services/interview.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { Interview } from '../types';
import { mockInterviews } from '../mock';

registerMockHandler('/api/interviews', (config) => {
  let list = [...mockInterviews];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(i => (i.candidateName || '').includes(kw));
  }
  if (config.data?.result) {
    list = list.filter(i => i.result === config.data.result);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const interviewService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Interview>>({ url: '/api/interviews', data: params }),
  create: (data: Partial<Interview>) =>
    request<Interview>({ url: '/api/interviews', method: 'POST', data }),
  update: (id: string, data: Partial<Interview>) =>
    request<Interview>({ url: `/api/interviews/${id}`, method: 'PUT', data }),
};
```

- [ ] **Step 6: 创建审批服务**

```typescript
// src/modules/recruitment/services/approval.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { Approval } from '../types';
import { mockApprovals } from '../mock';

registerMockHandler('/api/approvals', (config) => {
  let list = [...mockApprovals];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(a => (a.candidateName || '').includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(a => a.status === config.data.status);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const approvalService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Approval>>({ url: '/api/approvals', data: params }),
  create: (data: Partial<Approval>) =>
    request<Approval>({ url: '/api/approvals', method: 'POST', data }),
  approve: (id: string, step: number, comment: string) =>
    request<Approval>({ url: `/api/approvals/${id}/approve`, method: 'PUT', data: { step, comment } }),
};
```

---

## Task 4: 招聘管理 - 职位列表页

**Files:**
- Create: `src/modules/recruitment/pages/PositionList.tsx`

- [ ] **Step 1: 创建职位列表页面**

```tsx
// src/modules/recruitment/pages/PositionList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { positionService } from '../services/position';
import type { Position } from '../types';

const PositionList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Position>(positionService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<Position | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleDelete = (record: Position) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除职位「${record.name}」吗？`,
      onOk: async () => {
        await positionService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleEdit = (record: Position) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await positionService.update(editing.id, values);
      message.success('更新成功');
    } else {
      await positionService.create(values);
      message.success('创建成功');
    }
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<Position> = [
    { title: '职位名称', dataIndex: 'name', key: 'name' },
    { title: '所属部门', dataIndex: 'department', key: 'department' },
    { title: '招聘人数', dataIndex: 'headcount', key: 'headcount', align: 'center' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '发布日期', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="职位管理"
        subtitle="管理招聘职位信息"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新增职位</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索职位名称或部门"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '招聘中', value: 'open' },
            { label: '已暂停', value: 'paused' },
            { label: '已关闭', value: 'closed' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal
        title={editing ? '编辑职位' : '新增职位'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="职位名称" rules={[{ required: true }]}>
            <Input placeholder="请输入职位名称" />
          </Form.Item>
          <Form.Item name="department" label="所属部门" rules={[{ required: true }]}>
            <Input placeholder="请输入所属部门" />
          </Form.Item>
          <Form.Item name="headcount" label="招聘人数" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="职位描述">
            <Input.TextArea rows={3} placeholder="请输入职位描述" />
          </Form.Item>
          <Form.Item name="requirements" label="任职要求">
            <Input.TextArea rows={3} placeholder="请输入任职要求" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PositionList;
```

---

## Task 5: 招聘管理 - 候选人管理页

**Files:**
- Create: `src/modules/recruitment/pages/CandidateList.tsx`

- [ ] **Step 1: 创建候选人管理页面**

```tsx
// src/modules/recruitment/pages/CandidateList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, Select, InputNumber, message, Descriptions } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { candidateService } from '../services/candidate';
import { positionService } from '../services/position';
import type { Candidate, Position } from '../types';

const CandidateList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Candidate>(candidateService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);
  useEffect(() => {
    positionService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setPositions(res.data.list);
    });
  }, []);

  const handleDelete = (record: Candidate) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除候选人「${record.name}」吗？`,
      onOk: async () => {
        await candidateService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleView = (record: Candidate) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const handleCreate = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await candidateService.create(values);
    message.success('添加成功');
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<Candidate> = [
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '性别', dataIndex: 'gender', key: 'gender', align: 'center' },
    { title: '年龄', dataIndex: 'age', key: 'age', align: 'center' },
    { title: '学历', dataIndex: 'education', key: 'education' },
    { title: '工作年限', dataIndex: 'experience', key: 'experience', align: 'center', render: (v: number) => `${v}年` },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '联系电话', dataIndex: 'phone', key: 'phone' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>详情</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="候选人管理"
        subtitle="管理应聘人员信息"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>添加候选人</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索姓名或电话"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '待处理', value: 'pending' },
            { label: '面试中', value: 'interviewing' },
            { label: '已通过', value: 'approved' },
            { label: '已拒绝', value: 'rejected' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      {/* 新增弹窗 */}
      <Modal title="添加候选人" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="gender" label="性别" rules={[{ required: true }]}>
            <Select options={[{ label: '男', value: '男' }, { label: '女', value: '女' }]} />
          </Form.Item>
          <Form.Item name="age" label="年龄" rules={[{ required: true }]}>
            <InputNumber min={18} max={65} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="education" label="学历" rules={[{ required: true }]}>
            <Select options={[
              { label: '大专', value: '大专' },
              { label: '本科', value: '本科' },
              { label: '硕士', value: '硕士' },
              { label: '博士', value: '博士' },
            ]} />
          </Form.Item>
          <Form.Item name="experience" label="工作年限" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} addonAfter="年" />
          </Form.Item>
          <Form.Item name="positionId" label="应聘职位" rules={[{ required: true }]}>
            <Select
              placeholder="请选择职位"
              options={positions.map(p => ({ label: p.name, value: p.id }))}
            />
          </Form.Item>
          <Form.Item name="phone" label="联系电话" rules={[{ required: true }]}>
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item name="email" label="电子邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>
        </Form>
      </Modal>
      {/* 详情弹窗 */}
      <Modal title="候选人详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)}>
        {selected && (
          <Descriptions column={2} bordered size="small">
            <Descriptions.Item label="姓名">{selected.name}</Descriptions.Item>
            <Descriptions.Item label="性别">{selected.gender}</Descriptions.Item>
            <Descriptions.Item label="年龄">{selected.age}岁</Descriptions.Item>
            <Descriptions.Item label="学历">{selected.education}</Descriptions.Item>
            <Descriptions.Item label="工作年限">{selected.experience}年</Descriptions.Item>
            <Descriptions.Item label="应聘职位">{selected.positionName}</Descriptions.Item>
            <Descriptions.Item label="电话">{selected.phone}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{selected.email}</Descriptions.Item>
            <Descriptions.Item label="状态"><StatusTag status={selected.status} /></Descriptions.Item>
            <Descriptions.Item label="申请日期">{selected.createdAt}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default CandidateList;
```

---

## Task 6: 招聘管理 - 面试安排页

**Files:**
- Create: `src/modules/recruitment/pages/InterviewList.tsx`

- [ ] **Step 1: 创建面试安排页面**

```tsx
// src/modules/recruitment/pages/InterviewList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, DatePicker, Select, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { interviewService } from '../services/interview';
import { candidateService } from '../services/candidate';
import type { Interview, Candidate } from '../types';
import { formatDateTime } from '../../../shared/utils/format';

const InterviewList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Interview>(interviewService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);
  useEffect(() => {
    candidateService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setCandidates(res.data.list.filter(c => c.status === 'interviewing'));
    });
  }, []);

  const resultMap: Record<string, { color: string; text: string }> = {
    pass: { color: 'green', text: '通过' },
    fail: { color: 'red', text: '未通过' },
    pending: { color: 'orange', text: '待定' },
  };

  const handleCreate = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await interviewService.create({
      ...values,
      scheduledAt: values.scheduledAt.toISOString(),
      result: 'pending',
    });
    message.success('面试安排成功');
    setModalOpen(false);
    refresh();
  };

  const handleResult = async (record: Interview, result: 'pass' | 'fail') => {
    await interviewService.update(record.id, { result });
    message.success('结果已更新');
    refresh();
  };

  const columns: ColumnsType<Interview> = [
    { title: '候选人', dataIndex: 'candidateName', key: 'candidateName' },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    { title: '面试官', dataIndex: 'interviewer', key: 'interviewer' },
    { title: '面试轮次', dataIndex: 'round', key: 'round', align: 'center', render: (v: number) => `第${v}轮` },
    { title: '面试时间', dataIndex: 'scheduledAt', key: 'scheduledAt', render: (v: string) => formatDateTime(v) },
    {
      title: '结果', dataIndex: 'result', key: 'result', align: 'center',
      render: (result: string) => {
        const info = resultMap[result] || { color: 'default', text: result };
        return <Tag color={info.color}>{info.text}</Tag>;
      },
    },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => record.result === 'pending' ? (
        <Space>
          <Button type="link" size="small" onClick={() => handleResult(record, 'pass')}>通过</Button>
          <Button type="link" size="small" danger onClick={() => handleResult(record, 'fail')}>不通过</Button>
        </Space>
      ) : <span style={{ color: '#999' }}>-</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="面试安排"
        subtitle="管理面试日程与结果"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>安排面试</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索候选人姓名"
        filters={[{
          name: 'result',
          label: '结果',
          options: [
            { label: '待定', value: 'pending' },
            { label: '通过', value: 'pass' },
            { label: '未通过', value: 'fail' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal title="安排面试" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="candidateId" label="候选人" rules={[{ required: true }]}>
            <Select
              placeholder="请选择候选人"
              options={candidates.map(c => ({ label: `${c.name} (${c.positionName})`, value: c.id }))}
            />
          </Form.Item>
          <Form.Item name="interviewer" label="面试官" rules={[{ required: true }]}>
            <Input placeholder="请输入面试官姓名" />
          </Form.Item>
          <Form.Item name="round" label="面试轮次" rules={[{ required: true }]}>
            <Select options={[
              { label: '第一轮', value: 1 },
              { label: '第二轮', value: 2 },
              { label: '第三轮', value: 3 },
            ]} />
          </Form.Item>
          <Form.Item name="scheduledAt" label="面试时间" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default InterviewList;
```

---

## Task 7: 招聘管理 - 审批流程页

**Files:**
- Create: `src/modules/recruitment/pages/ApprovalList.tsx`

- [ ] **Step 1: 创建审批流程页面**

```tsx
// src/modules/recruitment/pages/ApprovalList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Steps, Input, message, Timeline, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { FileSearchOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { approvalService } from '../services/approval';
import type { Approval } from '../types';
import { formatDate } from '../../../shared/utils/format';

const ApprovalList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Approval>(approvalService.getList);
  const [detailOpen, setDetailOpen] = useState(false);
  const [approveOpen, setApproveOpen] = useState(false);
  const [selected, setSelected] = useState<Approval | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => { fetchData(); }, []);

  const handleView = (record: Approval) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const handleApprove = (record: Approval) => {
    setSelected(record);
    setComment('');
    setApproveOpen(true);
  };

  const handleSubmitApprove = async () => {
    if (!selected) return;
    const pendingStep = selected.steps.find(s => s.status === 'pending');
    if (!pendingStep) return;
    await approvalService.approve(selected.id, pendingStep.step, comment);
    message.success('审批完成');
    setApproveOpen(false);
    setDetailOpen(false);
    refresh();
  };

  const columns: ColumnsType<Approval> = [
    { title: '候选人', dataIndex: 'candidateName', key: 'candidateName' },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    { title: '发起人', dataIndex: 'proposer', key: 'proposer' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '申请日期', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<FileSearchOutlined />} onClick={() => handleView(record)}>详情</Button>
          {record.status === 'pending' && (
            <Button type="link" size="small" onClick={() => handleApprove(record)}>审批</Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="录用审批" subtitle="管理录用审批流程" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索候选人姓名"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '待审批', value: 'pending' },
            { label: '已通过', value: 'approved' },
            { label: '已拒绝', value: 'rejected' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      {/* 详情弹窗 */}
      <Modal title="审批详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)} width={600}>
        {selected && (
          <>
            <p><b>候选人：</b>{selected.candidateName} | <b>职位：</b>{selected.positionName}</p>
            <p><b>发起人：</b>{selected.proposer} | <b>申请日期：</b>{formatDate(selected.createdAt)}</p>
            <Steps
              current={selected.steps.findIndex(s => s.status === 'pending')}
              status={selected.status === 'rejected' ? 'error' : 'process'}
              style={{ margin: '20px 0' }}
              items={selected.steps.map(step => ({
                title: `第${step.step}步`,
                description: step.approver,
                status: step.status === 'approved' ? 'finish' : step.status === 'rejected' ? 'error' : 'process',
              }))}
            />
            <Timeline
              items={selected.steps.filter(s => s.operatedAt).map(step => ({
                color: step.status === 'approved' ? 'green' : 'red',
                children: (
                  <div>
                    <b>第{step.step}步 - {step.approver}</b>
                    <span style={{ marginLeft: 8 }}><Tag color={step.status === 'approved' ? 'green' : 'red'}>{step.status === 'approved' ? '通过' : '拒绝'}</Tag></span>
                    <div style={{ color: '#666', fontSize: 12 }}>{step.operatedAt}</div>
                    {step.comment && <div style={{ marginTop: 4 }}>意见：{step.comment}</div>}
                  </div>
                ),
              }))}
            />
          </>
        )}
      </Modal>
      {/* 审批弹窗 */}
      <Modal title="审批操作" open={approveOpen} onOk={handleSubmitApprove} onCancel={() => setApproveOpen(false)}>
        <p>候选人：<b>{selected?.candidateName}</b></p>
        <Input.TextArea
          rows={3}
          placeholder="请输入审批意见"
          value={comment}
          onChange={e => setComment(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default ApprovalList;
```

---

## Task 8: 薪资系统 - 类型、Mock 数据与服务

**Files:**
- Create: `src/modules/salary/types/index.ts`
- Create: `src/modules/salary/mock/index.ts`
- Create: `src/modules/salary/services/salary.ts`
- Create: `src/modules/salary/services/payroll.ts`
- Create: `src/modules/salary/services/report.ts`

- [ ] **Step 1: 创建薪资模块类型**

```typescript
// src/modules/salary/types/index.ts
export interface SalaryRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  baseSalary: number;
  allowance: number;
  bonus: number;
  deduction: number;
  total: number;
  month: string;
}

export interface SalaryAdjustment {
  id: string;
  employeeId: string;
  employeeName?: string;
  type: 'raise' | 'cut' | 'bonus';
  amount: number;
  reason: string;
  effectiveDate: string;
  approvedBy: string;
}

export interface PayrollRecord {
  id: string;
  period: string;
  totalAmount: number;
  employeeCount: number;
  status: 'draft' | 'paid';
  paidAt?: string;
}

export interface SalaryReport {
  department: string;
  avgSalary: number;
  totalAmount: number;
  headcount: number;
}
```

- [ ] **Step 2: 创建薪资 Mock 数据**

```typescript
// src/modules/salary/mock/index.ts
import type { SalaryRecord, SalaryAdjustment, PayrollRecord, SalaryReport } from '../types';

export const mockSalaryRecords: SalaryRecord[] = [
  { id: 's1', employeeId: 'e1', employeeName: '张明', department: '办公室', baseSalary: 8000, allowance: 2000, bonus: 1500, deduction: 500, total: 11000, month: '2024-03' },
  { id: 's2', employeeId: 'e2', employeeName: '李婷', department: '财务处', baseSalary: 7500, allowance: 1800, bonus: 1200, deduction: 300, total: 10200, month: '2024-03' },
  { id: 's3', employeeId: 'e3', employeeName: '王强', department: '信息中心', baseSalary: 9000, allowance: 2200, bonus: 2000, deduction: 600, total: 12600, month: '2024-03' },
  { id: 's4', employeeId: 'e4', employeeName: '赵雪', department: '办公室', baseSalary: 7000, allowance: 1500, bonus: 1000, deduction: 200, total: 9300, month: '2024-03' },
  { id: 's5', employeeId: 'e5', employeeName: '陈伟', department: '信息中心', baseSalary: 8500, allowance: 2000, bonus: 1800, deduction: 400, total: 11900, month: '2024-03' },
  { id: 's6', employeeId: 'e6', employeeName: '刘芳', department: '服务中心', baseSalary: 6000, allowance: 1200, bonus: 800, deduction: 100, total: 7900, month: '2024-03' },
  { id: 's7', employeeId: 'e7', employeeName: '孙丽', department: '政策法规处', baseSalary: 8200, allowance: 1900, bonus: 1300, deduction: 350, total: 11050, month: '2024-03' },
  { id: 's8', employeeId: 'e1', employeeName: '张明', department: '办公室', baseSalary: 8000, allowance: 2000, bonus: 1000, deduction: 500, total: 10500, month: '2024-02' },
  { id: 's9', employeeId: 'e2', employeeName: '李婷', department: '财务处', baseSalary: 7500, allowance: 1800, bonus: 1000, deduction: 300, total: 10000, month: '2024-02' },
  { id: 's10', employeeId: 'e3', employeeName: '王强', department: '信息中心', baseSalary: 9000, allowance: 2200, bonus: 1500, deduction: 600, total: 12100, month: '2024-02' },
];

export const mockAdjustments: SalaryAdjustment[] = [
  { id: 'adj1', employeeId: 'e1', employeeName: '张明', type: 'raise', amount: 500, reason: '年度调薪', effectiveDate: '2024-04-01', approvedBy: '张局长' },
  { id: 'adj2', employeeId: 'e3', employeeName: '王强', type: 'bonus', amount: 2000, reason: '项目奖金', effectiveDate: '2024-03-15', approvedBy: '李处长' },
  { id: 'adj3', employeeId: 'e6', employeeName: '刘芳', type: 'raise', amount: 300, reason: '岗位调整', effectiveDate: '2024-04-01', approvedBy: '王主任' },
];

export const mockPayrolls: PayrollRecord[] = [
  { id: 'pay1', period: '2024年2月', totalAmount: 73900, employeeCount: 7, status: 'paid', paidAt: '2024-03-05' },
  { id: 'pay2', period: '2024年3月', totalAmount: 83950, employeeCount: 7, status: 'draft' },
];

export const mockSalaryReport: SalaryReport[] = [
  { department: '办公室', avgSalary: 10150, totalAmount: 20300, headcount: 2 },
  { department: '财务处', avgSalary: 10100, totalAmount: 10200, headcount: 1 },
  { department: '信息中心', avgSalary: 12250, totalAmount: 24500, headcount: 2 },
  { department: '服务中心', avgSalary: 7900, totalAmount: 7900, headcount: 1 },
  { department: '政策法规处', avgSalary: 11050, totalAmount: 11050, headcount: 1 },
];
```

- [ ] **Step 3: 创建薪资服务**

```typescript
// src/modules/salary/services/salary.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { SalaryRecord, SalaryAdjustment } from '../types';
import { mockSalaryRecords, mockAdjustments } from '../mock';

registerMockHandler('/api/salaries', (config) => {
  let list = [...mockSalaryRecords];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(s => s.employeeName.includes(kw) || s.department.includes(kw));
  }
  if (config.data?.month) {
    list = list.filter(s => s.month === config.data.month);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

registerMockHandler('/api/salary-adjustments', (config) => {
  return paginate([...mockAdjustments], config.data?.page, config.data?.pageSize);
});

export const salaryService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<SalaryRecord>>({ url: '/api/salaries', data: params }),
  getAdjustments: (params?: PaginationParams) =>
    request<PageResult<SalaryAdjustment>>({ url: '/api/salary-adjustments', data: params }),
  createAdjustment: (data: Partial<SalaryAdjustment>) =>
    request<SalaryAdjustment>({ url: '/api/salary-adjustments', method: 'POST', data }),
};
```

- [ ] **Step 4: 创建发放记录服务**

```typescript
// src/modules/salary/services/payroll.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { PayrollRecord } from '../types';
import { mockPayrolls } from '../mock';

registerMockHandler('/api/payrolls', (config) => {
  return paginate([...mockPayrolls], config.data?.page, config.data?.pageSize);
});

export const payrollService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PayrollRecord>>({ url: '/api/payrolls', data: params }),
  markPaid: (id: string) =>
    request<PayrollRecord>({ url: `/api/payrolls/${id}/pay`, method: 'PUT' }),
};
```

- [ ] **Step 5: 创建报表服务**

```typescript
// src/modules/salary/services/report.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler } from '../../../shared/utils/mock-handler';
import type { ApiResponse } from '../../../shared/types/common';
import type { SalaryReport } from '../types';
import { mockSalaryReport } from '../mock';

registerMockHandler('/api/salary-reports', () => mockSalaryReport);

export const reportService = {
  getDepartmentReport: () =>
    request<SalaryReport[]>({ url: '/api/salary-reports' }),
};
```

---

## Task 9: 薪资系统 - 薪资记录页

**Files:**
- Create: `src/modules/salary/pages/SalaryList.tsx`

- [ ] **Step 1: 创建薪资记录页面**

```tsx
// src/modules/salary/pages/SalaryList.tsx
import React, { useEffect } from 'react';
import { Table, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { salaryService } from '../services/salary';
import type { SalaryRecord } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const SalaryList: React.FC = () => {
  const { data, loading, total, params, fetchData } = useTable<SalaryRecord>(salaryService.getList);

  useEffect(() => { fetchData(); }, []);

  const columns: ColumnsType<SalaryRecord> = [
    { title: '员工姓名', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '月份', dataIndex: 'month', key: 'month' },
    { title: '基本工资', dataIndex: 'baseSalary', key: 'baseSalary', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '津贴', dataIndex: 'allowance', key: 'allowance', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '奖金', dataIndex: 'bonus', key: 'bonus', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '扣款', dataIndex: 'deduction', key: 'deduction', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '实发工资', dataIndex: 'total', key: 'total', align: 'right', render: (v: number) => <b style={{ color: '#1677ff' }}>{formatMoney(v)}</b> },
  ];

  return (
    <div>
      <PageHeader title="薪资记录" subtitle="查看员工薪资明细" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索员工或部门"
        filters={[{
          name: 'month',
          label: '月份',
          options: [
            { label: '2024-03', value: '2024-03' },
            { label: '2024-02', value: '2024-02' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
    </div>
  );
};

export default SalaryList;
```

---

## Task 10: 薪资系统 - 薪资调整页

**Files:**
- Create: `src/modules/salary/pages/SalaryAdjust.tsx`

- [ ] **Step 1: 创建薪资调整页面**

```tsx
// src/modules/salary/pages/SalaryAdjust.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, InputNumber, Select, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { salaryService } from '../services/salary';
import type { SalaryAdjustment } from '../types';
import { formatMoney, formatDate } from '../../../shared/utils/format';

const typeMap: Record<string, { color: string; text: string }> = {
  raise: { color: 'green', text: '加薪' },
  cut: { color: 'red', text: '降薪' },
  bonus: { color: 'blue', text: '奖金' },
};

const SalaryAdjust: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<SalaryAdjustment>(salaryService.getAdjustments);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await salaryService.createAdjustment(values);
    message.success('调整记录已添加');
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<SalaryAdjustment> = [
    { title: '员工', dataIndex: 'employeeName', key: 'employeeName' },
    {
      title: '类型', dataIndex: 'type', key: 'type', align: 'center',
      render: (type: string) => {
        const info = typeMap[type] || { color: 'default', text: type };
        return <Tag color={info.color}>{info.text}</Tag>;
      },
    },
    { title: '金额', dataIndex: 'amount', key: 'amount', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '原因', dataIndex: 'reason', key: 'reason' },
    { title: '生效日期', dataIndex: 'effectiveDate', key: 'effectiveDate', render: (v: string) => formatDate(v) },
    { title: '审批人', dataIndex: 'approvedBy', key: 'approvedBy' },
  ];

  return (
    <div>
      <PageHeader
        title="薪资调整"
        subtitle="管理薪资变动记录"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>新增调整</Button>}
      />
      <SearchBar onSearch={fetchData} placeholder="搜索员工姓名" />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal title="新增薪资调整" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="employeeName" label="员工姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入员工姓名" />
          </Form.Item>
          <Form.Item name="type" label="调整类型" rules={[{ required: true }]}>
            <Select options={[
              { label: '加薪', value: 'raise' },
              { label: '降薪', value: 'cut' },
              { label: '奖金', value: 'bonus' },
            ]} />
          </Form.Item>
          <Form.Item name="amount" label="金额" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} addonAfter="元" />
          </Form.Item>
          <Form.Item name="reason" label="调整原因" rules={[{ required: true }]}>
            <Input placeholder="请输入调整原因" />
          </Form.Item>
          <Form.Item name="effectiveDate" label="生效日期" rules={[{ required: true }]}>
            <Input placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="approvedBy" label="审批人" rules={[{ required: true }]}>
            <Input placeholder="请输入审批人" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SalaryAdjust;
```

---

## Task 11: 薪资系统 - 报表统计页

**Files:**
- Create: `src/modules/salary/pages/SalaryReport.tsx`

- [ ] **Step 1: 创建报表统计页面**

```tsx
// src/modules/salary/pages/SalaryReport.tsx
import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Table } from 'antd';
import ReactECharts from 'echarts-for-react';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '../../../shared/components/PageHeader';
import { reportService } from '../services/report';
import type { SalaryReport } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const SalaryReportPage: React.FC = () => {
  const [report, setReport] = useState<SalaryReport[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    reportService.getDepartmentReport().then(res => {
      if (res.code === 0) setReport(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const totalAmount = report.reduce((sum, r) => sum + r.totalAmount, 0);
  const totalHeadcount = report.reduce((sum, r) => sum + r.headcount, 0);
  const avgSalary = totalHeadcount > 0 ? totalAmount / totalHeadcount : 0;

  const pieOption = {
    title: { text: '各部门薪资占比', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}元 ({d}%)' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: report.map(r => ({ name: r.department, value: r.totalAmount })),
      emphasis: { itemStyle: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0,0,0,0.5)' } },
    }],
  };

  const barOption = {
    title: { text: '部门平均薪资对比', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: report.map(r => r.department), axisLabel: { rotate: 30 } },
    yAxis: { type: 'value', name: '元' },
    series: [{
      type: 'bar',
      data: report.map(r => r.avgSalary),
      itemStyle: { color: '#1677ff' },
      label: { show: true, position: 'top', formatter: '{c}元' },
    }],
  };

  const columns: ColumnsType<SalaryReport> = [
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '人数', dataIndex: 'headcount', key: 'headcount', align: 'center' },
    { title: '平均薪资', dataIndex: 'avgSalary', key: 'avgSalary', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '薪资总额', dataIndex: 'totalAmount', key: 'totalAmount', align: 'right', render: (v: number) => <b style={{ color: '#1677ff' }}>{formatMoney(v)}</b> },
  ];

  return (
    <div>
      <PageHeader title="薪资报表" subtitle="部门薪资统计分析" />
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={8}>
          <Card><Statistic title="在编人数" value={totalHeadcount} suffix="人" /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="月薪资总额" value={totalAmount} precision={2} prefix="¥" /></Card>
        </Col>
        <Col span={8}>
          <Card><Statistic title="人均薪资" value={avgSalary} precision={2} prefix="¥" /></Card>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Card><ReactECharts option={pieOption} style={{ height: 300 }} /></Card>
        </Col>
        <Col span={12}>
          <Card><ReactECharts option={barOption} style={{ height: 300 }} /></Card>
        </Col>
      </Row>
      <Table
        rowKey="department"
        columns={columns}
        dataSource={report}
        loading={loading}
        pagination={false}
      />
    </div>
  );
};

export default SalaryReportPage;
```

---

## Task 12: 薪资系统 - 发放记录页

**Files:**
- Create: `src/modules/salary/pages/PayrollList.tsx`

- [ ] **Step 1: 创建发放记录页面**

```tsx
// src/modules/salary/pages/PayrollList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CheckCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { payrollService } from '../services/payroll';
import type { PayrollRecord } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const PayrollList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<PayrollRecord>(payrollService.getList);

  useEffect(() => { fetchData(); }, []);

  const handlePay = (record: PayrollRecord) => {
    Modal.confirm({
      title: '确认发放',
      content: `确认发放「${record.period}」薪资，总额 ${formatMoney(record.totalAmount)}？`,
      onOk: async () => {
        await payrollService.markPaid(record.id);
        message.success('发放成功');
        refresh();
      },
    });
  };

  const columns: ColumnsType<PayrollRecord> = [
    { title: '发放周期', dataIndex: 'period', key: 'period' },
    { title: '发放人数', dataIndex: 'employeeCount', key: 'employeeCount', align: 'center', render: (v: number) => `${v}人` },
    { title: '发放总额', dataIndex: 'totalAmount', key: 'totalAmount', align: 'right', render: (v: number) => <b style={{ color: '#1677ff' }}>{formatMoney(v)}</b> },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '发放时间', dataIndex: 'paidAt', key: 'paidAt', render: (v?: string) => v || '-' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => record.status === 'draft' ? (
        <Button type="primary" size="small" icon={<CheckCircleOutlined />} onClick={() => handlePay(record)}>确认发放</Button>
      ) : <span style={{ color: '#999' }}>已完成</span>,
    },
  ];

  return (
    <div>
      <PageHeader title="发放记录" subtitle="管理薪资发放历史" />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
    </div>
  );
};

export default PayrollList;
```

---

## Task 13: 绩效考核 - 类型、Mock 数据与服务

**Files:**
- Create: `src/modules/performance/types/index.ts`
- Create: `src/modules/performance/mock/index.ts`
- Create: `src/modules/performance/services/indicator.ts`
- Create: `src/modules/performance/services/score.ts`
- Create: `src/modules/performance/services/trend.ts`

- [ ] **Step 1: 创建绩效模块类型**

```typescript
// src/modules/performance/types/index.ts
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
```

- [ ] **Step 2: 创建绩效 Mock 数据**

```typescript
// src/modules/performance/mock/index.ts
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
```

- [ ] **Step 3: 创建绩效服务**

```typescript
// src/modules/performance/services/indicator.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { PerformanceIndicator } from '../types';
import { mockIndicators } from '../mock';

registerMockHandler('/api/indicators', (config) => {
  return paginate([...mockIndicators], config.data?.page, config.data?.pageSize);
});

export const indicatorService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PerformanceIndicator>>({ url: '/api/indicators', data: params }),
  create: (data: Partial<PerformanceIndicator>) =>
    request<PerformanceIndicator>({ url: '/api/indicators', method: 'POST', data }),
  update: (id: string, data: Partial<PerformanceIndicator>) =>
    request<PerformanceIndicator>({ url: `/api/indicators/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/indicators/${id}`, method: 'DELETE' }),
};
```

- [ ] **Step 4: 创建评分服务**

```typescript
// src/modules/performance/services/score.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { ApiResponse, PageResult, PaginationParams } from '../../../shared/types/common';
import type { PerformanceScore } from '../types';
import { mockScores } from '../mock';

registerMockHandler('/api/scores', (config) => {
  let list = [...mockScores];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(s => s.employeeName.includes(kw) || s.department.includes(kw));
  }
  if (config.data?.grade) {
    list = list.filter(s => s.grade === config.data.grade);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const scoreService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PerformanceScore>>({ url: '/api/scores', data: params }),
  create: (data: Partial<PerformanceScore>) =>
    request<PerformanceScore>({ url: '/api/scores', method: 'POST', data }),
};
```

- [ ] **Step 5: 创建趋势服务**

```typescript
// src/modules/performance/services/trend.ts
import { request } from '../../../shared/utils/request';
import { registerMockHandler } from '../../../shared/utils/mock-handler';
import type { ApiResponse } from '../../../shared/types/common';
import type { PerformanceTrend } from '../types';
import { mockTrends } from '../mock';

registerMockHandler('/api/performance-trends', () => mockTrends);

export const trendService = {
  getTrends: () =>
    request<PerformanceTrend[]>({ url: '/api/performance-trends' }),
};
```

---

## Task 14: 绩效考核 - 考核指标页

**Files:**
- Create: `src/modules/performance/pages/IndicatorList.tsx`

- [ ] **Step 1: 创建考核指标页面**

```tsx
// src/modules/performance/pages/IndicatorList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { indicatorService } from '../services/indicator';
import type { PerformanceIndicator } from '../types';

const IndicatorList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<PerformanceIndicator>(indicatorService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<PerformanceIndicator | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleDelete = (record: PerformanceIndicator) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除指标「${record.name}」吗？`,
      onOk: async () => {
        await indicatorService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleEdit = (record: PerformanceIndicator) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await indicatorService.update(editing.id, values);
      message.success('更新成功');
    } else {
      await indicatorService.create(values);
      message.success('创建成功');
    }
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<PerformanceIndicator> = [
    { title: '指标名称', dataIndex: 'name', key: 'name' },
    { title: '适用部门', dataIndex: 'department', key: 'department' },
    { title: '权重', dataIndex: 'weight', key: 'weight', align: 'center', render: (v: number) => `${v}%` },
    { title: '满分', dataIndex: 'maxScore', key: 'maxScore', align: 'center' },
    { title: '说明', dataIndex: 'description', key: 'description' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="考核指标"
        subtitle="定义绩效考核评分标准"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新增指标</Button>}
      />
      <SearchBar onSearch={fetchData} placeholder="搜索指标名称" />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal title={editing ? '编辑指标' : '新增指标'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="指标名称" rules={[{ required: true }]}>
            <Input placeholder="请输入指标名称" />
          </Form.Item>
          <Form.Item name="department" label="适用部门" rules={[{ required: true }]}>
            <Input placeholder="请输入适用部门" />
          </Form.Item>
          <Form.Item name="weight" label="权重（%）" rules={[{ required: true }]}>
            <InputNumber min={1} max={100} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="maxScore" label="满分" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="指标说明">
            <Input.TextArea rows={3} placeholder="请输入指标说明" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default IndicatorList;
```

---

## Task 15: 绩效考核 - 评分管理页

**Files:**
- Create: `src/modules/performance/pages/ScoreList.tsx`

- [ ] **Step 1: 创建评分管理页面**

```tsx
// src/modules/performance/pages/ScoreList.tsx
import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Descriptions, Tag, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { scoreService } from '../services/score';
import type { PerformanceScore } from '../types';

const gradeColor: Record<string, string> = {
  S: 'gold', A: 'green', B: 'blue', C: 'orange', D: 'red',
};

const ScoreList: React.FC = () => {
  const { data, loading, total, params, fetchData } = useTable<PerformanceScore>(scoreService.getList);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<PerformanceScore | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleView = (record: PerformanceScore) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const columns: ColumnsType<PerformanceScore> = [
    { title: '员工姓名', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '考核周期', dataIndex: 'period', key: 'period' },
    { title: '综合得分', dataIndex: 'totalScore', key: 'totalScore', align: 'center', render: (v: number) => <b style={{ color: '#1677ff', fontSize: 16 }}>{v}</b> },
    {
      title: '等级', dataIndex: 'grade', key: 'grade', align: 'center',
      render: (grade: string) => <Tag color={gradeColor[grade]}>{grade}</Tag>,
    },
    { title: '考核人', dataIndex: 'evaluatedBy', key: 'evaluatedBy' },
    { title: '考核日期', dataIndex: 'evaluatedAt', key: 'evaluatedAt' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>详情</Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="评分管理" subtitle="查看员工绩效考核评分" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索员工或部门"
        filters={[{
          name: 'grade',
          label: '等级',
          options: [
            { label: 'S-优秀', value: 'S' },
            { label: 'A-良好', value: 'A' },
            { label: 'B-合格', value: 'B' },
            { label: 'C-待改进', value: 'C' },
            { label: 'D-不合格', value: 'D' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal title="评分详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)} width={700}>
        {selected && (
          <>
            <Descriptions column={2} bordered size="small" style={{ marginBottom: 16 }}>
              <Descriptions.Item label="员工">{selected.employeeName}</Descriptions.Item>
              <Descriptions.Item label="部门">{selected.department}</Descriptions.Item>
              <Descriptions.Item label="周期">{selected.period}</Descriptions.Item>
              <Descriptions.Item label="等级"><Tag color={gradeColor[selected.grade]}>{selected.grade}</Tag></Descriptions.Item>
              <Descriptions.Item label="考核人">{selected.evaluatedBy}</Descriptions.Item>
              <Descriptions.Item label="日期">{selected.evaluatedAt}</Descriptions.Item>
            </Descriptions>
            <Table
              rowKey="indicatorId"
              size="small"
              pagination={false}
              columns={[
                { title: '指标', dataIndex: 'indicatorName' },
                { title: '得分', dataIndex: 'score', align: 'center', render: (v: number) => <b>{v}</b> },
                { title: '满分', dataIndex: 'maxScore', align: 'center' },
                { title: '得分率', key: 'rate', align: 'center', render: (_, r) => `${((r.score / r.maxScore) * 100).toFixed(0)}%` },
              ]}
              dataSource={selected.scores}
              summary={() => (
                <Table.Summary fixed>
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0}><b>综合得分</b></Table.Summary.Cell>
                    <Table.Summary.Cell index={1} align="center">
                      <b style={{ color: '#1677ff', fontSize: 18 }}>{selected.totalScore}</b>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={2} />
                    <Table.Summary.Cell index={3} />
                  </Table.Summary.Row>
                </Table.Summary>
              )}
            />
          </>
        )}
      </Modal>
    </div>
  );
};

export default ScoreList;
```

---

## Task 16: 绩效考核 - 趋势图表页

**Files:**
- Create: `src/modules/performance/pages/TrendChart.tsx`

- [ ] **Step 1: 创建趋势图表页面**

```tsx
// src/modules/performance/pages/TrendChart.tsx
import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { trendService } from '../services/trend';
import type { PerformanceTrend } from '../types';

const TrendChart: React.FC = () => {
  const [trends, setTrends] = useState<PerformanceTrend[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    trendService.getTrends().then(res => {
      if (res.code === 0) setTrends(res.data);
    }).finally(() => setLoading(false));
  }, []);

  const latestTrend = trends[trends.length - 1];

  const lineOption = {
    title: { text: '平均分趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: trends.map(t => t.period) },
    yAxis: { type: 'value', name: '分', min: 60, max: 100 },
    series: [{
      type: 'line',
      data: trends.map(t => t.avgScore),
      smooth: true,
      itemStyle: { color: '#1677ff' },
      areaStyle: { color: 'rgba(22,119,255,0.1)' },
      label: { show: true, formatter: '{c}分' },
    }],
  };

  const stackedBarOption = {
    title: { text: '等级分布趋势', left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { bottom: 0 },
    xAxis: { type: 'category', data: trends.map(t => t.period) },
    yAxis: { type: 'value', name: '人数' },
    series: [
      { name: 'S', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.S), itemStyle: { color: '#faad14' } },
      { name: 'A', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.A), itemStyle: { color: '#52c41a' } },
      { name: 'B', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.B), itemStyle: { color: '#1677ff' } },
      { name: 'C', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.C), itemStyle: { color: '#fa8c16' } },
      { name: 'D', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.D), itemStyle: { color: '#f5222d' } },
    ],
  };

  return (
    <div>
      <PageHeader title="趋势分析" subtitle="绩效数据变化趋势" />
      {latestTrend && (
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={8}>
            <Card><Statistic title="最新周期" value={latestTrend.period} /></Card>
          </Col>
          <Col span={8}>
            <Card><Statistic title="最新平均分" value={latestTrend.avgScore} precision={1} suffix="分" /></Card>
          </Col>
          <Col span={8}>
            <Card><Statistic title="优秀率（S+A）" value={((latestTrend.gradeDistribution.S + latestTrend.gradeDistribution.A) / trends.reduce((s, t) => s + t.gradeDistribution.S + t.gradeDistribution.A + t.gradeDistribution.B + t.gradeDistribution.C + t.gradeDistribution.D, 0) * 100 * trends.length).toFixed(1)} suffix="%" /></Card>
          </Col>
        </Row>
      )}
      <Row gutter={16}>
        <Col span={12}>
          <Card><ReactECharts option={lineOption} style={{ height: 350 }} /></Card>
        </Col>
        <Col span={12}>
          <Card><ReactECharts option={stackedBarOption} style={{ height: 350 }} /></Card>
        </Col>
      </Row>
    </div>
  );
};

export default TrendChart;
```

---

## Task 17: 绩效考核 - 联动视图页

**Files:**
- Create: `src/modules/performance/pages/LinkView.tsx`

- [ ] **Step 1: 创建绩效薪资联动视图页面**

```tsx
// src/modules/performance/pages/LinkView.tsx
import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Table, Tag } from 'antd';
import ReactECharts from 'echarts-for-react';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '../../../shared/components/PageHeader';
import { scoreService } from '../services/score';
import { salaryService } from '../../salary/services/salary';
import type { PerformanceScore } from '../types';
import type { SalaryRecord } from '../../salary/types';
import { formatMoney } from '../../../shared/utils/format';

const LinkView: React.FC = () => {
  const [scores, setScores] = useState<PerformanceScore[]>([]);
  const [salaries, setSalaries] = useState<SalaryRecord[]>([]);

  useEffect(() => {
    scoreService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setScores(res.data.list);
    });
    salaryService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setSalaries(res.data.list);
    });
  }, []);

  // 关联数据：按员工姓名匹配
  const linkedData = scores.map(score => {
    const salary = salaries.find(s => s.employeeName === score.employeeName);
    return {
      ...score,
      salary: salary?.total || 0,
      month: salary?.month || '-',
    };
  });

  const scatterOption = {
    title: { text: '绩效得分 vs 薪资水平', left: 'center' },
    tooltip: {
      formatter: (params: any) => {
        const d = linkedData[params.dataIndex];
        return `${d.employeeName}<br/>绩效: ${d.totalScore}分<br/>薪资: ${formatMoney(d.salary)}`;
      },
    },
    xAxis: { type: 'value', name: '绩效得分', min: 50, max: 100 },
    yAxis: { type: 'value', name: '薪资（元）' },
    series: [{
      type: 'scatter',
      symbolSize: 20,
      data: linkedData.map(d => [d.totalScore, d.salary]),
      itemStyle: { color: '#1677ff' },
      label: {
        show: true,
        formatter: (params: any) => linkedData[params.dataIndex]?.employeeName || '',
        position: 'top',
        fontSize: 11,
      },
    }],
  };

  const columns: ColumnsType<typeof linkedData[0]> = [
    { title: '员工', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '绩效得分', dataIndex: 'totalScore', key: 'totalScore', align: 'center', render: (v: number) => <b style={{ color: '#1677ff' }}>{v}</b> },
    {
      title: '绩效等级', dataIndex: 'grade', key: 'grade', align: 'center',
      render: (g: string) => {
        const color: Record<string, string> = { S: 'gold', A: 'green', B: 'blue', C: 'orange', D: 'red' };
        return <Tag color={color[g]}>{g}</Tag>;
      },
    },
    { title: '对应薪资', dataIndex: 'salary', key: 'salary', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '月份', dataIndex: 'month', key: 'month' },
  ];

  return (
    <div>
      <PageHeader title="绩效薪资联动" subtitle="绩效评分与薪资水平关联分析" />
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={24}>
          <Card><ReactECharts option={scatterOption} style={{ height: 350 }} /></Card>
        </Col>
      </Row>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={linkedData}
        pagination={false}
      />
    </div>
  );
};

export default LinkView;
```

---

## Task 18: 更新路由与菜单

**Files:**
- Modify: `src/router.tsx`
- Modify: `src/App.tsx`

- [ ] **Step 1: 更新路由配置**

```tsx
// src/router.tsx
import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Dashboard from './pages/dashboard';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, lazy: () => import('./pages/dashboard') },
      { path: 'dashboard', lazy: () => import('./pages/dashboard') },

      // 招聘管理
      {
        path: 'recruitment',
        children: [
          { index: true, lazy: () => import('./modules/recruitment/pages/PositionList') },
          { path: 'positions', lazy: () => import('./modules/recruitment/pages/PositionList') },
          { path: 'candidates', lazy: () => import('./modules/recruitment/pages/CandidateList') },
          { path: 'interviews', lazy: () => import('./modules/recruitment/pages/InterviewList') },
          { path: 'approvals', lazy: () => import('./modules/recruitment/pages/ApprovalList') },
        ],
      },

      // 薪资系统
      {
        path: 'salary',
        children: [
          { index: true, lazy: () => import('./modules/salary/pages/SalaryList') },
          { path: 'records', lazy: () => import('./modules/salary/pages/SalaryList') },
          { path: 'adjustments', lazy: () => import('./modules/salary/pages/SalaryAdjust') },
          { path: 'reports', lazy: () => import('./modules/salary/pages/SalaryReport') },
          { path: 'payrolls', lazy: () => import('./modules/salary/pages/PayrollList') },
        ],
      },

      // 绩效考核
      {
        path: 'performance',
        children: [
          { index: true, lazy: () => import('./modules/performance/pages/IndicatorList') },
          { path: 'indicators', lazy: () => import('./modules/performance/pages/IndicatorList') },
          { path: 'scores', lazy: () => import('./modules/performance/pages/ScoreList') },
          { path: 'trends', lazy: () => import('./modules/performance/pages/TrendChart') },
          { path: 'link', lazy: () => import('./modules/performance/pages/LinkView') },
        ],
      },
    ],
  },
]);

export default router;
```

- [ ] **Step 2: 更新 App.tsx 菜单配置**

```tsx
// src/App.tsx
import React, { Suspense } from 'react';
import { Layout, Menu, Spin } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  UserAddOutlined,
  MoneyCollectOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return { key, icon, children, label } as MenuItem;
}

const items: MenuItem[] = [
  getItem('组织概览', '/dashboard', <DashboardOutlined />),
  getItem('招聘管理', '/recruitment', <UserAddOutlined />, [
    getItem('职位列表', '/recruitment/positions'),
    getItem('候选人管理', '/recruitment/candidates'),
    getItem('面试安排', '/recruitment/interviews'),
    getItem('录用审批', '/recruitment/approvals'),
  ]),
  getItem('薪资系统', '/salary', <MoneyCollectOutlined />, [
    getItem('薪资记录', '/salary/records'),
    getItem('薪资调整', '/salary/adjustments'),
    getItem('报表统计', '/salary/reports'),
    getItem('发放记录', '/salary/payrolls'),
  ]),
  getItem('绩效考核', '/performance', <TrophyOutlined />, [
    getItem('考核指标', '/performance/indicators'),
    getItem('评分管理', '/performance/scores'),
    getItem('趋势分析', '/performance/trends'),
    getItem('联动视图', '/performance/link'),
  ]),
];

const App: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const openKeys = React.useMemo(() => {
    const path = location.pathname;
    if (path.startsWith('/recruitment')) return ['/recruitment'];
    if (path.startsWith('/salary')) return ['/salary'];
    if (path.startsWith('/performance')) return ['/performance'];
    return [];
  }, [location.pathname]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#001529' }}>
        <div style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginRight: 48 }}>
          公共组织模拟器
        </div>
      </Header>
      <Layout>
        <Sider width={220} style={{ background: '#fff' }}>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            defaultOpenKeys={openKeys}
            style={{ height: '100%', borderRight: 0 }}
            items={items}
            onClick={({ key }) => navigate(key)}
          />
        </Sider>
        <Layout style={{ padding: 24 }}>
          <Content style={{ background: '#fff', padding: 24, borderRadius: 8, minHeight: 280 }}>
            <Suspense fallback={<Spin style={{ display: 'flex', justifyContent: 'center', marginTop: 100 }} />}>
              <Outlet />
            </Suspense>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;
```

---

## Task 19: 验证构建

- [ ] **Step 1: 运行构建验证**

Run: `cd D:/Documents/pub && npm run build`
Expected: 构建成功，无 TypeScript 错误

- [ ] **Step 2: 启动开发服务器验证**

Run: `cd D:/Documents/pub && npm run dev`
Expected: 开发服务器启动，页面可访问

---

## 开发优先级总结

| 阶段 | 任务 | 产出 |
|------|------|------|
| 1 | Task 1-2 | 共享基础设施 |
| 2 | Task 3-7 | 招聘管理模块（4 页面） |
| 3 | Task 8-12 | 薪资系统模块（4 页面） |
| 4 | Task 13-17 | 绩效考核模块（4 页面） |
| 5 | Task 18-19 | 路由菜单更新 + 构建验证 |
