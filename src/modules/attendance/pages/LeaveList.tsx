import React from 'react';
import { Button, Table, Tag, message } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { leaveService } from '../services';
import type { LeaveRequest } from '../types';
import { LeaveType } from '../types';

const leaveTypeMap: Record<LeaveType, { color: string; text: string }> = {
  [LeaveType.ANNUAL]: { color: 'blue', text: '年假' },
  [LeaveType.SICK]: { color: 'red', text: '病假' },
  [LeaveType.PERSONAL]: { color: 'orange', text: '事假' },
  [LeaveType.MATERNITY]: { color: 'pink', text: '产假' },
  [LeaveType.MARRIAGE]: { color: 'magenta', text: '婚假' },
  [LeaveType.FUNERAL]: { color: 'default', text: '丧假' },
  [LeaveType.COMPENSATORY]: { color: 'green', text: '调休' },
};

const statusMap: Record<string, { color: string; text: string }> = {
  pending: { color: 'orange', text: '审批中' },
  approved: { color: 'green', text: '已批准' },
  rejected: { color: 'red', text: '已驳回' },
};

const LeaveList: React.FC = () => {
  const { data, loading, total, params, refresh } = useTable<LeaveRequest>(
    (p) => leaveService.list(p as any) as any
  );

  const handleApprove = async (id: string) => {
    await leaveService.approve(id, '当前用户');
    message.success('已批准');
    refresh();
  };

  const handleReject = async (id: string) => {
    await leaveService.reject(id);
    message.success('已驳回');
    refresh();
  };

  const columns = [
    { title: '申请人', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    {
      title: '请假类型', dataIndex: 'leaveType', width: 100,
      render: (v: LeaveType) => <Tag color={leaveTypeMap[v]?.color}>{leaveTypeMap[v]?.text}</Tag>,
    },
    { title: '开始日期', dataIndex: 'startDate', width: 120 },
    { title: '结束日期', dataIndex: 'endDate', width: 120 },
    { title: '天数', dataIndex: 'days', width: 70, render: (v: number) => `${v}天` },
    { title: '事由', dataIndex: 'reason' },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '操作', key: 'actions', width: 150,
      render: (_: any, record: LeaveRequest) => record.status === 'pending' ? (
        <>
          <Button type="link" size="small" onClick={() => handleApprove(record.id)}>批准</Button>
          <Button type="link" size="small" danger onClick={() => handleReject(record.id)}>驳回</Button>
        </>
      ) : <span style={{ color: '#999' }}>{record.approver} {record.approveTime?.slice(0, 10)}</span>,
    },
  ];

  return (
    <>
      <PageHeader title="请假管理" subtitle="请假申请审批" />
      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default LeaveList;
