import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { PerformanceIndicator } from '../types';
import { mockIndicators } from '../mock';

registerMockHandler('/api/indicators', (config) => {
  return paginate([...mockIndicators], config.data?.page, config.data?.pageSize);
});

export const indicatorService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PerformanceIndicator>>({ url: '/api/indicators', data: params }),
  create: (data: Partial<PerformanceIndicator>) =>
    request<PerformanceIndicator>({ url: '/api/indicators', method: 'POST', data }),
  update: (id: string, data: Partial<PerformanceIndicator>) =>
    request<PerformanceIndicator>({ url: `/api/indicators/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/indicators/${id}`, method: 'DELETE' }),
};
