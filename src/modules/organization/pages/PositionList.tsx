import React from 'react';
import { Button, Table, Tag, Progress } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { positionService } from '../services/department';
import type { OrgPosition } from '../types';

const typeMap: Record<string, { color: string; text: string }> = {
  management: { color: 'blue', text: '管理岗' },
  professional: { color: 'green', text: '专技岗' },
  technical: { color: 'purple', text: '技术岗' },
  service: { color: 'orange', text: '工勤岗' },
};

const PositionList: React.FC = () => {
  const { data, loading, total, params } = useTable<OrgPosition>(
    (p) => positionService.list(p as any) as any
  );

  const columns = [
    { title: '岗位代码', dataIndex: 'code', width: 100 },
    { title: '岗位名称', dataIndex: 'name', width: 120 },
    { title: '所属部门', dataIndex: 'departmentName', width: 120 },
    {
      title: '岗位类型', dataIndex: 'type', width: 100,
      render: (v: string) => <Tag color={typeMap[v]?.color}>{typeMap[v]?.text}</Tag>,
    },
    { title: '岗位级别', dataIndex: 'level', width: 100 },
    {
      title: '编制/在岗', key: 'headcount', width: 120,
      render: (_: any, r: OrgPosition) => `${r.headcount}/${r.filledCount}`,
    },
    {
      title: '满编率', key: 'rate', width: 180,
      render: (_: any, r: OrgPosition) => (
        <Progress percent={Math.round((r.filledCount / r.headcount) * 100)}
          size="small" status={r.filledCount >= r.headcount ? 'success' : 'active'} />
      ),
    },
    { title: '岗位描述', dataIndex: 'description' },
    {
      title: '操作', key: 'actions', width: 80,
      render: () => <Button type="link" size="small">编辑</Button>,
    },
  ];

  return (
    <>
      <PageHeader title="岗位管理" subtitle="岗位编制与在岗情况" />
      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default PositionList;
