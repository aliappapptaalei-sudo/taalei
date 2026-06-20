import { Mission } from './mission';

export interface RecycleBinItem {
  id: string;

  mission: Mission;

  deletedAt: number;

  originalDayKey: string;
}

export interface RecycleBinState {
  items: RecycleBinItem[];
}