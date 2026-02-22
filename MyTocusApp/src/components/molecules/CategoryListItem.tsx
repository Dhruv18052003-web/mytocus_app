import React, {memo} from 'react';
import {Text, TouchableOpacity, StyleSheet} from 'react-native';
import {ICategory} from '../../types/category';
import CategoryBadge from '../atoms/CategoryBadge';

interface ICategoryListItemProps {
  category: ICategory;
  taskCount: number;
  onPress: (category: ICategory) => void;
}

const CategoryListItem: React.FC<ICategoryListItemProps> = ({category, taskCount, onPress}) => (
  <TouchableOpacity style={styles.container} onPress={() => onPress(category)} activeOpacity={0.7}>
    <CategoryBadge color={category.color} name={category.name} />
    <Text style={styles.count}>({taskCount})</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    minHeight: 56,
  },
  count: {
    fontSize: 14,
    color: '#888',
  },
});

export default memo(CategoryListItem);
