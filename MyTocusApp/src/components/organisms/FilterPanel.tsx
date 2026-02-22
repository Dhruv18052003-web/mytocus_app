import React from 'react';
import {View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet} from 'react-native';
import {IFilterState} from '../../types/filter';
import {Priority} from '../../types/task';
import {ICategory} from '../../types/category';
import PriorityFilter from '../molecules/PriorityFilter';
import CategoryBadge from '../atoms/CategoryBadge';

interface IFilterPanelProps {
  visible: boolean;
  filters: IFilterState;
  categories: ICategory[];
  onCategoryChange: (categoryId: number | null) => void;
  onPriorityChange: (priority: Priority | null) => void;
  onClearAll: () => void;
  onClose: () => void;
}

const FilterPanel: React.FC<IFilterPanelProps> = ({
  visible,
  filters,
  categories,
  onCategoryChange,
  onPriorityChange,
  onClearAll,
  onClose,
}) => {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Filters</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoryList}>
              <TouchableOpacity
                style={[styles.categoryItem, filters.categoryId === null && styles.categorySelected]}
                onPress={() => onCategoryChange(null)}>
                <Text style={filters.categoryId === null ? styles.categorySelectedText : styles.categoryText}>All</Text>
              </TouchableOpacity>
              {categories.map(cat => (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.categoryItem, filters.categoryId === cat.id && styles.categorySelected]}
                  onPress={() => onCategoryChange(cat.id)}>
                  <CategoryBadge color={cat.color} name={cat.name} />
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Priority</Text>
            <PriorityFilter selected={filters.priority} onSelect={onPriorityChange} />
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.clearButton} onPress={onClearAll}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={onClose}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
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
    maxHeight: '80%',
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
  content: {
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 16,
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  categorySelected: {
    backgroundColor: '#e0f2fe',
    borderColor: '#007AFF',
  },
  categoryText: {
    fontSize: 14,
    color: '#333',
  },
  categorySelectedText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 12,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  clearText: {
    fontSize: 16,
    color: '#666',
  },
  applyButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  applyText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});

export default FilterPanel;
