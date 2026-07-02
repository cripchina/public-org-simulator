import { request } from '../../../shared/utils/request';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import type { PageResult, PaginationParams } from '../../../shared/types/common';
import type { PayrollRecord } from '../types';
import { mockPayrolls } from '../mock';

registerMockHandler('/api/payrolls', (config) => {
  return paginate([...mockPayrolls], config.data?.page, config.data?.pageSize);
});

export const payrollService = {
  getList: (params?: PaginationParams) =>
    request<PageResult<PayrollRecord>>({ url: '/api/payrolls', data: params }),
  markPaid: (id: string) =>
    request<PayrollRecord>({ url: `/api/payrolls/${id}/pay`, method: 'PUT' }),
};
