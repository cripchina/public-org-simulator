import React, { useState } from 'react';
import { Button, Table, Modal, Form, Input, InputNumber, Tag, message, Tree } from 'antd';
import { PlusOutlined, EditOutlined, ApartmentOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { departmentService } from '../services/department';
import type { Department } from '../types';
import { mockDepartments } from '../mock';

const DepartmentList: React.FC = () => {
  const { data, loading, total, params, refresh } = useTable<Department>(
    (p) => departmentService.list(p as any) as any
  );
  const [editVisible, setEditVisible] = useState(false);
  const [current, setCurrent] = useState<Department | null>(null);
  const [form] = Form.useForm();
  const [viewMode, setViewMode] = useState<'table' | 'tree'>('table');

  const columns = [
    { title: '部门代码', dataIndex: 'code', width: 100 },
    { title: '部门名称', dataIndex: 'name', width: 150 },
    { title: '负责人', dataIndex: 'leaderName', width: 100 },
    { title: '编制人数', dataIndex: 'staffCount', width: 100 },
    { title: '成立日期', dataIndex: 'establishedDate', width: 120 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string) => <Tag color={v === 'active' ? 'green' : 'red'}>{v === 'active' ? '正常' : '停用'}</Tag>,
    },
    { title: '描述', dataIndex: 'description' },
    {
      title: '操作', key: 'actions', width: 120,
      render: (_: any, record: Department) => (
        <Button type="link" size="small" icon={<EditOutlined />}
          onClick={() => { setCurrent(record); form.setFieldsValue(record); setEditVisible(true); }}>编辑</Button>
      ),
    },
  ];

  const handleSave = async () => {
    const values = await form.validateFields();
    await departmentService.save({ ...current, ...values });
    message.success('保存成功');
    setEditVisible(false);
    refresh();
  };

  // 构建树形数据
  const buildTreeData = (): any[] => {
    const roots = mockDepartments.filter(d => !d.parentId);
    const buildChildren = (parentId: string): any[] =>
      mockDepartments.filter(d => d.parentId === parentId).map(d => ({
        title: `${d.name} (${d.staffCount}人)`,
        key: d.id,
        children: buildChildren(d.id),
      }));
    return roots.map(d => ({
      title: `${d.name} (${d.staffCount}人)`,
      key: d.id,
      children: buildChildren(d.id),
    }));
  };

  return (
    <>
      <PageHeader title="组织架构" subtitle="部门与岗位管理" extra={
        <>
          <Button icon={<ApartmentOutlined />}
            type={viewMode === 'tree' ? 'primary' : 'default'}
            onClick={() => setViewMode(viewMode === 'table' ? 'tree' : 'table')}>
            {viewMode === 'table' ? '树形视图' : '表格视图'}
          </Button>
          <Button type="primary" icon={<PlusOutlined />}
            onClick={() => { setCurrent(null); form.resetFields(); setEditVisible(true); }}>新增部门</Button>
        </>
      } />

      {viewMode === 'table' ? (
        <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
          pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
      ) : (
        <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
          <Tree treeData={buildTreeData()} defaultExpandAll showLine />
        </div>
      )}

      <Modal open={editVisible} title={current ? '编辑部门' : '新增部门'}
        onOk={handleSave} onCancel={() => setEditVisible(false)} width={500}>
        <Form form={form} layout="vertical">
          <Form.Item label="部门名称" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="部门代码" name="code" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="负责人" name="leaderName">
            <Input />
          </Form.Item>
          <Form.Item label="编制人数" name="staffCount" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item label="描述" name="description">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default DepartmentList;
