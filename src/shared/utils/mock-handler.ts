import type { PageResult, PaginationParams } from '../types/common';

// 各模块 mock 数据注册
const mockHandlers: Record<string, (config: any) => any> = {};

export function registerMockHandler(pattern: string, handler: (config: any) => any) {
  mockHandlers[pattern] = handler;
}

export function handleMockRequest<T>(config: { url: string; method?: string; data?: any }): T {
  for (const [pattern, handler] of Object.entries(mockHandlers)) {
    if (config.url.includes(pattern)) {
      return handler(config) as T;
    }
  }
  // 默认返回空数据
  return { list: [], total: 0, page: 1, pageSize: 10 } as T;
}

/** 通用分页处理 - 接受 PaginationParams 或单独参数 */
export function paginate<T>(list: T[], pageOrParams: PaginationParams | number, pageSize?: number): PageResult<T> {
  let page: number;
  let size: number;
  if (typeof pageOrParams === 'number') {
    page = pageOrParams;
    size = pageSize ?? 10;
  } else {
    page = pageOrParams.page ?? 1;
    size = pageOrParams.pageSize ?? 10;
  }
  const start = (page - 1) * size;
  return {
    list: list.slice(start, start + size),
    total: list.length,
    page,
    pageSize: size,
  };
}
