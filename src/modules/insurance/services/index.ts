import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockInsuranceRecords, mockInsuranceConfigs } from '../mock';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const insuranceService = {
  listRecords(params: PaginationParams & { period?: string; keyword?: string }) {
    return Promise.resolve(wrap(paginate(mockInsuranceRecords, params)));
  },
  listConfigs() {
    return Promise.resolve({ code: 0, message: 'success', data: mockInsuranceConfigs });
  },
  updateConfig(id: string, data: Partial<typeof mockInsuranceConfigs[0]>) {
    const idx = mockInsuranceConfigs.findIndex(c => c.id === id);
    if (idx >= 0) Object.assign(mockInsuranceConfigs[idx], data);
    return Promise.resolve(wrap(mockInsuranceConfigs[idx]) as any);
  },
};

registerMockHandler('/api/insurance/records', () => insuranceService.listRecords({ page: 1, pageSize: 10 }));
registerMockHandler('/api/insurance/configs', () => insuranceService.listConfigs());
