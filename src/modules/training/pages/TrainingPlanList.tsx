import React, { useState } from 'react';
import { Button, Table, Modal, Form, Input, InputNumber, Select, Tag, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { trainingPlanService } from '../services';
import type { TrainingPlan } from '../types';
import { TrainingType } from '../types';

const typeMap: Record<TrainingType, { color: string; text: string }> = {
  [TrainingType.INDUCTION]: { color: 'blue', text: '入职培训' },
  [TrainingType.ON_JOB]: { color: 'green', text: '在职培训' },
  [TrainingType.PROFESSIONAL]: { color: 'purple', text: '专业培训' },
  [TrainingType.LEADERSHIP]: { color: 'gold', text: '领导力培训' },
  [TrainingType.POLICY]: { color: 'red', text: '政策学习' },
};

const statusMap: Record<string, { color: string; text: string }> = {
  planning: { color: 'blue', text: '计划中' },
  ongoing: { color: 'green', text: '进行中' },
  completed: { color: 'default', text: '已完成' },
  cancelled: { color: 'red', text: '已取消' },
};

const TrainingPlanList: React.FC = () => {
  const { data, loading, total, params, refresh } = useTable<TrainingPlan>(
    (p) => trainingPlanService.list(p as any) as any
  );
  const [editVisible, setEditVisible] = useState(false);
  const [current, setCurrent] = useState<TrainingPlan | null>(null);
  const [form] = Form.useForm();

  const columns = [
    { title: '培训名称', dataIndex: 'name' },
    {
      title: '培训类型', dataIndex: 'type', width: 110,
      render: (v: TrainingType) => <Tag color={typeMap[v]?.color}>{typeMap[v]?.text}</Tag>,
    },
    { title: '主办单位', dataIndex: 'organizer', width: 100 },
    { title: '开始日期', dataIndex: 'startDate', width: 120 },
    { title: '结束日期', dataIndex: 'endDate', width: 120 },
    { title: '培训地点', dataIndex: 'location', width: 120 },
    { title: '报名/容量', key: 'capacity', width: 100, render: (_: any, r: TrainingPlan) => `${r.enrolledCount}/${r.capacity}` },
    { title: '预算(元)', dataIndex: 'budget', width: 100, render: (v: number) => v?.toLocaleString() },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '操作', key: 'actions', width: 100,
      render: (_: any, record: TrainingPlan) => (
        <Button type="link" size="small"
          onClick={() => { setCurrent(record); form.setFieldsValue(record); setEditVisible(true); }}>编辑</Button>
      ),
    },
  ];

  const handleSave = async () => {
    const values = await form.validateFields();
    await trainingPlanService.save({ ...current, ...values });
    message.success('保存成功');
    setEditVisible(false);
    refresh();
  };

  return (
    <>
      <PageHeader title="培训管理" subtitle="培训计划与记录" extra={
        <Button type="primary" icon={<PlusOutlined />}
          onClick={() => { setCurrent(null); form.resetFields(); setEditVisible(true); }}>新建计划</Button>
      } />

      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />

      <Modal open={editVisible} title={current ? '编辑计划' : '新建计划'}
        onOk={handleSave} onCancel={() => setEditVisible(false)} width={600}>
        <Form form={form} layout="vertical">
          <Form.Item label="培训名称" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="培训类型" name="type" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="induction">入职培训</Select.Option>
              <Select.Option value="on_job">在职培训</Select.Option>
              <Select.Option value="professional">专业培训</Select.Option>
              <Select.Option value="leadership">领导力培训</Select.Option>
              <Select.Option value="policy">政策学习</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="主办单位" name="organizer" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="培训地点" name="location">
            <Input />
          </Form.Item>
          <Form.Item label="容量" name="capacity">
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="预算(元)" name="budget">
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default TrainingPlanList;
