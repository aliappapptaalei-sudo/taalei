export type LiveDayStatusType =
  | 'excellent'
  | 'good'
  | 'average'
  | 'bad'
  | 'veryBad'
  | 'terrible'
  | 'unknown';

export interface LiveDayStatus {
  status: LiveDayStatusType;

  score: number;

  totalEntries: number;

  lastUpdatedAt: number | null;
}