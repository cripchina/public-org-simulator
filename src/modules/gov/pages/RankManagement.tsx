import React from 'react';
import { Card, Table, Tag, Row, Col, Statistic } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { mockRanks } from '../mock';

const categoryMap: Record<string, { color: string; text: string }> = {
  inspector: { color: 'blue', text: '巡视员' },
  investigator: { color: 'green', text: '调研员' },
  director: { color: 'purple', text: '主任科员' },
  clerk: { color: 'default', text: '科员' },
};

const RankManagement: React.FC = () => {
  const columns = [
    { title: '职级名称', dataIndex: 'name', width: 120 },
    {
      title: '类别', dataIndex: 'category', width: 100,
      render: (v: string) => <Tag color={categoryMap[v]?.color}>{categoryMap[v]?.text}</Tag>,
    },
    { title: '对应级别', dataIndex: 'level', width: 100 },
    { title: '工资档次', dataIndex: 'salaryGrade', width: 100 },
    { title: '晋升年限', dataIndex: 'promotionYears', width: 100, render: (v: number) => `${v}年` },
    { title: '说明', dataIndex: 'description', render: (v: string) => v || '-' },
  ];

  const inspectorCount = mockRanks.filter(r => r.category === 'inspector').length;
  const investigatorCount = mockRanks.filter(r => r.category === 'investigator').length;
  const directorCount = mockRanks.filter(r => r.category === 'director').length;
  const clerkCount = mockRanks.filter(r => r.category === 'clerk').length;

  return (
    <>
      <PageHeader title="职级管理" subtitle="公务员职级并行制度 - 职级体系" />

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card><Statistic title="巡视员职级数" value={inspectorCount} suffix="个" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="调研员职级数" value={investigatorCount} suffix="个" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="主任科员职级数" value={directorCount} suffix="个" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="科员职级数" value={clerkCount} suffix="个" /></Card>
        </Col>
      </Row>

      <Table rowKey="id" columns={columns} dataSource={mockRanks} pagination={false}
        title={() => '公务员职级序列'} />
    </>
  );
};

export default RankManagement;
