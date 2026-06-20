import { AuditStatus } from '../types';

export const AUDIT_WEIGHTS: Record<
  AuditStatus,
  number
> = {
  excellent: 3,
  good: 2,
  average: 1,
  bad: 2,
  veryBad: 3,
  terrible: 4,
};

export const AUDIT_LABELS: Record<
  AuditStatus,
  string
> = {
  excellent: 'عالی',
  good: 'خوب',
  average: 'متوسط',
  bad: 'بد',
  veryBad: 'خیلی بد',
  terrible: 'افتضاح',
};