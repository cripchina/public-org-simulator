import React from 'react';
import { Button, Table, Tag } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { contractService } from '../services';
import type { Contract } from '../types';
import { ContractType, ContractStatus } from '../types';

const typeMap: Record<ContractType, { color: string; text: string }> = {
  [ContractType.FIXED]: { color: 'blue', text: '固定期限' },
  [ContractType.UNFIXED]: { color: 'green', text: '无固定期限' },
  [ContractType.PROJECT]: { color: 'purple', text: '项目合同' },
};

const statusMap: Record<ContractStatus, { color: string; text: string }> = {
  [ContractStatus.ACTIVE]: { color: 'green', text: '生效中' },
  [ContractStatus.EXPIRING]: { color: 'orange', text: '即将到期' },
  [ContractStatus.EXPIRED]: { color: 'red', text: '已到期' },
  [ContractStatus.TERMINATED]: { color: 'default', text: '已终止' },
};

const ContractList: React.FC = () => {
  const { data, loading, total, params } = useTable<Contract>(
    (p) => contractService.list(p as any) as any
  );

  const columns = [
    { title: '姓名', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '职务', dataIndex: 'position', width: 120 },
    {
      title: '合同类型', dataIndex: 'contractType', width: 110,
      render: (v: ContractType) => <Tag color={typeMap[v]?.color}>{typeMap[v]?.text}</Tag>,
    },
    { title: '开始日期', dataIndex: 'startDate', width: 120 },
    { title: '结束日期', dataIndex: 'endDate', width: 120 },
    { title: '签订日期', dataIndex: 'signDate', width: 120 },
    {
      title: '状态', dataIndex: 'status', width: 100,
      render: (v: ContractStatus) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    {
      title: '距到期', key: 'expire', width: 100,
      render: (_: any, r: Contract) => r.expireDays ? (
        <span style={{ color: r.expireDays < 180 ? '#cf1322' : '#666' }}>{r.expireDays}天</span>
      ) : '-',
    },
    {
      title: '操作', key: 'actions', width: 100,
      render: (record: Contract) => (
        <Button type="link" size="small"
          disabled={record.status === ContractStatus.ACTIVE || record.status === ContractStatus.TERMINATED}>
          续签
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="合同管理" subtitle="劳动合同台账与到期预警" />

      <div style={{ background: '#fff', padding: 16, marginBottom: 16, borderRadius: 8 }}>
        <span style={{ marginRight: 16, color: '#cf1322' }}>⚠️ 即将到期: {data.filter((c: Contract) => c.status === ContractStatus.EXPIRING).length}人</span>
      </div>

      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default ContractList;
