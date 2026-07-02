import React, { useEffect } from 'react';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { useTable } from '../../../shared/hooks/useTable';
import { salaryService } from '../services/salary';
import type { SalaryRecord } from '../types';
import { formatMoney } from '../../../shared/utils/format';

const SalaryList: React.FC = () => {
  const { data, loading, total, params, fetchData } = useTable<SalaryRecord>(salaryService.getList);

  useEffect(() => { fetchData(); }, []);

  const columns: ColumnsType<SalaryRecord> = [
    { title: '员工姓名', dataIndex: 'employeeName', key: 'employeeName' },
    { title: '部门', dataIndex: 'department', key: 'department' },
    { title: '月份', dataIndex: 'month', key: 'month' },
    { title: '基本工资', dataIndex: 'baseSalary', key: 'baseSalary', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '津贴', dataIndex: 'allowance', key: 'allowance', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '奖金', dataIndex: 'bonus', key: 'bonus', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '扣款', dataIndex: 'deduction', key: 'deduction', align: 'right', render: (v: number) => formatMoney(v) },
    { title: '实发工资', dataIndex: 'total', key: 'total', align: 'right', render: (v: number) => <b style={{ color: '#1677ff' }}>{formatMoney(v)}</b> },
  ];

  return (
    <div>
      <PageHeader title="薪资记录" subtitle="查看员工薪资明细" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索员工或部门"
        filters={[{
          name: 'month',
          label: '月份',
          options: [
            { label: '2024-03', value: '2024-03' },
            { label: '2024-02', value: '2024-02' },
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
    </div>
  );
};

export default SalaryList;
