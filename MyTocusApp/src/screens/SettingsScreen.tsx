import React, {useState, useCallback} from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Platform} from 'react-native';
import {Switch, Button} from '@rneui/themed';
import DateTimePicker from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNotificationStore} from '../store/notificationStore';
import * as notificationService from '../services/notificationService';

const SettingsScreen: React.FC = () => {
  const {settings, permissionStatus, setEnabled, setReminderTime, requestPermission} =
    useNotificationStore();
  const [showTimePicker, setShowTimePicker] = useState(false);

  const timeDate = new Date();
  const [hours, minutes] = settings.reminderTime.split(':').map(Number);
  timeDate.setHours(hours, minutes, 0, 0);

  const handleToggle = useCallback(async () => {
    if (!settings.enabled && permissionStatus !== 'granted') {
      const granted = await requestPermission();
      if (!granted) {
        return;
      }
    }
    await setEnabled(!settings.enabled);
  }, [settings.enabled, permissionStatus, requestPermission, setEnabled]);

  const handleTimeChange = useCallback(
    async (_: unknown, date?: Date) => {
      setShowTimePicker(Platform.OS === 'ios');
      if (date) {
        const time = `${String(date.getHours()).padStart(2, '0')}:${String(
          date.getMinutes(),
        ).padStart(2, '0')}`;
        await setReminderTime(time);
      }
    },
    [setReminderTime],
  );

  const formatTime = (time: string): string => {
    const [h, m] = time.split(':').map(Number);
    const period = h >= 12 ? 'PM' : 'AM';
    const hour = h % 12 || 12;
    return `${hour}:${String(m).padStart(2, '0')} ${period}`;
  };

  if (permissionStatus === 'denied') {
    return (
      <View style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
          <View style={styles.deniedCard}>
            <Icon name="bell-off-outline" size={32} color="#EF4444" />
            <Text style={styles.deniedTitle}>Notifications Disabled</Text>
            <Text style={styles.deniedText}>
              Enable notifications in your device settings to receive daily reminders.
            </Text>
            <Button
              title="Open Settings"
              onPress={notificationService.openSystemSettings}
              containerStyle={styles.openSettingsButton}
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Enable Notifications</Text>
          <Switch value={settings.enabled} onValueChange={handleToggle} />
        </View>
        <TouchableOpacity
          style={[styles.row, !settings.enabled && styles.disabled]}
          onPress={() => settings.enabled && setShowTimePicker(true)}
          disabled={!settings.enabled}>
          <Text style={[styles.rowLabel, !settings.enabled && styles.disabledText]}>
            Reminder Time
          </Text>
          <View style={styles.timeRow}>
            <Text style={[styles.timeText, !settings.enabled && styles.disabledText]}>
              {formatTime(settings.reminderTime)}
            </Text>
            <Icon
              name="chevron-right"
              size={20}
              color={settings.enabled ? '#6B7280' : '#D1D5DB'}
            />
          </View>
        </TouchableOpacity>
        <Text style={styles.hint}>Daily reminder for tasks due today</Text>
      </View>

      {showTimePicker && (
        <DateTimePicker
          value={timeDate}
          mode="time"
          display="default"
          onChange={handleTimeChange}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 16,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    minHeight: 48,
  },
  rowLabel: {
    fontSize: 16,
    color: '#374151',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timeText: {
    fontSize: 16,
    color: '#6B7280',
  },
  hint: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 16,
    marginTop: 8,
  },
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    color: '#9CA3AF',
  },
  deniedCard: {
    backgroundColor: '#FEF2F2',
    margin: 16,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  deniedTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#EF4444',
    marginTop: 12,
  },
  deniedText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  openSettingsButton: {
    marginTop: 16,
  },
});

export default SettingsScreen;
