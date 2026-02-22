import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Priority} from '../../types/task';
import {PRIORITY_COLORS} from '../../constants/priority';

interface IPriorityFilterProps {
  selected: Priority | null;
  onSelect: (priority: Priority | null) => void;
}

const OPTIONS: {value: Priority | null; label: string}[] = [
  {value: null, label: 'All'},
  {value: 'high', label: 'High'},
  {value: 'medium', label: 'Medium'},
  {value: 'low', label: 'Low'},
];

const PriorityFilter: React.FC<IPriorityFilterProps> = ({selected, onSelect}) => (
  <View style={styles.container}>
    {OPTIONS.map(opt => (
      <TouchableOpacity
        key={opt.value ?? 'all'}
        style={[styles.button, selected === opt.value && styles.selected, opt.value && {borderColor: PRIORITY_COLORS[opt.value]}]}
        onPress={() => onSelect(opt.value)}>
        <Text style={[styles.label, selected === opt.value && styles.selectedLabel]}>{opt.label}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    overflow: 'hidden',
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  selected: {
    backgroundColor: '#007AFF',
  },
  label: {
    fontSize: 14,
    color: '#333',
  },
  selectedLabel: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default PriorityFilter;
