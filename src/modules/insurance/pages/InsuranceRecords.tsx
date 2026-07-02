import React from 'react';
import { Table, Input, Select } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { insuranceService } from '../services';
import type { InsuranceRecord } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const InsuranceRecords: React.FC = () => {
  const { data, loading, total, params, fetchData } = useTable<InsuranceRecord>(
    (p) => insuranceService.listRecords(p as any) as any
  );

  const columns = [
    { title: '姓名', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '缴纳月份', dataIndex: 'period', width: 120 },
    { title: '缴费基数', dataIndex: 'baseAmount', width: 120, render: (v: number) => formatMoney(v) },
    { title: '养老(个人)', dataIndex: 'personalPension', width: 100, render: (v: number) => formatMoney(v) },
    { title: '医疗(个人)', dataIndex: 'personalMedical', width: 100, render: (v: number) => formatMoney(v) },
    { title: '失业(个人)', dataIndex: 'personalUnemployment', width: 100, render: (v: number) => formatMoney(v) },
    { title: '公积金(个人)', dataIndex: 'personalHousingFund', width: 110, render: (v: number) => formatMoney(v) },
    { title: '个人合计', dataIndex: 'totalPersonal', width: 110, render: (v: number) => formatMoney(v) },
    { title: '单位合计', dataIndex: 'totalCompany', width: 110, render: (v: number) => formatMoney(v) },
  ];

  return (
    <>
      <PageHeader title="社保公积金" subtitle="五险一金缴纳记录" extra={
        <Select placeholder="缴纳月份" allowClear style={{ width: 140 }}
          onChange={(v) => fetchData({ ...params, period: v, page: 1 } as any)}>
          <Select.Option value="2024-06">2024-06</Select.Option>
          <Select.Option value="2024-05">2024-05</Select.Option>
          <Select.Option value="2024-04">2024-04</Select.Option>
        </Select>
      } />

      <div style={{ background: '#fff', padding: 16, marginBottom: 16, borderRadius: 8 }}>
        <Input.Search placeholder="搜索姓名/部门" allowClear style={{ width: 240 }}
          onSearch={(v) => fetchData({ ...params, keyword: v, page: 1 } as any)} />
      </div>

      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }}
        scroll={{ x: 1100 }} />
    </>
  );
};

export default InsuranceRecords;
