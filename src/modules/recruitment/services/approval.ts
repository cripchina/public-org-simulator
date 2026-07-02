import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { Approval } from '../types';
import { mockApprovals } from '../mock';

registerMockHandler('/api/approvals', (config) => {
  let list = [...mockApprovals];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(a => (a.candidateName || '').includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(a => a.status === config.data.status);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const approvalService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Approval>>({ url: '/api/approvals', data: params }),
  create: (data: Partial<Approval>) =>
    request<Approval>({ url: '/api/approvals', method: 'POST', data }),
  approve: (id: string, step: number, comment: string) =>
    request<Approval>({ url: `/api/approvals/${id}/approve`, method: 'PUT', data: { step, comment } }),
};
