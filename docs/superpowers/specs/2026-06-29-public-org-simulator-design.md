# 公共组织模拟器 - 设计文档

## 1. 项目概述

一个面向政府公共组织的人事管理模拟系统，作为开源模板项目。提供招聘管理、薪资系统、绩效考核三大核心模块，界面简洁现代，代码结构清晰，具有较高学习和参考价值。

## 2. 设计目标

- **开源模板**：代码规范、结构清晰、注释完善，方便他人学习参考
- **政府风格**：简洁现代 UI，浅蓝/白色调，专业可信
- **完整功能**：覆盖公共组织核心人事管理场景
- **易于扩展**：预留 API 接口层，可方便对接真实后端

## 3. 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建 | Vite |
| UI 库 | Ant Design 5 |
| 图表 | ECharts (echarts-for-react) |
| 路由 | React Router DOM v6 |
| 数据 | Mock 数据 + 预留 API 接口层 |

## 4. 项目结构

```
src/
├── modules/
│   ├── recruitment/        # 招聘管理
│   │   ├── pages/          # 4 个页面
│   │   ├── components/     # 模块内组件
│   │   ├── services/       # API 接口
│   │   ├── types/          # TypeScript 类型
│   │   └── mock/           # mock 数据
│   ├── salary/             # 薪资系统（同上结构）
│   └── performance/        # 绩效考核（同上结构）
├── shared/                 # 公共模块
│   ├── components/         # PageHeader, SearchBar, StatusTag
│   ├── hooks/              # useTable 等通用 hooks
│   ├── utils/              # request, format 等工具
│   └── types/              # 公共类型
├── pages/dashboard/        # 已有仪表盘
├── App.tsx                 # 主布局
├── router.tsx              # 路由配置
└── main.tsx                # 入口
```

## 5. 核心数据模型

### 5.1 招聘管理
- **Position**（职位）：id, name, department, headcount, status, description, requirements, createdAt
- **Candidate**（候选人）：id, name, gender, age, education, experience, positionId, status, phone, email
- **Interview**（面试）：id, candidateId, positionId, interviewer, round, scheduledAt, result, feedback
- **Approval**（审批）：id, candidateId, positionId, proposer, status, steps[], createdAt

### 5.2 薪资系统
- **SalaryRecord**（薪资记录）：id, employeeId, employeeName, department, baseSalary, allowance, bonus, deduction, total, month
- **SalaryAdjustment**（薪资调整）：id, employeeId, type, amount, reason, effectiveDate, approvedBy
- **PayrollRecord**（发放记录）：id, period, totalAmount, employeeCount, status, paidAt

### 5.3 绩效考核
- **PerformanceIndicator**（考核指标）：id, name, weight, maxScore, department, description
- **PerformanceScore**（评分）：id, employeeId, employeeName, period, scores[], totalScore, grade, evaluatedBy, evaluatedAt

## 6. 服务层规范

### 6.1 请求封装
- 统一 `request<T>()` 函数，返回 `ApiResponse<T>`
- 当前使用 mock 数据，通过注释说明如何替换为 fetch/axios
- 统一错误处理和 loading 状态

### 6.2 响应格式
```typescript
interface ApiResponse<T> {
  code: number;       // 0 = 成功
  message: string;
  data: T;
}
interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

### 6.3 服务函数模式
每个实体对应一组 CRUD 函数：
```typescript
export const xxxService = {
  getList: (params?) => request<PageResult<Xxx>>({ url: '/api/xxx', data: params }),
  getById: (id) => request<Xxx>({ url: `/api/xxx/${id}` }),
  create: (data) => request<Xxx>({ url: '/api/xxx', method: 'POST', data }),
  update: (id, data) => request<Xxx>({ url: `/api/xxx/${id}`, method: 'PUT', data }),
  remove: (id) => request<void>({ url: `/api/xxx/${id}`, method: 'DELETE' }),
};
```

## 7. 路由设计

- 每个模块一个路由分组，包含子路由
- 使用 React lazy 懒加载优化性能
- 每个模块首页作为 index 路由

## 8. UI 设计规范

### 8.1 配色
- 主色：#1677ff (Ant Design 蓝)
- 背景：#f5f5f5 / #ffffff
- 强调：#faad14 (琥珀黄)
- 状态色：成功绿、警告黄、错误红

### 8.2 布局
- 顶部导航栏（已有）
- 左侧子菜单（新增）
- 内容区：面包屑 + 操作按钮 + 搜索栏 + 数据表格 + 分页

### 8.3 组件模式
- 列表页：搜索筛选 + 操作按钮 + Table + Pagination
- 详情页：Descriptions + 操作按钮
- 表单页：Modal/ drawer 中的 Form
- 统计页：Statistic 卡片 + ECharts 图表

## 9. 开发优先级

1. shared 基础设施（components + hooks + utils）
2. recruitment 模块（按 职位→候选人→面试→审批 顺序）
3. salary 模块（按 记录→调整→发放→报表 顺序）
4. performance 模块（按 指标→评分→趋势→联动 顺序）
5. router 菜单更新

## 10. 待确认

无阻塞项，所有决策已确认。
