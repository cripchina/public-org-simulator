import React, { useEffect, useState } from 'react';
import { Button, Table, Modal, Form, Input, InputNumber, Select, message, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { salaryService } from '../services/salary';
import type { SalaryAdjustment } from '../types';
import { formatMoney, formatDate } from '../../../shared/utils/format';

const typeMap: Record<string, { color: string; text: string }> = {
  raise: { color: 'green', text: '加薪' },
  cut: { color: 'red', text: '降薪' },
  bonus: { color: 'blue', text: '奖金' },
};

const SalaryAdjust: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<SalaryAdjustment>(salaryService.getAdjustments);
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async () => {
    const values = await form.validateFields();
    await salaryService.createAdjustment(values);
    message.success('调整记录已添加');
    setModalOpen(false);
    refresh();
  };

  const columns: ColumnsType<SalaryAdjustment> = [
    { title: '员工', dataIndex: 'employeeName', key: 'employeeName' },
    {
      title: '类型', dataIndex: 'type', key: 'type', align: 'center',
      render: (type: string) => {
        const info = typeMap[type] || { color: 'default', text: type };
        return <Tag color={info.color}>{info.text}</Tag>;
      },
    },
    { title: '金额', dataIndex: 'amount', key: 'amount', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '原因', dataIndex: 'reason', key: 'reason' },
    { title: '生效日期', dataIndex: 'effectiveDate', key: 'effectiveDate', render: (v: string) => formatDate(v) },
    { title: '审批人', dataIndex: 'approvedBy', key: 'approvedBy' },
  ];

  return (
    <div>
      <PageHeader
        title="薪资调整"
        subtitle="管理薪资变动记录"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>新增调整</Button>}
      />
      <SearchBar onSearch={fetchData} placeholder="搜索员工姓名" />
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
      <Modal title="新增薪资调整" open={modalOpen} onOk={handleSubmit} onCancel={() => setModalOpen(false)} destroyOnClose>
        <Form form={form} layout="vertical">
          <Form.Item name="employeeName" label="员工姓名" rules={[{ required: true }]}>
            <Input placeholder="请输入员工姓名" />
          </Form.Item>
          <Form.Item name="type" label="调整类型" rules={[{ required: true }]}>
            <Select options={[
              { label: '加薪', value: 'raise' },
              { label: '降薪', value: 'cut' },
              { label: '奖金', value: 'bonus' },
            ]} />
          </Form.Item>
          <Form.Item name="amount" label="金额" rules={[{ required: true }]}>
            <InputNumber min={0} style={{ width: '100%' }} addonAfter="元" />
          </Form.Item>
          <Form.Item name="reason" label="调整原因" rules={[{ required: true }]}>
            <Input placeholder="请输入调整原因" />
          </Form.Item>
          <Form.Item name="effectiveDate" label="生效日期" rules={[{ required: true }]}>
            <Input placeholder="YYYY-MM-DD" />
          </Form.Item>
          <Form.Item name="approvedBy" label="审批人" rules={[{ required: true }]}>
            <Input placeholder="请输入审批人" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SalaryAdjust;
