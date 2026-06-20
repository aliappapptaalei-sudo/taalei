export interface AppSettings {
  showHomeGreeting: boolean;
  showAuditGreeting: boolean;
  showDailySummary: boolean;

  darkMode: boolean;
  selectedFont: 1 | 2 | 3 | 4;

  dayEndHour: number;
  dayEndMinute: number;

  missionEndDayAction:
    | 'deleteMissions'
    | 'clearChecks'
    | 'keepEverything';

  securityEnabled: boolean;
  securityType: 'pin' | 'fingerprint' | null;
}

export const DEFAULT_SETTINGS: AppSettings = {
  showHomeGreeting: true,
  showAuditGreeting: true,
  showDailySummary: true,

  darkMode: true,
  selectedFont: 1,

  dayEndHour: 0,
  dayEndMinute: 0,

  missionEndDayAction: 'keepEverything',

  securityEnabled: false,
  securityType: null,
};