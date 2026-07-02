import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { Position } from '../types';
import { mockPositions } from '../mock';

// 注册 mock 处理器
registerMockHandler('/api/positions', (config) => {
  let list = [...mockPositions];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(p => p.name.includes(kw) || p.department.includes(kw));
  }
  if (config.data?.status) {
    list = list.filter(p => p.status === config.data.status);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

export const positionService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<Position>>({ url: '/api/positions', data: params }),
  getById: (id: string) =>
    request<Position>({ url: `/api/positions/${id}` }),
  create: (data: Partial<Position>) =>
    request<Position>({ url: '/api/positions', method: 'POST', data }),
  update: (id: string, data: Partial<Position>) =>
    request<Position>({ url: `/api/positions/${id}`, method: 'PUT', data }),
  remove: (id: string) =>
    request<void>({ url: `/api/positions/${id}`, method: 'DELETE' }),
};
