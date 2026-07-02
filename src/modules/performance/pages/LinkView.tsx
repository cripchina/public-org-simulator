import React, { useEffect, useState } from 'react';
import { Card, Row, Table, Tag } from 'antd';
import ReactECharts from 'echarts-for-react';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '../../../shared/components/PageHeader';
import { scoreService } from '../services/score';
import { salaryService } from '../../salary/services/salary';
import type { PerformanceScore } from '../types';
import type { SalaryRecord } from '../../salary/types';
import { formatMoney } from '../../../shared/utils/format';

const LinkView: React.FC = () => {
  const [scores, setScores] = useState<PerformanceScore[]>([]);
  const [salaries, setSalaries] = useState<SalaryRecord[]>([]);

  useEffect(() => {
    scoreService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setScores(res.data.list);
    });
    salaryService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setSalaries(res.data.list);
    });
  }, []);

  // 关联数据：按员工姓名匹配
  const linkedData = scores.map(score => {
    const salary = salaries.find(s => s.employeeName === score.employeeName);
    return {
      ...score,
      salary: salary?.total || 0,
      month: salary?.month || '-',
    };
  });

  const scatterOption = {
    title: { text: '绩效得分 vs 薪资水平', left: 'center' },
    tooltip: {
      formatter: (params: any) => {
        const d = linkedData[params.dataIndex];
        return `${d.employeeName}<br/>绩效: ${d.totalScore}分<br/>薪资: ${formatMoney(d.salary)}`;
      },
    },
    xAxis: { type: 'value', name: '绩效得分', min: 50, max: 100 },
    yAxis: { type: 'value', name: '薪资（元）' },
    series: [{
      type: 'scatter',
      symbolSize: 20,
      data: linkedData.map(d => [d.totalScore, d.salary]),
      itemStyle: { color: '#1677ff' },
      label: {
        show: true,
        formatter: (params: any) => linkedData[params.dataIndex]?.employeeName || '',
        position: 'top',
        fontSize: 11,
      },
    }],
  };

  const columns: ColumnsType<typeof linkedData[0]> = [
    { title: '员工', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '绩效得分', dataIndex: 'totalScore', key: 'totalScore', align: 'center', render: (v: number) => <b style={{ color: '#1677ff' }}>{v}</b> },
    {
      title: '绩效等级', dataIndex: 'grade', key: 'grade', align: 'center',
      render: (g: string) => {
        const color: Record<string, string> = { S: 'gold', A: 'green', B: 'blue', C: 'orange', D: 'red' };
        return <Tag color={color[g]}>{g}</Tag>;
      },
    },
    { title: '对应薪资', dataIndex: 'salary', key: 'salary', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '月份', dataIndex: 'month', key: 'month' },
  ];

  return (
    <div>
      <PageHeader title="绩效薪资联动" subtitle="绩效评分与薪资水平关联分析" />
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Card style={{ width: '100%' }}><ReactECharts option={scatterOption} style={{ height: 350 }} /></Card>
      </Row>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={linkedData}
        pagination={false}
      />
    </div>
  );
};

export default LinkView;
