import notifee, {
  AuthorizationStatus,
  TriggerType,
  RepeatFrequency,
  AndroidImportance,
} from '@notifee/react-native';
import {Linking, Platform} from 'react-native';
import {PermissionStatus} from '../types/notification';

const CHANNEL_ID = 'daily-reminder';

export const checkPermission = async (): Promise<PermissionStatus> => {
  const settings = await notifee.getNotificationSettings();
  if (settings.authorizationStatus === AuthorizationStatus.AUTHORIZED) {
    return 'granted';
  }
  if (settings.authorizationStatus === AuthorizationStatus.DENIED) {
    return 'denied';
  }
  return 'undetermined';
};

export const requestPermission = async (): Promise<boolean> => {
  const settings = await notifee.requestPermission();
  return settings.authorizationStatus === AuthorizationStatus.AUTHORIZED;
};

export const createChannel = async (): Promise<void> => {
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Daily Reminders',
    importance: AndroidImportance.HIGH,
  });
};

export const scheduleDailyReminder = async (
  time: string,
  taskCount: number,
): Promise<void> => {
  if (taskCount === 0) {
    return;
  }

  await cancelAllNotifications();
  await createChannel();

  const [hours, minutes] = time.split(':').map(Number);
  const trigger = new Date();
  trigger.setHours(hours, minutes, 0, 0);

  if (trigger.getTime() < Date.now()) {
    trigger.setDate(trigger.getDate() + 1);
  }

  await notifee.createTriggerNotification(
    {
      title: 'MyTocus',
      body: `You have ${taskCount} task${taskCount > 1 ? 's' : ''} due today`,
      android: {channelId: CHANNEL_ID},
      data: {screen: 'Today'},
    },
    {
      type: TriggerType.TIMESTAMP,
      timestamp: trigger.getTime(),
      repeatFrequency: RepeatFrequency.DAILY,
    },
  );
};

export const cancelAllNotifications = async (): Promise<void> => {
  await notifee.cancelAllNotifications();
};

export const openSystemSettings = (): void => {
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    Linking.openSettings();
  }
};
