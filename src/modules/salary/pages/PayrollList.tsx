import React, { useEffect } from 'react';
import { Button, Table, Modal, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { CheckCircleOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { payrollService } from '../services/payroll';
import type { PayrollRecord } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const PayrollList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<PayrollRecord>(payrollService.getList);

  useEffect(() => { fetchData(); }, []);

  const handlePay = (record: PayrollRecord) => {
    Modal.confirm({
      title: '确认发放',
      content: `确认发放「${record.period}」薪资，总额 ${formatMoney(record.totalAmount)}？`,
      onOk: async () => {
        await payrollService.markPaid(record.id);
        message.success('发放成功');
        refresh();
      },
    });
  };

  const columns: ColumnsType<PayrollRecord> = [
    { title: '发放周期', dataIndex: 'period', key: 'period' },
    { title: '发放人数', dataIndex: 'employeeCount', key: 'employeeCount', align: 'center', render: (v: number) => `${v}人` },
    { title: '发放总额', dataIndex: 'totalAmount', key: 'totalAmount', align: 'right', render: (v: number) => <b style={{ color: '#1677ff' }}>{formatMoney(v)}</b> },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '发放时间', dataIndex: 'paidAt', key: 'paidAt', render: (v?: string) => v || '-' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => record.status === 'draft' ? (
        <Button type="primary" size="small" icon={<CheckCircleOutlined />} onClick={() => handlePay(record)}>确认发放</Button>
      ) : <span style={{ color: '#999' }}>已完成</span>,
    },
  ];

  return (
    <div>
      <PageHeader title="发放记录" subtitle="管理薪资发放历史" />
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
    </div>
  );
};

export default PayrollList;
