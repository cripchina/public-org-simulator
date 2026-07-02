/** 金额格式化：10000 -> ¥10,000.00 */
export function formatMoney(amount: number): string {
  return `¥${amount.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

/** 日期格式化：2024-01-15T08:00:00 -> 2024-01-15 */
export function formatDate(dateStr: string): string {
  return dateStr.slice(0, 10);
}

/** 日期时间格式化 */
export function formatDateTime(dateStr: string): string {
  return dateStr.replace('T', ' ').slice(0, 16);
}

/** 状态文本映射 */
export const statusTextMap: Record<string, string> = {
  active: '正常',
  inactive: '停用',
  pending: '待处理',
  open: '招聘中',
  closed: '已关闭',
  paused: '已暂停',
  interviewing: '面试中',
  approved: '已通过',
  rejected: '已拒绝',
  draft: '草稿',
  paid: '已发放',
  S: '优秀',
  A: '良好',
  B: '合格',
  C: '待改进',
  D: '不合格',
};
