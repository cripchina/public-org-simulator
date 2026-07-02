import React from 'react';
import { Card, Row, Col, Statistic, Table, Tag, Progress } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { mockStaffing } from '../mock';

const statusMap: Record<string, { color: string; text: string }> = {
  normal: { color: 'green', text: '正常' },
  over: { color: 'orange', text: '预警' },
  critical: { color: 'red', text: '超编' },
};

const StaffingManagement: React.FC = () => {
  const totalQuota = mockStaffing.reduce((s, d) => s + d.totalQuota, 0);
  const totalFilled = mockStaffing.reduce((s, d) => s + d.filledTotal, 0);
  const totalLeadership = mockStaffing.reduce((s, d) => s + d.leadershipQuota, 0);
  const filledLeadership = mockStaffing.reduce((s, d) => s + d.filledLeadership, 0);

  const columns = [
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '部门代码', dataIndex: 'departmentCode', width: 100 },
    { title: '总编制', dataIndex: 'totalQuota', width: 80 },
    { title: '已使用', dataIndex: 'filledTotal', width: 80 },
    {
      title: '使用率', key: 'usage', width: 150,
      render: (_: any, r: any) => (
        <Progress percent={Math.round((r.filledTotal / r.totalQuota) * 100)}
          size="small" status={r.filledTotal >= r.totalQuota ? 'exception' : 'active'} />
      ),
    },
    { title: '领导职数', dataIndex: 'leadershipQuota', width: 90 },
    { title: '领导已用', dataIndex: 'filledLeadership', width: 90 },
    { title: '管理岗编制', dataIndex: 'managementQuota', width: 100 },
    { title: '管理岗已用', dataIndex: 'filledManagement', width: 100 },
    { title: '专技岗编制', dataIndex: 'technicalQuota', width: 100 },
    { title: '专技岗已用', dataIndex: 'filledTechnical', width: 100 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
  ];

  return (
    <>
      <PageHeader title="编制管理" subtitle="机构编制台账与使用情况监控" />

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card><Statistic title="总编制数" value={totalQuota} suffix="名" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="实有在编" value={totalFilled} suffix="人"
            valueStyle={{ color: totalFilled >= totalQuota ? '#cf1322' : '#3f8600' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="领导职数" value={`${filledLeadership}/${totalLeadership}`} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="空余编制" value={totalQuota - totalFilled} suffix="名"
            valueStyle={{ color: '#1677ff' }} /></Card>
        </Col>
      </Row>

      <Table rowKey="id" columns={columns} dataSource={mockStaffing} pagination={false}
        scroll={{ x: 1200 }} />
    </>
  );
};

export default StaffingManagement;
