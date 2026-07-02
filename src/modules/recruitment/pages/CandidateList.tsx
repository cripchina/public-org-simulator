import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Form, Input, Select, InputNumber, message, Descriptions } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, EyeOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { candidateService } from '../services/candidate';
import { positionService } from '../services/position';
import type { Candidate, Position } from '../types';

const CandidateList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Candidate>(candidateService.getList);
  const [modalOpen, setModalOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selected, setSelected] = useState<Candidate | null>(null);
  const [positions, setPositions] = useState<Position[]>([]);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);
  useEffect(() => {
    positionService.getList({ page: 1, pageSize: 100 }).then(res => {
      if (res.code === 0) setPositions(res.data.list);
    });
  }, []);

  const handleDelete = (record: Candidate) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除候选人「${record.name}」吗？`,
      onOk: async () => {
        await candidateService.remove(record.id);
        message.success('删除成功');
        refresh();
      },
    });
  };

  const handleView = (record: Candidate) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const handleCreate = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await candidateService.create(values);
    message.success('添加成功');
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<Candidate> = [
    { title: '姓名', dataIndex: 'name', key: 'name' },
    { title: '性别', dataIndex: 'gender', key: 'gender', align: 'center' },
    { title: '年龄', dataIndex: 'age', key: 'age', align: 'center' },
    { title: '学历', dataIndex: 'education', key: 'education' },
    { title: '工作年限', dataIndex: 'experience', key: 'experience', align: 'center', render: (v: number) => `${v}年` },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '联系电话', dataIndex: 'phone', key: 'phone' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<EyeOutlined />} onClick={() => handleView(record)}>详情</Button>
          <Button type="link" size="small" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="候选人管理"
        subtitle="管理应聘人员信息"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>添加候选人</Button>}
      />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索姓名或电话"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '待处理', value: 'pending' },
            { label: '面试中', value: 'interviewing' },
            { label: '已通过', value: 'approved' },
            { label: '已拒绝', value: 'rejected' },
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
      <Modal title="添加候选人" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item name="gender" label="性别" rules={[{ required: true }]}>
            <Select options={[{ label: '男', value: '男' }, { label: '女', value: '女' }]} />
          </Form.Item>
          <Form.Item name="age" label="年龄" rules={[{ required: true }]}>
            <InputNumber min={18} max={65} style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="education" label="学历" rules={[{ required: true }]}>
            <Select options={[
              { label: '大专', value: '大专' },
              { label: '本科', value: '本科' },
              { label: '硕士', value: '硕士' },
              { label: '博士', value: '博士' },
            ]} />
          </Form.Item>
          <Form.Item name="experience" label="工作年限" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} addonAfter="年" />
          </Form.Item>
          <Form.Item name="positionId" label="应聘职位" rules={[{ required: true }]}>
            <Select
              placeholder="请选择职位"
              options={positions.map(p => ({ label: p.name, value: p.id }))}
            />
          </Form.Item>
          <Form.Item name="phone" label="联系电话" rules={[{ required: true }]}>
            <Input placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item name="email" label="电子邮箱">
            <Input placeholder="请输入邮箱" />
          </Form.Item>
        </Form>
      </Modal>
      <Modal title="候选人详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)}>
        {selected && (
          <Descriptions column={2} bordered size="small">
            <Descriptions.Item label="姓名">{selected.name}</Descriptions.Item>
            <Descriptions.Item label="性别">{selected.gender}</Descriptions.Item>
            <Descriptions.Item label="年龄">{selected.age}岁</Descriptions.Item>
            <Descriptions.Item label="学历">{selected.education}</Descriptions.Item>
            <Descriptions.Item label="工作年限">{selected.experience}年</Descriptions.Item>
            <Descriptions.Item label="应聘职位">{selected.positionName}</Descriptions.Item>
            <Descriptions.Item label="电话">{selected.phone}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{selected.email}</Descriptions.Item>
            <Descriptions.Item label="状态"><StatusTag status={selected.status} /></Descriptions.Item>
            <Descriptions.Item label="申请日期">{selected.createdAt}</Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default CandidateList;
