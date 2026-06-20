export type MissionPriority =
  | 'A'
  | 'B'
  | 'C'
  | 'D';

export interface Mission {
  id: string;

  title: string;

  priority: MissionPriority;

  completed: boolean;

  createdAt: number;

  updatedAt: number;

  dayKey: string;
}

export interface DeletedMission {
  mission: Mission;

  deletedAt: number;
}