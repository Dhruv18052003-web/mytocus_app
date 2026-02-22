export type PermissionStatus = 'granted' | 'denied' | 'undetermined';

export interface INotificationSettings {
  enabled: boolean;
  reminderTime: string; // HH:mm format
}

export const DEFAULT_NOTIFICATION_SETTINGS: INotificationSettings = {
  enabled: false,
  reminderTime: '09:00',
};
