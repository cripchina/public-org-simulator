import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { Candidate } from '../types';
import { mockCandidates } from '../mock';

registerMockHandler('/api/candidates', (config) => {
  let list = [...mockCandidates];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(c => c.name.includes(kw) || c.phone.includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(c => c.status === config.data.status);
  }
  if (config.data?.positionId) {
    list = list.filter(c => c.positionId === config.data.positionId);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const candidateService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Candidate>>({ url: '/api/candidates', data: params }),
  getById: (id: string) =>
    request<Candidate>({ url: `/api/candidates/${id}` }),
  create: (data: Partial<Candidate>) =>
    request<Candidate>({ url: '/api/candidates', method: 'POST', data }),
  update: (id: string, data: Partial<Candidate>) =>
    request<Candidate>({ url: `/api/candidates/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/candidates/${id}`, method: 'DELETE' }),
};
