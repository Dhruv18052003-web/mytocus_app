import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, StyleSheet, Alert, TouchableOpacity} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {CheckBox} from '@rneui/themed';
import Toast from 'react-native-toast-message';
import {TaskStackParamList} from '../navigation/types';
import {useTaskStore} from '../store/taskStore';
import {ITask} from '../types/task';
import * as taskService from '../services/taskService';
import {formatDateTime} from '../utils/dateUtils';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskDetail'>;

const TaskDetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {taskId} = route.params;
  const [task, setTask] = useState<ITask | null>(null);
  const {deleteTask, toggleComplete} = useTaskStore();

  const loadTask = useCallback(async () => {
    const t = await taskService.getTaskById(taskId);
    setTask(t);
  }, [taskId]);

  useEffect(() => {
    loadTask();
  }, [loadTask]);

  const handleDelete = useCallback(() => {
    Alert.alert('Delete Task?', 'Are you sure you want to delete this task?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteTask(taskId);
            Toast.show({type: 'success', text1: 'Task deleted'});
            navigation.goBack();
          } catch (e) {
            Toast.show({type: 'error', text1: 'Failed to delete task'});
          }
        },
      },
    ]);
  }, [deleteTask, taskId, navigation]);

  const handleEdit = useCallback(() => {
    navigation.navigate('TaskForm', {taskId});
  }, [navigation, taskId]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={handleEdit} style={styles.headerButton}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.headerButton}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, handleEdit, handleDelete]);

  const handleToggle = async () => {
    try {
      await toggleComplete(taskId);
      loadTask();
    } catch (e) {
      Toast.show({type: 'error', text1: 'Failed to update task'});
    }
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CheckBox
          checked={task.isCompleted}
          onPress={handleToggle}
          containerStyle={styles.checkbox}
        />
        <Text style={[styles.title, task.isCompleted && styles.completedTitle]}>
          {task.title}
        </Text>
      </View>

      {task.description && (
        <Text style={styles.description}>{task.description}</Text>
      )}

      <View style={styles.meta}>
        <Text style={styles.metaText}>
          Created: {formatDateTime(task.createdAt)}
        </Text>
        <Text style={styles.metaText}>
          Updated: {formatDateTime(task.updatedAt)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  headerButtons: {
    flexDirection: 'row',
  },
  headerButton: {
    paddingHorizontal: 8,
  },
  editText: {
    color: '#007AFF',
    fontSize: 16,
  },
  deleteText: {
    color: '#ef4444',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkbox: {
    padding: 0,
    margin: 0,
    marginRight: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 24,
  },
  meta: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 16,
  },
  metaText: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
});

export default TaskDetailScreen;
