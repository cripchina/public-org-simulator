import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { PerformanceScore } from '../types';
import { mockScores } from '../mock';

registerMockHandler('/api/scores', (config) => {
  let list = [...mockScores];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(s => s.employeeName.includes(kw) || s.department.includes(kw));
  }
  if (config.data?.grade) {
    list = list.filter(s => s.grade === config.data.grade);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const scoreService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PerformanceScore>>({ url: '/api/scores', data: params }),
  create: (data: Partial<PerformanceScore>) =>
    request<PerformanceScore>({ url: '/api/scores', method: 'POST', data }),
};
