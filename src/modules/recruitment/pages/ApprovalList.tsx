import React, { useEffect, useState } from 'react';
import { Button, Table, Space, Modal, Input, message, Steps, Timeline } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { FileSearchOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StatusTag } from '../../../shared/components/StatusTag';
import { useTable } from '../../../shared/hooks/useTable';
import { approvalService } from '../services/approval';
import type { Approval } from '../types';
import { formatDate } from '../../../shared/utils/format';

const ApprovalList: React.FC = () => {
  const { data, loading, total, params, fetchData, refresh } = useTable<Approval>(approvalService.getList);
  const [detailOpen, setDetailOpen] = useState(false);
  const [approveOpen, setApproveOpen] = useState(false);
  const [selected, setSelected] = useState<Approval | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => { fetchData(); }, []);

  const handleView = (record: Approval) => {
    setSelected(record);
    setDetailOpen(true);
  };

  const handleApprove = (record: Approval) => {
    setSelected(record);
    setComment('');
    setApproveOpen(true);
  };

  const handleSubmitApprove = async () => {
    if (!selected) return;
    const pendingStep = selected.steps.find(s => s.status === 'pending');
    if (!pendingStep) return;
    await approvalService.approve(selected.id, pendingStep.step, comment);
    message.success('审批完成');
    setApproveOpen(false);
    setDetailOpen(false);
    refresh();
  };

  const columns: ColumnsType<Approval> = [
    { title: '候选人', dataIndex: 'candidateName', key: 'candidateName' },
    { title: '应聘职位', dataIndex: 'positionName', key: 'positionName' },
    { title: '发起人', dataIndex: 'proposer', key: 'proposer' },
    {
      title: '状态', dataIndex: 'status', key: 'status', align: 'center',
      render: (status: string) => <StatusTag status={status} />,
    },
    { title: '申请日期', dataIndex: 'createdAt', key: 'createdAt' },
    {
      title: '操作', key: 'action', align: 'center',
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" icon={<FileSearchOutlined />} onClick={() => handleView(record)}>详情</Button>
          {record.status === 'pending' && (
            <Button type="link" size="small" onClick={() => handleApprove(record)}>审批</Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="录用审批" subtitle="管理录用审批流程" />
      <SearchBar
        onSearch={fetchData}
        placeholder="搜索候选人姓名"
        filters={[{
          name: 'status',
          label: '状态',
          options: [
            { label: '待审批', value: 'pending' },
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
      <Modal title="审批详情" open={detailOpen} footer={null} onCancel={() => setDetailOpen(false)} width={600}>
        {selected && (
          <>
            <p><b>候选人：</b>{selected.candidateName} | <b>职位：</b>{selected.positionName}</p>
            <p><b>发起人：</b>{selected.proposer} | <b>申请日期：</b>{formatDate(selected.createdAt)}</p>
            <Steps
              current={selected.steps.findIndex(s => s.status === 'pending')}
              status={selected.status === 'rejected' ? 'error' : 'process'}
              style={{ margin: '20px 0' }}
              items={selected.steps.map(step => ({
                title: `第${step.step}步`,
                description: step.approver,
                status: step.status === 'approved' ? 'finish' : step.status === 'rejected' ? 'error' : 'process',
              }))}
            />
            <Timeline
              items={selected.steps.filter(s => s.operatedAt).map(step => ({
                color: step.status === 'approved' ? 'green' : 'red',
                children: (
                  <div>
                    <b>第{step.step}步 - {step.approver}</b>
                    <span style={{ marginLeft: 8 }}>
                      <span style={{ color: step.status === 'approved' ? '#52c41a' : '#f5222d' }}>
                        {step.status === 'approved' ? '通过' : '拒绝'}
                      </span>
                    </span>
                    <div style={{ color: '#666', fontSize: 12 }}>{step.operatedAt}</div>
                    {step.comment && <div style={{ marginTop: 4 }}>意见：{step.comment}</div>}
                  </div>
                ),
              }))}
            />
          </>
        )}
      </Modal>
      <Modal title="审批操作" open={approveOpen} onOk={handleSubmitApprove} onCancel={() => setApproveOpen(false)}>
        <p>候选人：<b>{selected?.candidateName}</b></p>
        <Input.TextArea
          rows={3}
          placeholder="请输入审批意见"
          value={comment}
          onChange={e => setComment(e.target.value)}
        />
      </Modal>
    </div>
  );
};

export default ApprovalList;
