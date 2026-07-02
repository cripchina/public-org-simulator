import React from 'react';
import { Button, Table, Tag, message } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { overtimeService } from '../services';
import type { OvertimeRequest } from '../types';

const statusMap: Record<string, { color: string; text: string }> = {
  pending: { color: 'orange', text: '审批中' },
  approved: { color: 'green', text: '已批准' },
  rejected: { color: 'red', text: '已驳回' },
};

const OvertimeList: React.FC = () => {
  const { data, loading, total, params, refresh } = useTable<OvertimeRequest>(
    (p) => overtimeService.list(p as any) as any
  );

  const handleApprove = async (id: string) => {
    await overtimeService.approve(id);
    message.success('已批准');
    refresh();
  };

  const columns = [
    { title: '申请人', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '加班日期', dataIndex: 'overtimeDate', width: 120 },
    { title: '加班时长', dataIndex: 'hours', width: 100, render: (v: number) => `${v}小时` },
    { title: '加班事由', dataIndex: 'reason' },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '操作', key: 'actions', width: 100,
      render: (_: any, record: OvertimeRequest) => record.status === 'pending' ? (
        <Button type="link" size="small" onClick={() => handleApprove(record.id)}>批准</Button>
      ) : null,
    },
  ];

  return (
    <>
      <PageHeader title="加班管理" subtitle="加班申请审批" />
      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default OvertimeList;
