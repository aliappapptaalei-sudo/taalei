export interface DailySummary {
  dayKey: string;

  status:
    | 'excellent'
    | 'good'
    | 'average'
    | 'bad'
    | 'veryBad'
    | 'terrible';

  calculatedAt: number;

  totalAudits: number;

  averageScore: number;
}