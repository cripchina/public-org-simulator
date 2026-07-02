import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { positionService } from '../services/position';
import type { Position } from '../types';

const PositionList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Position>(positionService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [editing, setEditing] = useState<Position | null>(null);

  useEffect(() => { fetchData(); }, []);

  const handleDelete = (record: Position) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除职位「${record.name}」吗？`,
      onOk: async () => {
        await positionService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleEdit = (record: Position) => {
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
      await positionService.update(editing.id, values);
      message.success('更新成功');
    } else {
      await positionService.create(values);
      message.success('创建成功');
    }
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<Position> = [
    { title: '职位名称', dataIndex: 'name', key: 'name' },
    { title: '所属部门', dataIndex: 'department', key: 'department' },
    { title: '招聘人数', dataIndex: 'headcount', key: 'headcount', align: 'center' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '发布日期', dataIndex: 'createdAt', key: 'createdAt' },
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
        title="职位管理"
        subtitle="管理招聘职位信息"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>新增职位</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索职位名称或部门"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '招聘中', value: 'open' },
            { label: '已暂停', value: 'paused' },
            { label: '已关闭', value: 'closed' },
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
      <Modal
        title={editing ? '编辑职位' : '新增职位'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="职位名称" rules={[{ required: true }]}>
            <Input placeholder="请输入职位名称" />
          </Form.Item>
          <Form.Item name="department" label="所属部门" rules={[{ required: true }]}>
            <Input placeholder="请输入所属部门" />
          </Form.Item>
          <Form.Item name="headcount" label="招聘人数" rules={[{ required: true }]}>
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="description" label="职位描述">
            <Input.TextArea rows={3} placeholder="请输入职位描述" />
          </Form.Item>
          <Form.Item name="requirements" label="任职要求">
            <Input.TextArea rows={3} placeholder="请输入任职要求" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PositionList;
