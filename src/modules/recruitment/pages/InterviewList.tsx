import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, DatePicker, Select, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { interviewService } from '../services/interview';
import { candidateService } from '../services/candidate';
import type { Interview, Candidate } from '../types';
import { formatDateTime } from '../../../shared/utils/format';

const InterviewList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Interview>(interviewService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);
  useEffect(() => {
    candidateService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setCandidates(res.data.list.filter(c => c.status === 'interviewing'));
    });
  }, []);

  const resultMap: Record<string, { color: string; text: string }> = {
    pass: { color: 'green', text: '通过' },
    fail: { color: 'red', text: '未通过' },
    pending: { color: 'orange', text: '待定' },
  };

  const handleCreate = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await interviewService.create({
      ...values,
      scheduledAt: values.scheduledAt.toISOString(),
      result: 'pending',
    });
    message.success('面试安排成功');
    setModalOpen(false);
    refresh();
  };

  const handleResult = async (record: Interview, result: 'pass' | 'fail') => {
    await interviewService.update(record.id, { result });
    message.success('结果已更新');
    refresh();
  };

  const columns: ColumnsType<Interview> = [
    { title: '候选人', dataIndex: 'candidateName', key: 'candidateName' },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    { title: '面试官', dataIndex: 'interviewer', key: 'interviewer' },
    { title: '面试轮次', dataIndex: 'round', key: 'round', align: 'center', render: (v: number) => `第${v}轮` },
    { title: '面试时间', dataIndex: 'scheduledAt', key: 'scheduledAt', render: (v: string) => formatDateTime(v) },
    {
      title: '结果', dataIndex: 'result', key: 'result', align: 'center',
      render: (result: string) => {
        const info = resultMap[result] || { color: 'default', text: result };
        return <Tag color={info.color}>{info.text}</Tag>;
      },
    },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => record.result === 'pending' ? (
        <Space>
          <Button type="link" size="small" onClick={() => handleResult(record, 'pass')}>通过</Button>
          <Button type="link" size="small" danger onClick={() => handleResult(record, 'fail')}>不通过</Button>
        </Space>
      ) : <span style={{ color: '#999' }}>-</span>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="面试安排"
        subtitle="管理面试日程与结果"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>安排面试</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索候选人姓名"
        filters={[{
          name: 'result',
          label: '结果',
          options: [
            { label: '待定', value: 'pending' },
            { label: '通过', value: 'pass' },
            { label: '未通过', value: 'fail' },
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
      <Modal title="安排面试" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="candidateId" label="候选人" rules={[{ required: true }]}>
            <Select
              placeholder="请选择候选人"
              options={candidates.map(c => ({ label: `${c.name} (${c.positionName})`, value: c.id }))}
            />
          </Form.Item>
          <Form.Item name="interviewer" label="面试官" rules={[{ required: true }]}>
            <Input placeholder="请输入面试官姓名" />
          </Form.Item>
          <Form.Item name="round" label="面试轮次" rules={[{ required: true }]}>
            <Select options={[
              { label: '第一轮', value: 1 },
              { label: '第二轮', value: 2 },
              { label: '第三轮', value: 3 },
            ]} />
          </Form.Item>
          <Form.Item name="scheduledAt" label="面试时间" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default InterviewList;
