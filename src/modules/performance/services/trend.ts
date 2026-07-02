import { request } from '../../../shared/utils/request';
import { registerMockHandler } from '../../../shared/utils/mock-handler';
import type { PerformanceTrend } from '../types';
import { mockTrends } from '../mock';

registerMockHandler('/api/performance-trends', () => mockTrends);

export const trendService = {
  getTrends: () =>
    request<PerformanceTrend[]>({ url: '/api/performance-trends' }),
};
