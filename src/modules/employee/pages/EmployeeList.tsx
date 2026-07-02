import React, { useState } from 'react';
import { Button, Table, Modal, Form, Input, Select, Descriptions, Tag, message } from 'antd';
import { PlusOutlined, EyeOutlined, EditOutlined, ExportOutlined, ImportOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { employeeService } from '../services/employee';
import type { Employee } from '../types';
import { EmployeeStatus } from '../types';

const statusMap: Record<EmployeeStatus, { color: string; text: string }> = {
  [EmployeeStatus.ACTIVE]: { color: 'green', text: '在职' },
  [EmployeeStatus.PROBATION]: { color: 'blue', text: '试用' },
  [EmployeeStatus.RESIGNED]: { color: 'red', text: '离职' },
  [EmployeeStatus.RETIRED]: { color: 'orange', text: '退休' },
  [EmployeeStatus.TRANSFERRED]: { color: 'purple', text: '调出' },
};

const EmployeeList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Employee>(
    (p) => employeeService.list(p as any) as any
  );
  const [detailVisible, setDetailVisible] = useState(false);
  const [editVisible, setEditVisible] = useState(false);
  const [current, setCurrent] = useState<Employee | null>(null);
  const [form] = Form.useForm();

  const columns = [
    { title: '工号', dataIndex: 'employeeNo', width: 120 },
    { title: '姓名', dataIndex: 'name', width: 100 },
    {
      title: '性别', dataIndex: 'gender', width: 70,
      render: (v: string) => v === 'male' ? '男' : '女',
    },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '职务', dataIndex: 'position', width: 120 },
    { title: '职级', dataIndex: 'rank', width: 120 },
    { title: '学历', dataIndex: 'education', width: 80 },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: EmployeeStatus) => (
        <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>
      ),
    },
    {
      title: '入职日期', dataIndex: 'hireDate', width: 120,
    },
    {
      title: '操作', key: 'actions', width: 150,
      render: (_: any, record: Employee) => (
        <>
          <Button type="link" size="small" icon={<EyeOutlined />}
            onClick={() => { setCurrent(record); setDetailVisible(true); }}>详情</Button>
          <Button type="link" size="small" icon={<EditOutlined />}
            onClick={() => { setCurrent(record); form.setFieldsValue(record); setEditVisible(true); }}>编辑</Button>
        </>
      ),
    },
  ];

  const handleSave = async () => {
    const values = await form.validateFields();
    await employeeService.save({ ...current, ...values });
    message.success('保存成功');
    setEditVisible(false);
    refresh();
  };

  return (
    <>
      <PageHeader title="员工管理" subtitle="员工档案信息维护" extra={
        <>
          <Button icon={<ImportOutlined />}>导入</Button>
          <Button icon={<ExportOutlined />}>导出</Button>
          <Button type="primary" icon={<PlusOutlined />}
            onClick={() => { setCurrent(null); form.resetFields(); setEditVisible(true); }}>新增员工</Button>
        </>
      } />

      <div style={{ background: '#fff', padding: 16, marginBottom: 16, borderRadius: 8 }}>
        <Input.Search placeholder="搜索姓名/工号" allowClear style={{ width: 240, marginRight: 12 }}
          onSearch={(v) => fetchData({ ...params, keyword: v, page: 1 } as any)} />
        <Select placeholder="部门" allowClear style={{ width: 160, marginRight: 12 }}
          onChange={(v) => fetchData({ ...params, department: v, page: 1 } as any)}>
          <Select.Option value="办公室">办公室</Select.Option>
          <Select.Option value="人事处">人事处</Select.Option>
          <Select.Option value="财务处">财务处</Select.Option>
          <Select.Option value="政策法规处">政策法规处</Select.Option>
          <Select.Option value="信息中心">信息中心</Select.Option>
          <Select.Option value="宣传处">宣传处</Select.Option>
        </Select>
        <Select placeholder="状态" allowClear style={{ width: 120 }}
          onChange={(v) => fetchData({ ...params, status: v, page: 1 } as any)}>
          <Select.Option value="active">在职</Select.Option>
          <Select.Option value="probation">试用</Select.Option>
          <Select.Option value="resigned">离职</Select.Option>
          <Select.Option value="retired">退休</Select.Option>
        </Select>
      </div>

      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />

      {/* 详情弹窗 */}
      <Modal open={detailVisible} title="员工详情" footer={null} onCancel={() => setDetailVisible(false)} width={700}>
        {current && (
          <Descriptions column={2} bordered size="small">
            <Descriptions.Item label="工号">{current.employeeNo}</Descriptions.Item>
            <Descriptions.Item label="姓名">{current.name}</Descriptions.Item>
            <Descriptions.Item label="性别">{current.gender === 'male' ? '男' : '女'}</Descriptions.Item>
            <Descriptions.Item label="出生日期">{current.birthDate}</Descriptions.Item>
            <Descriptions.Item label="身份证号">{current.idCard}</Descriptions.Item>
            <Descriptions.Item label="联系电话">{current.phone}</Descriptions.Item>
            <Descriptions.Item label="邮箱">{current.email}</Descriptions.Item>
            <Descriptions.Item label="部门">{current.department}</Descriptions.Item>
            <Descriptions.Item label="职务">{current.position}</Descriptions.Item>
            <Descriptions.Item label="职级">{current.rank}</Descriptions.Item>
            <Descriptions.Item label="级别">{current.level}</Descriptions.Item>
            <Descriptions.Item label="学历">{current.education}</Descriptions.Item>
            <Descriptions.Item label="专业">{current.major}</Descriptions.Item>
            <Descriptions.Item label="毕业院校">{current.school}</Descriptions.Item>
            <Descriptions.Item label="政治面貌">{current.politicalStatus}</Descriptions.Item>
            <Descriptions.Item label="籍贯">{current.nativePlace}</Descriptions.Item>
            <Descriptions.Item label="入职日期">{current.hireDate}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <StatusTag status={current.status} />
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>

      {/* 编辑弹窗 */}
      <Modal open={editVisible} title={current ? '编辑员工' : '新增员工'}
        onOk={handleSave} onCancel={() => setEditVisible(false)} width={600}>
        <Form form={form} layout="vertical">
          <Form.Item label="姓名" name="name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="工号" name="employeeNo" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="部门" name="department" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="办公室">办公室</Select.Option>
              <Select.Option value="人事处">人事处</Select.Option>
              <Select.Option value="财务处">财务处</Select.Option>
              <Select.Option value="政策法规处">政策法规处</Select.Option>
              <Select.Option value="信息中心">信息中心</Select.Option>
              <Select.Option value="宣传处">宣传处</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="职务" name="position" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="职级" name="rank">
            <Input />
          </Form.Item>
          <Form.Item label="学历" name="education">
            <Select allowClear>
              <Select.Option value="研究生">研究生</Select.Option>
              <Select.Option value="本科">本科</Select.Option>
              <Select.Option value="大专">大专</Select.Option>
              <Select.Option value="高中">高中</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default EmployeeList;
