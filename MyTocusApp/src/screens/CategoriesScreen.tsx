import React, {useEffect, useCallback, useState} from 'react';
import {View, FlatList, StyleSheet, RefreshControl, TouchableOpacity, Text} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {TaskStackParamList} from '../navigation/types';
import {useCategoryStore} from '../store/categoryStore';
import {ICategory} from '../types/category';
import * as categoryService from '../services/categoryService';
import CategoryListItem from '../components/molecules/CategoryListItem';
import EmptyState from '../components/molecules/EmptyState';

type Props = NativeStackScreenProps<TaskStackParamList, 'Categories'>;

const CategoriesScreen: React.FC<Props> = ({navigation}) => {
  const {categories, isLoading, fetchCategories} = useCategoryStore();
  const [taskCounts, setTaskCounts] = useState<Record<number, number>>({});

  const loadTaskCounts = useCallback(async () => {
    const counts: Record<number, number> = {};
    for (const cat of categories) {
      counts[cat.id] = await categoryService.getTaskCountByCategory(cat.id);
    }
    setTaskCounts(counts);
  }, [categories]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    loadTaskCounts();
  }, [loadTaskCounts]);

  const handleAddPress = useCallback(() => {
    navigation.navigate('CategoryForm', {});
  }, [navigation]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleAddPress} style={styles.addButtonContainer}>
          <Text style={styles.addButton}>+</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, handleAddPress]);

  const handleCategoryPress = useCallback(
    (category: ICategory) => {
      navigation.navigate('CategoryForm', {categoryId: category.id});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: ICategory}) => (
      <CategoryListItem category={item} taskCount={taskCounts[item.id] ?? 0} onPress={handleCategoryPress} />
    ),
    [taskCounts, handleCategoryPress],
  );

  const keyExtractor = useCallback((item: ICategory) => item.id.toString(), []);

  if (!isLoading && categories.length === 0) {
    return (
      <EmptyState
        message="No categories yet"
        subMessage="Tap + to create your first category"
        actionLabel="Add Category"
        onAction={handleAddPress}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={fetchCategories} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  addButtonContainer: {
    padding: 8,
  },
  addButton: {
    fontSize: 24,
    fontWeight: '600',
    color: '#007AFF',
  },
});

export default CategoriesScreen;
