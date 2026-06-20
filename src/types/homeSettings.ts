export interface HomeSettings {
  showGreetingMessage: boolean;

  showDailySummary: boolean;

  showLiveDayStatus: boolean;

  showMotivationalMessage: boolean;
}

export const DEFAULT_HOME_SETTINGS: HomeSettings =
{
  showGreetingMessage: true,

  showDailySummary: true,

  showLiveDayStatus: true,

  showMotivationalMessage: true,
};