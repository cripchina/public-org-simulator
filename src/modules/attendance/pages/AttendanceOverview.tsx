import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Statistic, Table, Tag, DatePicker } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, ExclamationCircleOutlined, CalendarOutlined } from '@ant-design/icons';
import { PageHeader } from '../../../shared/components/PageHeader';
import { useTable } from '../../../shared/hooks/useTable';
import { attendanceService } from '../services';
import type { AttendanceRecord, AttendanceStats } from '../types';

const statusMap: Record<string, { color: string; text: string }> = {
  normal: { color: 'green', text: '正常' },
  late: { color: 'orange', text: '迟到' },
  early: { color: 'orange', text: '早退' },
  absent: { color: 'red', text: '缺勤' },
  leave: { color: 'blue', text: '请假' },
  overtime: { color: 'purple', text: '加班' },
};

const AttendanceOverview: React.FC = () => {
  const [stats, setStats] = useState<AttendanceStats | null>(null);
  const { data, loading, total, params } = useTable<AttendanceRecord>(
    (p) => attendanceService.listRecords(p as any) as any
  );

  useEffect(() => {
    attendanceService.getStats().then(res => setStats(res as any));
  }, []);

  const columns = [
    { title: '姓名', dataIndex: 'employeeName', width: 100 },
    { title: '部门', dataIndex: 'department', width: 120 },
    { title: '日期', dataIndex: 'date', width: 120 },
    { title: '签到', dataIndex: 'checkIn', width: 80 },
    { title: '签退', dataIndex: 'checkOut', width: 80 },
    { title: '工时', dataIndex: 'workHours', width: 80, render: (v: number) => v ? `${v}h` : '-' },
    {
      title: '状态', dataIndex: 'status', width: 80,
      render: (v: string) => <Tag color={statusMap[v]?.color}>{statusMap[v]?.text}</Tag>,
    },
    { title: '备注', dataIndex: 'remark' },
  ];

  return (
    <>
      <PageHeader title="考勤管理" subtitle="每日考勤记录与统计" extra={
        <DatePicker />
      } />

      {stats && (
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col span={4}>
            <Card><Statistic title="总人数" value={stats.totalEmployees} suffix="人" /></Card>
          </Col>
          <Col span={4}>
            <Card><Statistic title="今日出勤" value={stats.presentToday} suffix="人"
              valueStyle={{ color: '#3f8600' }} prefix={<CheckCircleOutlined />} /></Card>
          </Col>
          <Col span={4}>
            <Card><Statistic title="今日请假" value={stats.onLeave} suffix="人"
              valueStyle={{ color: '#1677ff' }} prefix={<CalendarOutlined />} /></Card>
          </Col>
          <Col span={4}>
            <Card><Statistic title="今日迟到" value={stats.lateToday} suffix="人"
              valueStyle={{ color: '#faad14' }} prefix={<ClockCircleOutlined />} /></Card>
          </Col>
          <Col span={4}>
            <Card><Statistic title="今日缺勤" value={stats.absentToday} suffix="人"
              valueStyle={{ color: '#cf1322' }} prefix={<ExclamationCircleOutlined />} /></Card>
          </Col>
          <Col span={4}>
            <Card><Statistic title="平均工时" value={stats.avgWorkHours} suffix="h"
              precision={1} /></Card>
          </Col>
        </Row>
      )}

      <Table rowKey="id" columns={columns} dataSource={data} loading={loading}
        pagination={{ total, current: params.page, pageSize: params.pageSize, showSizeChanger: true }} />
    </>
  );
};

export default AttendanceOverview;
