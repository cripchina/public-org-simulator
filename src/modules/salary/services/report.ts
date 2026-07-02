import { request } from '../../../shared/utils/request';
import { registerMockHandler } from '../../../shared/utils/mock-handler';
import type { SalaryReport } from '../types';
import { mockSalaryReport } from '../mock';

registerMockHandler('/api/salary-reports', () => mockSalaryReport);

export const reportService = {
  getDepartmentReport: () =>
    request<SalaryReport[]>({ url: '/api/salary-reports' }),
};
