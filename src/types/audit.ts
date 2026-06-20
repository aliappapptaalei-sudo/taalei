export type AuditStatus =
  | 'excellent'
  | 'good'
  | 'average'
  | 'bad'
  | 'veryBad'
  | 'terrible';

export interface AuditEntry {
  id: string;

  text: string;

  status: AuditStatus;

  createdAt: number;

  updatedAt: number;

  dayKey: string;
}

export interface DayCalculationResult {
  finalStatus: AuditStatus;

  averageScore: number;

  totalEntries: number;
}