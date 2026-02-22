import React, {memo, useCallback} from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Platform, Vibration} from 'react-native';
import {CheckBox} from '@rneui/themed';
import {ITask} from '../../types/task';
import {ICategory} from '../../types/category';
import CategoryBadge from '../atoms/CategoryBadge';
import PriorityBadge from '../atoms/PriorityBadge';
import DueDateDisplay from '../atoms/DueDateDisplay';

interface ITaskItemProps {
  task: ITask;
  category?: ICategory;
  onPress: (task: ITask) => void;
  onToggleComplete: (id: number) => void;
}

const TaskItem: React.FC<ITaskItemProps> = ({task, category, onPress, onToggleComplete}) => {
  const handleToggle = useCallback(() => {
    if (Platform.OS === 'ios') {
      Vibration.vibrate(10);
    } else {
      Vibration.vibrate(50);
    }
    onToggleComplete(task.id);
  }, [task.id, onToggleComplete]);

  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(task)} activeOpacity={0.7}>
      <CheckBox
        checked={task.isCompleted}
        onPress={handleToggle}
        containerStyle={styles.checkbox}
        accessibilityLabel={task.isCompleted ? 'Mark as incomplete' : 'Mark as complete'}
      />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={[styles.title, task.isCompleted && styles.completedTitle]} numberOfLines={1}>
            {task.title}
          </Text>
          <PriorityBadge priority={task.priority} />
        </View>
        <View style={styles.meta}>
          {category && <CategoryBadge color={category.color} />}
          <DueDateDisplay dueDate={task.dueDate} isCompleted={task.isCompleted} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    minHeight: 64,
  },
  checkbox: {
    padding: 0,
    margin: 0,
    marginRight: 8,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
    color: '#888',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 8,
  },
});

export default memo(TaskItem);
