import 'react-native-gesture-handler';
import React, {useEffect, useState, useRef} from 'react';
import {NavigationContainer, NavigationContainerRef} from '@react-navigation/native';
import {ThemeProvider} from '@rneui/themed';
import Toast from 'react-native-toast-message';
import notifee, {EventType} from '@notifee/react-native';
import TabNavigator from './src/navigation/TabNavigator';
import {TabParamList} from './src/navigation/types';
import {getDatabase} from './src/services/database';
import {useNotificationStore} from './src/store/notificationStore';
import {useTaskStore} from './src/store/taskStore';
import {getTodayTasks} from './src/utils/todayUtils';
import * as notificationService from './src/services/notificationService';
import NotificationPermissionScreen from './src/screens/NotificationPermissionScreen';

const navigationRef = React.createRef<NavigationContainerRef<TabParamList>>();

const App: React.FC = () => {
  const [isReady, setIsReady] = useState(false);
  const [showPermission, setShowPermission] = useState(false);
  const hasScheduled = useRef(false);
  const {loadSettings, hasRequestedPermission, settings} = useNotificationStore();
  const {tasks, fetchTasks} = useTaskStore();

  useEffect(() => {
    const init = async () => {
      await getDatabase();
      await fetchTasks();
      await loadSettings();
      setIsReady(true);
    };
    init();
  }, [fetchTasks, loadSettings]);

  useEffect(() => {
    if (isReady && !hasRequestedPermission) {
      setShowPermission(true);
    }
  }, [isReady, hasRequestedPermission]);

  useEffect(() => {
    if (isReady && !hasScheduled.current && settings.enabled && tasks.length > 0) {
      hasScheduled.current = true;
      const {overdue, today} = getTodayTasks(tasks);
      notificationService.scheduleDailyReminder(
        settings.reminderTime,
        overdue.length + today.length,
      );
    }
  }, [isReady, settings.enabled, settings.reminderTime, tasks]);

  useEffect(() => {
    return notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS && detail.notification?.data?.screen === 'Today') {
        navigationRef.current?.navigate('Today');
      }
    });
  }, []);

  if (!isReady) {
    return null;
  }

  if (showPermission) {
    return (
      <ThemeProvider>
        <NotificationPermissionScreen onComplete={() => setShowPermission(false)} />
        <Toast />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <NavigationContainer ref={navigationRef}>
        <TabNavigator />
      </NavigationContainer>
      <Toast />
    </ThemeProvider>
  );
};

export default App;
