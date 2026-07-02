import React, { useEffect, useState } from 'react';
import { Button, Table, Modal, Descriptions, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { scoreService } from '../services/score';
import type { PerformanceScore } from '../types';

const gradeColor: Record<string, string> = {
  S: 'gold', A: 'green', B: 'blue', C: 'orange', D: 'red',
};

const ScoreList: React.FC = () => {
  const { data, loading, total, params, fetchData } = useTable<PerformanceScore>(scoreService.getList);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<PerformanceScore | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleView = (record: PerformanceScore) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const columns: ColumnsType<PerformanceScore> = [
    { title: '员工姓名', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '考核周期', dataIndex: 'period', key: 'period' },
    { title: '综合得分', dataIndex: 'totalScore', key: 'totalScore', align: 'center', render: (v: number) => <b style={{ color: '#1677ff', fontSize: 16 }}>{v}</b> },
    {
      title: '等级', dataIndex: 'grade', key: 'grade', align: 'center',
      render: (grade: string) => <Tag color={gradeColor[grade]}>{grade}</Tag>,
    },
    { title: '考核人', dataIndex: 'evaluatedBy', key: 'evaluatedBy' },
    { title: '考核日期', dataIndex: 'evaluatedAt', key: 'evaluatedAt' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>详情</Button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="评分管理" subtitle="查看员工绩效考核评分" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索员工或部门"
        filters={[{
          name: 'grade',
          label: '等级',
          options: [
            { label: 'S-优秀', value: 'S' },
            { label: 'A-良好', value: 'A' },
            { label: 'B-合格', value: 'B' },
            { label: 'C-待改进', value: 'C' },
            { label: 'D-不合格', value: 'D' },
          ],
        }]}
      />
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{
          total,
          current: params.page,
          pageSize: params.pageSize,
          showSizeChanger: true,
          showTotal: (t) => `共 ${t} 条`,
          onChange: (page, pageSize) => fetchData({ page, pageSize }),
        }}
      />
      <Modal title="评分详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)} width={700}>
        {selected && (
          <>
            <Descriptions column={2} bordered size="small" style={{ marginBottom: 16 }}>
              <Descriptions.Item label="员工">{selected.employeeName}</Descriptions.Item>
              <Descriptions.Item label="部门">{selected.department}</Descriptions.Item>
              <Descriptions.Item label="周期">{selected.period}</Descriptions.Item>
              <Descriptions.Item label="等级"><Tag color={gradeColor[selected.grade]}>{selected.grade}</Tag></Descriptions.Item>
              <Descriptions.Item label="考核人">{selected.evaluatedBy}</Descriptions.Item>
              <Descriptions.Item label="日期">{selected.evaluatedAt}</Descriptions.Item>
            </Descriptions>
            <Table
              rowKey="indicatorId"
              size="small"
              pagination={false}
              columns={[
                { title: '指标', dataIndex: 'indicatorName' },
                { title: '得分', dataIndex: 'score', align: 'center', render: (v: number) => <b>{v}</b> },
                { title: '满分', dataIndex: 'maxScore', align: 'center' },
                { title: '得分率', key: 'rate', align: 'center', render: (_, r) => `${((r.score / r.maxScore) * 100).toFixed(0)}%` },
              ]}
              dataSource={selected.scores}
              summary={() => (
                <Table.Summary fixed>
                  <Table.Summary.Row>
                    <Table.Summary.Cell index={0}><b>综合得分</b></Table.Summary.Cell>
                    <Table.Summary.Cell index={1} align="center">
                      <b style={{ color: '#1677ff', fontSize: 18 }}>{selected.totalScore}</b>
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={2} />
                    <Table.Summary.Cell index={3} />
                  </Table.Summary.Row>
                </Table.Summary>
              )}
            />
          </>
        )}
      </Modal>
    </div>
  );
};

export default ScoreList;
