import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Priority} from '../../types/task';
import {PRIORITY_COLORS} from '../../constants/priority';

interface IPriorityBadgeProps {
  priority: Priority;
}

const PriorityBadge: React.FC<IPriorityBadgeProps> = ({priority}) => (
  <View style={[styles.badge, {backgroundColor: PRIORITY_COLORS[priority]}]} accessibilityLabel={`Priority: ${priority}`}>
    <Text style={styles.text}>{priority.charAt(0).toUpperCase()}</Text>
  </View>
);

const styles = StyleSheet.create({
  badge: {
    width: 20,
    height: 20,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
});

export default PriorityBadge;
