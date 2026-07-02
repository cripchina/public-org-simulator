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
