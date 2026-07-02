import React, { useEffect, useState } from 'react';
import { Table, Tag } from 'antd';
import { PageHeader } from '../../../shared/components/PageHeader';
import { insuranceService } from '../services';
import type { InsuranceConfig } from '../types';

const typeColorMap: Record<string, string> = {
  pension: 'blue',
  medical: 'green',
  unemployment: 'orange',
  injury: 'red',
  maternity: 'pink',
  housing_fund: 'purple',
};

const InsuranceConfigPage: React.FC = () => {
  const [configs, setConfigs] = useState<InsuranceConfig[]>([]);

  useEffect(() => {
    insuranceService.listConfigs().then((res: any) => setConfigs(res.data));
  }, []);

  const columns = [
    { title: '险种名称', dataIndex: 'typeName', width: 120,
      render: (v: string, r: InsuranceConfig) => <Tag color={typeColorMap[r.type]}>{v}</Tag> },
    { title: '个人比例', dataIndex: 'personalRate', width: 100, render: (v: number) => v ? `${(v * 100).toFixed(1)}%` : '-' },
    { title: '单位比例', dataIndex: 'companyRate', width: 100, render: (v: number) => `${(v * 100).toFixed(1)}%` },
    { title: '最低基数', dataIndex: 'minBase', width: 100, render: (v: number) => `¥${v.toLocaleString()}` },
    { title: '最高基数', dataIndex: 'maxBase', width: 100, render: (v: number) => `¥${v.toLocaleString()}` },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string) => <Tag color={v === 'active' ? 'green' : 'red'}>{v === 'active' ? '启用' : '停用'}</Tag>,
    },
  ];

  return (
    <>
      <PageHeader title="社保参数配置" subtitle="五险一金缴费比例与基数设置" />
      <Table rowKey="id" columns={columns} dataSource={configs} pagination={false} />
    </>
  );
};

export default InsuranceConfigPage;
