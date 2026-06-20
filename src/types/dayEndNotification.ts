export interface DayEndNotification {
  enabled: boolean;

  dayEndHour: number;

  dayEndMinute: number;

  reminderMinutesBefore: number;

  lastReminderDate: string | null;

  lastExecutionDate: string | null;
}