import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockContracts } from '../mock';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const contractService = {
  list(params: PaginationParams & { keyword?: string; status?: string; contractType?: string }) {
    return Promise.resolve(wrap(paginate(mockContracts, params)));
  },
  save(data: Partial<typeof mockContracts[0]>) {
    if (data.id) {
      const idx = mockContracts.findIndex(c => c.id === data.id);
      if (idx >= 0) Object.assign(mockContracts[idx], data);
    } else {
      mockContracts.push({ ...data, id: String(Date.now()) } as typeof mockContracts[0]);
    }
    return Promise.resolve(wrap(data) as any);
  },
};

registerMockHandler('/api/contract/list', () => contractService.list({ page: 1, pageSize: 10 }));
