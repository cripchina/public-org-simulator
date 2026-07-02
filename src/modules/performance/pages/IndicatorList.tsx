import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { indicatorService } from '../services/indicator';
import type { PerformanceIndicator } from '../types';

const IndicatorList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<PerformanceIndicator>(indicatorService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<PerformanceIndicator | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleDelete = (record: PerformanceIndicator) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除指标「${record.name}」吗？`,
      onOk: async () => {
        await indicatorService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleEdit = (record: PerformanceIndicator) => {
    setEditing(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    if (editing) {
      await indicatorService.update(editing.id, values);
      message.success('更新成功');
    } else {
      await indicatorService.create(values);
      message.success('创建成功');
    }
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<PerformanceIndicator> = [
    { title: '指标名称', dataIndex: 'name', key: 'name' },
    { title: '适用部门', dataIndex: 'department', key: 'department' },
    { title: '权重', dataIndex: 'weight', key: 'weight', align: 'center', render: (v: number) => `${v}%` },
    { title: '满分', dataIndex: 'maxScore', key: 'maxScore', align: 'center' },
    { title: '说明', dataIndex: 'description', key: 'description' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>编辑</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="考核指标"
        subtitle="定义绩效考核评分标准"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新增指标</Button>}
      />
      <SearchBar onSearch={fetchData} placeholder="搜索指标名称" />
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
      <Modal title={editing ? '编辑指标' : '新增指标'} open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="指标名称" rules={[{ required: true }]}>
            <Input placeholder="请输入指标名称" />
          </Form.Item>
          <Form.Item name="department" label="适用部门" rules={[{ required: true }]}>
            <Input placeholder="请输入适用部门" />
          </Form.Item>
          <Form.Item name="weight" label="权重（%）" rules={[{ required: true }]}>
            <InputNumber min={1} max={100} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="maxScore" label="满分" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="指标说明">
            <Input.TextArea rows={3} placeholder="请输入指标说明" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default IndicatorList;
