import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { Interview } from '../types';
import { mockInterviews } from '../mock';

registerMockHandler('/api/interviews', (config) => {
  let list = [...mockInterviews];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(i => (i.candidateName || '').includes(kw));
  }
  if (config.data?.result) {
    list = list.filter(i => i.result === config.data.result);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const interviewService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Interview>>({ url: '/api/interviews', data: params }),
  create: (data: Partial<Interview>) =>
    request<Interview>({ url: '/api/interviews', method: 'POST', data }),
  update: (id: string, data: Partial<Interview>) =>
    request<Interview>({ url: `/api/interviews/${id}`, method: 'PUT', data }),
};
