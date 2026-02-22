import React, {useCallback} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Button} from '@rneui/themed';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNotificationStore} from '../store/notificationStore';

interface INotificationPermissionScreenProps {
  onComplete: () => void;
}

const NotificationPermissionScreen: React.FC<INotificationPermissionScreenProps> = ({
  onComplete,
}) => {
  const {requestPermission, setEnabled, markPermissionRequested} = useNotificationStore();

  const handleEnable = useCallback(async () => {
    const granted = await requestPermission();
    if (granted) {
      await setEnabled(true);
    }
    await markPermissionRequested();
    onComplete();
  }, [requestPermission, setEnabled, markPermissionRequested, onComplete]);

  const handleSkip = useCallback(async () => {
    await markPermissionRequested();
    onComplete();
  }, [markPermissionRequested, onComplete]);

  return (
    <View style={styles.container}>
      <Icon name="bell-outline" size={80} color="#3B82F6" />
      <Text style={styles.title}>Stay on track!</Text>
      <Text style={styles.description}>
        Enable notifications to get daily reminders for your tasks.
      </Text>
      <View style={styles.buttons}>
        <Button
          title="Not Now"
          type="outline"
          onPress={handleSkip}
          containerStyle={styles.button}
        />
        <Button
          title="Enable"
          onPress={handleEnable}
          containerStyle={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#374151',
    marginTop: 24,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 24,
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 32,
    gap: 16,
  },
  button: {
    minWidth: 120,
  },
});

export default NotificationPermissionScreen;
