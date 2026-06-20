import { AuditStatus } from '../types';
import { AUDIT_WEIGHTS } from './auditStatus';

export function calculateDayAverage(
  statuses: AuditStatus[]
): number {
  if (statuses.length === 0) {
    return 0;
  }

  const total = statuses.reduce(
    (sum, status) =>
      sum + AUDIT_WEIGHTS[status],
    0
  );

  return total / statuses.length;
}