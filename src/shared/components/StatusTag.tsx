import React from 'react';
import { Tag } from 'antd';
import { statusTextMap } from '../utils/format';

const colorMap: Record<string, string> = {
  active: 'success',
  inactive: 'default',
  pending: 'processing',
  open: 'processing',
  closed: 'default',
  paused: 'warning',
  interviewing: 'processing',
  approved: 'success',
  rejected: 'error',
  draft: 'default',
  paid: 'success',
  S: 'success',
  A: 'blue',
  B: 'processing',
  C: 'warning',
  D: 'error',
};

interface StatusTagProps {
  status: string;
}

export const StatusTag: React.FC<StatusTagProps> = ({ status }) => {
  const color = colorMap[status] || 'default';
  const text = statusTextMap[status] || status;
  return <Tag color={color}>{text}</Tag>;
};
