import React from 'react';
import {View, Text, TouchableOpacity, Modal, FlatList, StyleSheet} from 'react-native';
import {ICategory} from '../../types/category';
import CategoryBadge from '../atoms/CategoryBadge';

interface ICategoryPickerProps {
  visible: boolean;
  categories: ICategory[];
  selected: number | null;
  onSelect: (categoryId: number | null) => void;
  onClose: () => void;
}

const CategoryPicker: React.FC<ICategoryPickerProps> = ({visible, categories, selected, onSelect, onClose}) => {
  const renderItem = ({item}: {item: ICategory | null}) => {
    const isSelected = item === null ? selected === null : selected === item.id;
    return (
      <TouchableOpacity
        style={[styles.item, isSelected && styles.selectedItem]}
        onPress={() => {
          onSelect(item?.id ?? null);
          onClose();
        }}>
        {item ? <CategoryBadge color={item.color} name={item.name} /> : <Text style={styles.uncategorized}>Uncategorized</Text>}
        {isSelected && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Category</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={[null, ...categories]}
            renderItem={renderItem}
            keyExtractor={item => (item?.id ?? 'uncategorized').toString()}
          />
        </View>
      </View>
    </Modal>
  );
};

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
    maxHeight: '60%',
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
  uncategorized: {
    fontSize: 14,
    color: '#666',
  },
  check: {
    fontSize: 16,
    color: '#007AFF',
  },
});

export default CategoryPicker;
