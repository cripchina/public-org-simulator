import React from 'react';
import { Button, Table, Tag } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { transferService } from '../services/employee';
import type { TransferRecord } from '../types';

const statusMap: Record<string, { color: string; text: string }> = {
  approved: { color: 'green', text: '已批准' },
  pending: { color: 'orange', text: '审批中' },
  rejected: { color: 'red', text: '已驳回' },
};

const TransferList: React.FC = () => {
  const { data, loading, total, params } = useTable<TransferRecord>(
    (p) => transferService.list(p as any) as any
  );

  const columns = [
    { title: '姓名', dataIndex: 'employeeName', width: 100 },
    { title: '原部门', dataIndex: 'fromDepartment', width: 120 },
    { title: '新部门', dataIndex: 'toDepartment', width: 120 },
    { title: '原职务', dataIndex: 'fromPosition', width: 120 },
    { title: '新职务', dataIndex: 'toPosition', width: 120 },
    { title: '调动日期', dataIndex: 'transferDate', width: 120 },
    { title: '调动原因', dataIndex: 'reason' },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '操作', key: 'actions', width: 120,
      render: (_: any, record: TransferRecord) => record.status === 'pending' ? (
        <>
          <Button type="link" size="small">批准</Button>
          <Button type="link" size="small" danger>驳回</Button>
        </>
      ) : null,
    },
  ];

  return (
    <>
      <PageHeader title="人员调动" subtitle="员工部门/职务调动记录" />
      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default TransferList;
