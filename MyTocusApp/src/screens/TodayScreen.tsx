import React, {useEffect, useMemo, useCallback} from 'react';
import {View, Text, FlatList, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTaskStore} from '../store/taskStore';
import {useCategoryStore} from '../store/categoryStore';
import {getTodayTasks} from '../utils/todayUtils';
import {ITask} from '../types/task';
import {TodayStackParamList} from '../navigation/types';
import TaskItem from '../components/molecules/TaskItem';
import SectionHeader from '../components/atoms/SectionHeader';

type NavigationProp = NativeStackNavigationProp<TodayStackParamList, 'TodayList'>;

const TodayScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {tasks, fetchTasks, toggleComplete} = useTaskStore();
  const {categories, fetchCategories} = useCategoryStore();

  useEffect(() => {
    fetchTasks();
    fetchCategories();
  }, [fetchTasks, fetchCategories]);

  const {overdue, today} = useMemo(() => getTodayTasks(tasks), [tasks]);
  const totalCount = overdue.length + today.length;
  const hasCompletedAll = totalCount === 0 && tasks.some(t => t.isCompleted && t.dueDate);

  const getCategoryForTask = useCallback(
    (task: ITask) => categories.find(c => c.id === task.categoryId),
    [categories],
  );

  const handleTaskPress = useCallback(
    (task: ITask) => navigation.navigate('TodayDetail', {taskId: task.id}),
    [navigation],
  );

  const handleToggleComplete = useCallback(
    (id: number) => toggleComplete(id),
    [toggleComplete],
  );

  const sections = useMemo(() => {
    const data: {type: 'header' | 'task'; key: string; title?: string; variant?: 'warning'; task?: ITask}[] = [];
    if (overdue.length > 0) {
      data.push({type: 'header', key: 'overdue-header', title: 'Overdue', variant: 'warning'});
      overdue.forEach(t => data.push({type: 'task', key: `task-${t.id}`, task: t}));
    }
    if (today.length > 0) {
      data.push({type: 'header', key: 'today-header', title: 'Today'});
      today.forEach(t => data.push({type: 'task', key: `task-${t.id}`, task: t}));
    }
    return data;
  }, [overdue, today]);

  const renderSectionItem = useCallback(
    ({item}: {item: typeof sections[0]}) => {
      if (item.type === 'header') {
        return <SectionHeader title={item.title!} variant={item.variant} />;
      }
      return (
        <TaskItem
          task={item.task!}
          category={getCategoryForTask(item.task!)}
          onPress={handleTaskPress}
          onToggleComplete={handleToggleComplete}
        />
      );
    },
    [getCategoryForTask, handleTaskPress, handleToggleComplete],
  );

  useEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        totalCount > 0 ? (
          <Text style={styles.countText}>{totalCount} tasks</Text>
        ) : null,
    });
  }, [navigation, totalCount]);

  if (totalCount === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Icon name={hasCompletedAll ? 'party-popper' : 'calendar-check'} size={64} color="#9CA3AF" />
        <Text style={styles.emptyTitle}>
          {hasCompletedAll ? 'Great job!' : 'No tasks due today'}
        </Text>
        <Text style={styles.emptySubtitle}>
          {hasCompletedAll ? 'All done for today!' : 'Enjoy your free time!'}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={sections}
      keyExtractor={item => item.key}
      renderItem={renderSectionItem}
      contentContainerStyle={styles.list}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 8,
  },
  countText: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 8,
  },
});

export default TodayScreen;
