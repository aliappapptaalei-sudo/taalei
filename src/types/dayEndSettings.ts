export type DayEndAction =
  | 'deleteMissions'
  | 'clearChecks'
  | 'keepEverything';

export interface DayEndSettings {
  hour: number;
  minute: number;

  action: DayEndAction;

  reminderMinutesBefore: number;
}

export const DEFAULT_DAY_END_SETTINGS: DayEndSettings =
{
  hour: 0,
  minute: 0,

  action: 'keepEverything',

  reminderMinutesBefore: 15,
};