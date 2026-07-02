import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockDepartments, mockPositions } from '../mock';
import type { Department, OrgPosition } from '../types';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const departmentService = {
  list(params: PaginationParams & { keyword?: string }) {
    return Promise.resolve(wrap(paginate(mockDepartments, params)));
  },
  getById(id: string) {
    return Promise.resolve(wrap(mockDepartments.find(d => d.id === id) || null) as any);
  },
  save(data: Partial<Department>) {
    if (data.id) {
      const idx = mockDepartments.findIndex(d => d.id === data.id);
      if (idx >= 0) Object.assign(mockDepartments[idx], data);
    } else {
      mockDepartments.push({ ...data, id: String(Date.now()), staffCount: 0 } as Department);
    }
    return Promise.resolve(wrap(data) as any);
  },
  delete(id: string) {
    const idx = mockDepartments.findIndex(d => d.id === id);
    if (idx >= 0) mockDepartments.splice(idx, 1);
    return Promise.resolve(wrap(true) as any);
  },
};

export const positionService = {
  list(params: PaginationParams & { departmentId?: string; type?: string }) {
    return Promise.resolve(wrap(paginate(mockPositions, params)));
  },
  save(data: Partial<OrgPosition>) {
    if (data.id) {
      const idx = mockPositions.findIndex(p => p.id === data.id);
      if (idx >= 0) Object.assign(mockPositions[idx], data);
    } else {
      mockPositions.push({ ...data, id: String(Date.now()) } as OrgPosition);
    }
    return Promise.resolve(wrap(data) as any);
  },
};

registerMockHandler('/api/org/department/list', () => departmentService.list({ page: 1, pageSize: 10 }));
registerMockHandler('/api/org/position/list', () => positionService.list({ page: 1, pageSize: 10 }));
