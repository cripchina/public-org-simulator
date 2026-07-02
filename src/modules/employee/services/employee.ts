import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockEmployees, mockTransfers, mockOnboardings } from '../mock';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const employeeService = {
  list(params: PaginationParams & { keyword?: string; department?: string; status?: string }) {
    return Promise.resolve(wrap(paginate(mockEmployees, params)));
  },
  getById(id: string) {
    return Promise.resolve(wrap(mockEmployees.find(e => e.id === id) || null) as any);
  },
  save(data: Partial<typeof mockEmployees[0]>) {
    if (data.id) {
      const idx = mockEmployees.findIndex(e => e.id === data.id);
      if (idx >= 0) Object.assign(mockEmployees[idx], data);
    } else {
      mockEmployees.push({ ...data, id: String(Date.now()) } as typeof mockEmployees[0]);
    }
    return Promise.resolve(wrap(data) as any);
  },
  delete(id: string) {
    const idx = mockEmployees.findIndex(e => e.id === id);
    if (idx >= 0) mockEmployees.splice(idx, 1);
    return Promise.resolve(wrap(true) as any);
  },
};

export const transferService = {
  list(params: PaginationParams & { keyword?: string }) {
    return Promise.resolve(wrap(paginate(mockTransfers, params)));
  },
  save(data: Partial<typeof mockTransfers[0]>) {
    if (data.id) {
      const idx = mockTransfers.findIndex(t => t.id === data.id);
      if (idx >= 0) Object.assign(mockTransfers[idx], data);
    } else {
      mockTransfers.push({ ...data, id: String(Date.now()) } as typeof mockTransfers[0]);
    }
    return Promise.resolve(wrap(data) as any);
  },
};

export const onboardingService = {
  list(params: PaginationParams) {
    return Promise.resolve(wrap(paginate(mockOnboardings, params)));
  },
  save(data: Partial<typeof mockOnboardings[0]>) {
    if (data.id) {
      const idx = mockOnboardings.findIndex(o => o.id === data.id);
      if (idx >= 0) Object.assign(mockOnboardings[idx], data);
    } else {
      mockOnboardings.push({ ...data, id: String(Date.now()) } as typeof mockOnboardings[0]);
    }
    return Promise.resolve(wrap(data) as any);
  },
};

// 注册 mock 处理器
registerMockHandler('/api/employee/list', () => employeeService.list({ page: 1, pageSize: 10 }));
registerMockHandler('/api/employee/transfer/list', () => transferService.list({ page: 1, pageSize: 10 }));
registerMockHandler('/api/employee/onboarding/list', () => onboardingService.list({ page: 1, pageSize: 10 }));
