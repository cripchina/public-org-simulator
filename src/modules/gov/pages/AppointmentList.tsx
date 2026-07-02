import React from 'react';
import { Button, Table, Tag, Steps } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { mockAppointments } from '../mock';

const actionMap: Record<string, { color: string; text: string }> = {
  appoint: { color: 'blue', text: '任职' },
  remove: { color: 'red', text: '免职' },
  transfer: { color: 'purple', text: '调任' },
  promote: { color: 'green', text: '晋升' },
};

const statusMap: Record<string, { color: string; text: string }> = {
  draft: { color: 'default', text: '草稿' },
  reviewing: { color: 'orange', text: '审核中' },
  approved: { color: 'blue', text: '已批准' },
  published: { color: 'green', text: '已发文' },
};

const AppointmentList: React.FC = () => {
  const columns = [
    { title: '姓名', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    {
      title: '任免类型', dataIndex: 'action', width: 80,
      render: (v: string) => <Tag color={actionMap[v]?.color}>{actionMap[v]?.text}</Tag>,
    },
    { title: '原职务', dataIndex: 'fromPosition', width: 120, render: (v: string) => v || '-' },
    { title: '新职务', dataIndex: 'toPosition', width: 120, render: (v: string) => v || '-' },
    { title: '原职级', dataIndex: 'fromRank', width: 120, render: (v: string) => v || '-' },
    { title: '新职级', dataIndex: 'toRank', width: 120, render: (v: string) => v || '-' },
    { title: '决策日期', dataIndex: 'decisionDate', width: 120 },
    { title: '文号', dataIndex: 'documentNo', width: 140 },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '操作', key: 'actions', width: 120,
      render: () => (
        <>
          <Button type="link" size="small">详情</Button>
          <Button type="link" size="small">流程</Button>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="干部任免" subtitle="干部选拔任用全流程管理" extra={
        <Button type="primary" icon={<PlusOutlined />}>新建任免</Button>
      } />

      <Table rowKey="id" columns={columns} dataSource={mockAppointments}
        pagination={{ pageSize: 10, showSizeChanger: true }} expandable={{
          expandedRowRender: (record: any) => (
            <Steps size="small" current={
              record.status === 'draft' ? 0 :
              record.status === 'reviewing' ? 1 :
              record.status === 'approved' ? 2 : 3
            } items={[
              { title: '动议' },
              { title: '考察' },
              { title: '讨论决定' },
              { title: '公示任职' },
            ]} />
          ),
        }} />
    </>
  );
};

export default AppointmentList;
