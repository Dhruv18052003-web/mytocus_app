import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Button} from '@rneui/themed';

interface IEmptyStateProps {
  icon?: string;
  message: string;
  subMessage?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState: React.FC<IEmptyStateProps> = ({
  icon = '📝',
  message,
  subMessage,
  actionLabel,
  onAction,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.message}>{message}</Text>
      {subMessage && <Text style={styles.subMessage}>{subMessage}</Text>}
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          onPress={onAction}
          buttonStyle={styles.button}
          containerStyle={styles.buttonContainer}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  message: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  subMessage: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
  buttonContainer: {
    marginTop: 24,
  },
  button: {
    paddingHorizontal: 24,
    borderRadius: 8,
  },
});

export default EmptyState;
