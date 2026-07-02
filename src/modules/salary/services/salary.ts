import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { SalaryRecord, SalaryAdjustment } from '../types';
import { mockSalaryRecords, mockAdjustments } from '../mock';

registerMockHandler('/api/salaries', (config) => {
  let list = [...mockSalaryRecords];
  if (config.data?.keyword) {
    const kw = config.data.keyword.toLowerCase();
    list = list.filter(s => s.employeeName.includes(kw) || s.department.includes(kw));
  }
  if (config.data?.month) {
    list = list.filter(s => s.month === config.data.month);
  }
  return paginate(list, config.data?.page, config.data?.pageSize);
});

registerMockHandler('/api/salary-adjustments', (config) => {
  return paginate([...mockAdjustments], config.data?.page, config.data?.pageSize);
});

export const salaryService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<SalaryRecord>>({ url: '/api/salaries', data: params }),
  getAdjustments: (params?: PaginationParams) =>
    request<PageResult<SalaryAdjustment>>({ url: '/api/salary-adjustments', data: params }),
  createAdjustment: (data: Partial<SalaryAdjustment>) =>
    request<SalaryAdjustment>({ url: '/api/salary-adjustments', method: 'POST', data }),
};
