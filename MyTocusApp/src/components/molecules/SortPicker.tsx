import React from 'react';
import {View, Text, TouchableOpacity, Modal, StyleSheet} from 'react-native';
import {SortBy} from '../../types/task';

interface ISortPickerProps {
  visible: boolean;
  selected: SortBy;
  onSelect: (sort: SortBy) => void;
  onClose: () => void;
}

const SORT_OPTIONS: {value: SortBy; label: string}[] = [
  {value: 'created', label: 'Date Created'},
  {value: 'dueDate', label: 'Due Date'},
  {value: 'priority', label: 'Priority'},
  {value: 'alphabetical', label: 'Alphabetical'},
];

const SortPicker: React.FC<ISortPickerProps> = ({visible, selected, onSelect, onClose}) => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <View style={styles.overlay}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Sort by</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>
        {SORT_OPTIONS.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.item, selected === opt.value && styles.selectedItem]}
            onPress={() => {
              onSelect(opt.value);
              onClose();
            }}>
            <Text style={styles.label}>{opt.label}</Text>
            {selected === opt.value && <Text style={styles.check}>✓</Text>}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  close: {
    fontSize: 20,
    color: '#888',
    padding: 4,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedItem: {
    backgroundColor: '#f0f9ff',
  },
  label: {
    fontSize: 16,
  },
  check: {
    fontSize: 16,
    color: '#007AFF',
  },
});

export default SortPicker;
