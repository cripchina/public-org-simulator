import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import ReactECharts from 'echarts-for-react';
import { PageHeader } from '../../../shared/components/PageHeader';
import { trendService } from '../services/trend';
import type { PerformanceTrend } from '../types';

const TrendChart: React.FC = () => {
  const [trends, setTrends] = useState<PerformanceTrend[]>([]);
  useEffect(() => {
    trendService.getTrends().then(res => {
      if (res.code === 0) setTrends(res.data);
    });
  }, []);

  const latestTrend = trends[trends.length - 1];

  const lineOption = {
    title: { text: '平均分趋势', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: trends.map(t => t.period) },
    yAxis: { type: 'value', name: '分', min: 60, max: 100 },
    series: [{
      type: 'line',
      data: trends.map(t => t.avgScore),
      smooth: true,
      itemStyle: { color: '#1677ff' },
      areaStyle: { color: 'rgba(22,119,255,0.1)' },
      label: { show: true, formatter: '{c}分' },
    }],
  };

  const stackedBarOption = {
    title: { text: '等级分布趋势', left: 'center' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { bottom: 0 },
    xAxis: { type: 'category', data: trends.map(t => t.period) },
    yAxis: { type: 'value', name: '人数' },
    series: [
      { name: 'S', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.S), itemStyle: { color: '#faad14' } },
      { name: 'A', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.A), itemStyle: { color: '#52c41a' } },
      { name: 'B', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.B), itemStyle: { color: '#1677ff' } },
      { name: 'C', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.C), itemStyle: { color: '#fa8c16' } },
      { name: 'D', type: 'bar', stack: 'total', data: trends.map(t => t.gradeDistribution.D), itemStyle: { color: '#f5222d' } },
    ],
  };

  return (
    <div>
      <PageHeader title="趋势分析" subtitle="绩效数据变化趋势" />
      {latestTrend && (
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={8}>
            <Card><Statistic title="最新周期" value={latestTrend.period} /></Card>
          </Col>
          <Col span={8}>
            <Card><Statistic title="最新平均分" value={latestTrend.avgScore} precision={1} suffix="分" /></Card>
          </Col>
          <Col span={8}>
            <Card><Statistic title="优秀率（S+A）" value={((latestTrend.gradeDistribution.S + latestTrend.gradeDistribution.A) / trends.reduce((s, t) => s + t.gradeDistribution.S + t.gradeDistribution.A + t.gradeDistribution.B + t.gradeDistribution.C + t.gradeDistribution.D, 0) * 100 * trends.length).toFixed(1)} suffix="%" /></Card>
          </Col>
        </Row>
      )}
      <Row gutter={16}>
        <Col span={12}>
          <Card><ReactECharts option={lineOption} style={{ height: 350 }} /></Card>
        </Col>
        <Col span={12}>
          <Card><ReactECharts option={stackedBarOption} style={{ height: 350 }} /></Card>
        </Col>
      </Row>
    </div>
  );
};

export default TrendChart;
