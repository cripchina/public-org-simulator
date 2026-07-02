import type { PaginationParams, ApiResponse } from '../../../shared/types/common';
import { registerMockHandler, paginate } from '../../../shared/utils/mock-handler';
import { mockAttendanceRecords, mockLeaveRequests, mockOvertimeRequests, mockAttendanceStats } from '../mock';

function wrap<T>(data: T): ApiResponse<T> {
  return { code: 0, message: 'success', data };
}

export const attendanceService = {
  getStats() {
    return Promise.resolve(wrap(mockAttendanceStats) as any);
  },
  listRecords(params: PaginationParams & { date?: string; department?: string; status?: string }) {
    return Promise.resolve(wrap(paginate(mockAttendanceRecords, params)));
  },
};

export const leaveService = {
  list(params: PaginationParams & { keyword?: string; leaveType?: string; status?: string }) {
    return Promise.resolve(wrap(paginate(mockLeaveRequests, params)));
  },
  approve(id: string, approver: string) {
    const item = mockLeaveRequests.find(l => l.id === id);
    if (item) { item.status = 'approved'; item.approver = approver; item.approveTime = new Date().toISOString(); }
    return Promise.resolve(wrap(item) as any);
  },
  reject(id: string) {
    const item = mockLeaveRequests.find(l => l.id === id);
    if (item) item.status = 'rejected';
    return Promise.resolve(wrap(item) as any);
  },
};

export const overtimeService = {
  list(params: PaginationParams & { keyword?: string; status?: string }) {
    return Promise.resolve(wrap(paginate(mockOvertimeRequests, params)));
  },
  approve(id: string) {
    const item = mockOvertimeRequests.find(o => o.id === id);
    if (item) item.status = 'approved';
    return Promise.resolve(wrap(item) as any);
  },
};

registerMockHandler('/api/attendance/stats', () => attendanceService.getStats());
registerMockHandler('/api/attendance/records', () => attendanceService.listRecords({ page: 1, pageSize: 10 }));
registerMockHandler('/api/attendance/leave/list', () => leaveService.list({ page: 1, pageSize: 10 }));
registerMockHandler('/api/attendance/overtime/list', () => overtimeService.list({ page: 1, pageSize: 10 }));
