import React from 'react';
import {View, ScrollView, StyleSheet} from 'react-native';
import {IFilterState} from '../../types/filter';
import {ICategory} from '../../types/category';
import FilterChip from '../atoms/FilterChip';

interface IActiveFiltersProps {
  filters: IFilterState;
  categories: ICategory[];
  onRemoveStatus: () => void;
  onRemoveCategory: () => void;
  onRemovePriority: () => void;
}

const ActiveFilters: React.FC<IActiveFiltersProps> = ({filters, categories, onRemoveStatus, onRemoveCategory, onRemovePriority}) => {
  const chips: {label: string; onRemove: () => void}[] = [];

  if (filters.status !== 'all') {
    chips.push({label: filters.status === 'active' ? 'Active' : 'Completed', onRemove: onRemoveStatus});
  }
  if (filters.categoryId !== null) {
    const cat = categories.find(c => c.id === filters.categoryId);
    if (cat) {
      chips.push({label: cat.name, onRemove: onRemoveCategory});
    }
  }
  if (filters.priority !== null) {
    chips.push({label: filters.priority.charAt(0).toUpperCase() + filters.priority.slice(1), onRemove: onRemovePriority});
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {chips.map((chip, i) => (
          <FilterChip key={i} label={chip.label} onRemove={chip.onRemove} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  scroll: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
});

export default ActiveFilters;
