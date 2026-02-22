import React from 'react';
import {Text, TouchableOpacity, StyleSheet} from 'react-native';

interface IFilterChipProps {
  label: string;
  onRemove: () => void;
}

const FilterChip: React.FC<IFilterChipProps> = ({label, onRemove}) => (
  <TouchableOpacity style={styles.chip} onPress={onRemove} activeOpacity={0.7}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.remove}>×</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  label: {
    fontSize: 12,
    color: '#0369a1',
  },
  remove: {
    fontSize: 16,
    color: '#0369a1',
    marginLeft: 4,
  },
});

export default FilterChip;
