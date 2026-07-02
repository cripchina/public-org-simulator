import type { ApiResponse } from '../types/common';

/**
 * 统一请求函数
 * 替换此函数内部实现即可对接真实后端
 * 
 * 示例（使用 fetch）：
 * const res = await fetch(config.url, {
 *   method: config.method || 'GET',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: config.data ? JSON.stringify(config.data) : undefined,
 * });
 * return res.json();
 */
export async function request<T>(config: {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  data?: any;
}): Promise<ApiResponse<T>> {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));

  // 动态导入 mock 数据处理器
  const { handleMockRequest } = await import('./mock-handler');
  const data = handleMockRequest<T>(config);

  return {
    code: 0,
    message: 'success',
    data,
  };
}
