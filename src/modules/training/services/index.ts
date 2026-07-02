import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockTrainingPlans, mockTrainingRecords } from '../mock';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const trainingPlanService = {
  list(params: PaginationParams & { keyword?: string; type?: string; status?: string }) {
    return Promise.resolve(wrap(paginate(mockTrainingPlans, params)));
  },
  save(data: Partial<typeof mockTrainingPlans[0]>) {
    if (data.id) {
      const idx = mockTrainingPlans.findIndex(p => p.id === data.id);
      if (idx >= 0) Object.assign(mockTrainingPlans[idx], data);
    } else {
      mockTrainingPlans.push({ ...data, id: String(Date.now()) } as typeof mockTrainingPlans[0]);
    }
    return Promise.resolve(wrap(data) as any);
  },
};

export const trainingRecordService = {
  list(params: PaginationParams & { planId?: string; keyword?: string }) {
    return Promise.resolve(wrap(paginate(mockTrainingRecords, params)));
  },
};

registerMockHandler('/api/training/plan/list', () => trainingPlanService.list({ page: 1, pageSize: 10 }));
registerMockHandler('/api/training/record/list', () => trainingRecordService.list({ page: 1, pageSize: 10 }));
