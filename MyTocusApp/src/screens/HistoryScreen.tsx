import React, {useEffect, useCallback, useState, useMemo} from 'react';
import {View, FlatList, StyleSheet, RefreshControl, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import {HistoryStackParamList} from '../navigation/types';
import {useTaskStore} from '../store/taskStore';
import {useCategoryStore} from '../store/categoryStore';
import {useFilterStore} from '../store/filterStore';
import {ITask, SortBy} from '../types/task';
import {ICategory} from '../types/category';
import TaskItem from '../components/molecules/TaskItem';
import EmptyState from '../components/molecules/EmptyState';
import SortPicker from '../components/molecules/SortPicker';
import FilterPanel from '../components/organisms/FilterPanel';
import ActiveFilters from '../components/molecules/ActiveFilters';
import {applyFilters} from '../utils/filterUtils';

type NavigationProp = NativeStackNavigationProp<HistoryStackParamList, 'HistoryList'>;

const HistoryScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {tasks, isLoading, fetchTasks, toggleComplete, sortBy, setSortBy, loadSortBy} = useTaskStore();
  const {categories, fetchCategories} = useCategoryStore();
  const {filters, setCategoryFilter, setPriorityFilter, clearFilters, hasActiveFilters, loadFilters} = useFilterStore();
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [showSortPicker, setShowSortPicker] = useState(false);

  const completedTasks = useMemo(() => tasks.filter(t => t.isCompleted), [tasks]);

  const categoryMap = useMemo(() => {
    const map: Record<number, ICategory> = {};
    categories.forEach(c => {
      map[c.id] = c;
    });
    return map;
  }, [categories]);

  const filteredTasks = useMemo(() => {
    const historyFilters = {...filters, status: 'all' as const};
    return applyFilters(completedTasks, historyFilters);
  }, [completedTasks, filters]);

  const loadData = useCallback(async () => {
    await loadSortBy();
    await loadFilters();
    await fetchCategories();
  }, [loadSortBy, loadFilters, fetchCategories]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks, sortBy]);

  const handleSortChange = useCallback(async (sort: SortBy) => {
    await setSortBy(sort);
  }, [setSortBy]);

  const headerTitle = `History (${filteredTasks.length})`;

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => setShowSortPicker(true)} style={styles.headerButton}>
            <Icon name="swap-vertical" size={22} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowFilterPanel(true)} style={styles.headerButton}>
            <Icon name="filter-variant" size={22} color={hasActiveFilters() ? '#EF4444' : '#007AFF'} />
          </TouchableOpacity>
        </View>
      ),
      title: headerTitle,
    });
  }, [navigation, filteredTasks.length, headerTitle, hasActiveFilters]);

  const handleTaskPress = useCallback(
    (task: ITask) => {
      navigation.navigate('HistoryDetail', {taskId: task.id});
    },
    [navigation],
  );

  const handleToggleComplete = useCallback(
    async (id: number) => {
      try {
        await toggleComplete(id);
        Toast.show({type: 'success', text1: 'Task moved to active'});
      } catch {
        Toast.show({type: 'error', text1: 'Failed to update task'});
      }
    },
    [toggleComplete],
  );

  const renderItem = useCallback(
    ({item}: {item: ITask}) => (
      <TaskItem
        task={item}
        category={item.categoryId ? categoryMap[item.categoryId] : undefined}
        onPress={handleTaskPress}
        onToggleComplete={handleToggleComplete}
      />
    ),
    [handleTaskPress, handleToggleComplete, categoryMap],
  );

  const keyExtractor = useCallback((item: ITask) => item.id.toString(), []);

  const handleRemoveCategory = useCallback(() => setCategoryFilter(null), [setCategoryFilter]);
  const handleRemovePriority = useCallback(() => setPriorityFilter(null), [setPriorityFilter]);

  const historyFilters = useMemo(() => ({...filters, status: 'all' as const}), [filters]);

  if (!isLoading && filteredTasks.length === 0) {
    return (
      <View style={styles.container}>
        <ActiveFilters
          filters={historyFilters}
          categories={categories}
          onRemoveStatus={() => {}}
          onRemoveCategory={handleRemoveCategory}
          onRemovePriority={handleRemovePriority}
        />
        <EmptyState
          message={hasActiveFilters() ? 'No completed tasks match filters' : 'No completed tasks'}
          subMessage={hasActiveFilters() ? 'Try different filters' : 'Complete tasks to see them here!'}
          actionLabel={hasActiveFilters() ? 'Clear Filters' : undefined}
          onAction={hasActiveFilters() ? clearFilters : undefined}
        />
        <FilterPanel
          visible={showFilterPanel}
          filters={historyFilters}
          categories={categories}
          onCategoryChange={setCategoryFilter}
          onPriorityChange={setPriorityFilter}
          onClearAll={clearFilters}
          onClose={() => setShowFilterPanel(false)}
        />
        <SortPicker visible={showSortPicker} selected={sortBy} onSelect={handleSortChange} onClose={() => setShowSortPicker(false)} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ActiveFilters
        filters={historyFilters}
        categories={categories}
        onRemoveStatus={() => {}}
        onRemoveCategory={handleRemoveCategory}
        onRemovePriority={handleRemovePriority}
      />
      <FlatList
        data={filteredTasks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={() => fetchTasks()} />}
      />
      <FilterPanel
        visible={showFilterPanel}
        filters={historyFilters}
        categories={categories}
        onCategoryChange={setCategoryFilter}
        onPriorityChange={setPriorityFilter}
        onClearAll={clearFilters}
        onClose={() => setShowFilterPanel(false)}
      />
      <SortPicker visible={showSortPicker} selected={sortBy} onSelect={handleSortChange} onClose={() => setShowSortPicker(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    padding: 8,
  },
});

export default HistoryScreen;
