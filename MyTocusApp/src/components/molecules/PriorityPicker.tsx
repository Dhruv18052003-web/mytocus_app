import React from 'react';
import {View, Text, TouchableOpacity, Modal, StyleSheet} from 'react-native';
import {Priority} from '../../types/task';
import {PRIORITY_COLORS, PRIORITY_OPTIONS} from '../../constants/priority';

interface IPriorityPickerProps {
  visible: boolean;
  selected: Priority;
  onSelect: (priority: Priority) => void;
  onClose: () => void;
}

const PriorityPicker: React.FC<IPriorityPickerProps> = ({visible, selected, onSelect, onClose}) => (
  <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <View style={styles.overlay}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select Priority</Text>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>
        {PRIORITY_OPTIONS.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.item, selected === opt.value && styles.selectedItem]}
            onPress={() => {
              onSelect(opt.value);
              onClose();
            }}>
            <View style={styles.row}>
              <View style={[styles.dot, {backgroundColor: PRIORITY_COLORS[opt.value]}]} />
              <Text style={styles.label}>{opt.label}</Text>
            </View>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 12,
  },
  label: {
    fontSize: 16,
  },
  check: {
    fontSize: 16,
    color: '#007AFF',
  },
});

export default PriorityPicker;
