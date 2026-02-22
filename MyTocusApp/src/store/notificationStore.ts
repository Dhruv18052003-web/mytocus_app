import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  INotificationSettings,
  PermissionStatus,
  DEFAULT_NOTIFICATION_SETTINGS,
} from '../types/notification';
import * as notificationService from '../services/notificationService';

const SETTINGS_KEY = 'notification_settings';
const FIRST_LAUNCH_KEY = 'notification_first_launch';

interface INotificationStore {
  settings: INotificationSettings;
  permissionStatus: PermissionStatus;
  hasRequestedPermission: boolean;
  setEnabled: (enabled: boolean) => Promise<void>;
  setReminderTime: (time: string) => Promise<void>;
  checkPermission: () => Promise<void>;
  requestPermission: () => Promise<boolean>;
  markPermissionRequested: () => Promise<void>;
  loadSettings: () => Promise<void>;
}

export const useNotificationStore = create<INotificationStore>((set, get) => ({
  settings: DEFAULT_NOTIFICATION_SETTINGS,
  permissionStatus: 'undetermined',
  hasRequestedPermission: false,

  setEnabled: async (enabled: boolean) => {
    const newSettings = {...get().settings, enabled};
    set({settings: newSettings});
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));

    if (!enabled) {
      await notificationService.cancelAllNotifications();
    }
  },

  setReminderTime: async (time: string) => {
    const newSettings = {...get().settings, reminderTime: time};
    set({settings: newSettings});
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
  },

  checkPermission: async () => {
    const status = await notificationService.checkPermission();
    set({permissionStatus: status});
  },

  requestPermission: async () => {
    const granted = await notificationService.requestPermission();
    set({permissionStatus: granted ? 'granted' : 'denied'});
    return granted;
  },

  markPermissionRequested: async () => {
    set({hasRequestedPermission: true});
    await AsyncStorage.setItem(FIRST_LAUNCH_KEY, 'true');
  },

  loadSettings: async () => {
    const [settingsJson, firstLaunch] = await Promise.all([
      AsyncStorage.getItem(SETTINGS_KEY),
      AsyncStorage.getItem(FIRST_LAUNCH_KEY),
    ]);

    if (settingsJson) {
      set({settings: JSON.parse(settingsJson)});
    }
    set({hasRequestedPermission: firstLaunch === 'true'});

    await get().checkPermission();
  },
}));
