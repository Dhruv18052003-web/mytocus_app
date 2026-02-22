import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

interface ISectionHeaderProps {
  title: string;
  variant?: 'default' | 'warning';
}

const SectionHeader: React.FC<ISectionHeaderProps> = ({title, variant = 'default'}) => {
  const isWarning = variant === 'warning';

  return (
    <View style={[styles.container, isWarning && styles.warningContainer]}>
      <Icon
        name={isWarning ? 'alert-circle' : 'calendar-today'}
        size={16}
        color={isWarning ? '#EF4444' : '#6B7280'}
      />
      <Text style={[styles.title, isWarning && styles.warningTitle]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F9FAFB',
    gap: 8,
  },
  warningContainer: {
    backgroundColor: '#FEF2F2',
  },
  title: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  warningTitle: {
    color: '#EF4444',
  },
});

export default SectionHeader;
