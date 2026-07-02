import React from 'react';
import { Card, Row, Col, Statistic, Table } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import ReactECharts from 'echarts-for-react';

const ReportCenter: React.FC = () => {
  // 部门人员分布
  const deptOption = {
    title: { text: '部门人员分布', left: 'center' },
    tooltip: { trigger: 'item' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 12, name: '办公室' },
        { value: 8, name: '人事处' },
        { value: 6, name: '财务处' },
        { value: 5, name: '政策法规处' },
        { value: 10, name: '信息中心' },
        { value: 4, name: '宣传处' },
      ],
    }],
  };

  // 学历分布
  const eduOption = {
    title: { text: '学历结构', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: ['研究生', '本科', '大专'] },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: [3, 4, 1],
      itemStyle: { color: '#1677ff' },
    }],
  };

  // 薪资统计
  const salaryData = [
    { dept: '办公室', avg: 14500, total: 174000 },
    { dept: '人事处', avg: 12800, total: 102400 },
    { dept: '财务处', avg: 11200, total: 67200 },
    { dept: '政策法规处', avg: 13500, total: 67500 },
    { dept: '信息中心', avg: 15200, total: 152000 },
    { dept: '宣传处', avg: 10800, total: 43200 },
  ];

  const salaryColumns = [
    { title: '部门', dataIndex: 'dept' },
    { title: '平均薪资', dataIndex: 'avg', render: (v: number) => `¥${v.toLocaleString()}` },
    { title: '月度总额', dataIndex: 'total', render: (v: number) => `¥${v.toLocaleString()}` },
  ];

  return (
    <>
      <PageHeader title="报表中心" subtitle="综合统计报表" />

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card><Statistic title="在编人数" value={45} suffix="人" /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="本月入职" value={2} suffix="人" valueStyle={{ color: '#3f8600' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="本月离职" value={1} suffix="人" valueStyle={{ color: '#cf1322' }} /></Card>
        </Col>
        <Col span={6}>
          <Card><Statistic title="月度人力成本" value={606300} prefix="¥" /></Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Card><ReactECharts option={deptOption} style={{ height: 300 }} /></Card>
        </Col>
        <Col span={12}>
          <Card><ReactECharts option={eduOption} style={{ height: 300 }} /></Card>
        </Col>
      </Row>

      <Card title="各部门薪资统计">
        <Table rowKey="dept" columns={salaryColumns} dataSource={salaryData} pagination={false} />
      </Card>
    </>
  );
};

export default ReportCenter;
