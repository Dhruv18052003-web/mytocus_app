import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {StatusFilter as StatusFilterType} from '../../types/filter';

interface IStatusFilterProps {
  selected: StatusFilterType;
  onSelect: (status: StatusFilterType) => void;
}

const OPTIONS: {value: StatusFilterType; label: string}[] = [
  {value: 'all', label: 'All'},
  {value: 'active', label: 'Active'},
  {value: 'completed', label: 'Completed'},
];

const StatusFilter: React.FC<IStatusFilterProps> = ({selected, onSelect}) => (
  <View style={styles.container}>
    {OPTIONS.map(opt => (
      <TouchableOpacity
        key={opt.value}
        style={[styles.button, selected === opt.value && styles.selected]}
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

export default StatusFilter;
