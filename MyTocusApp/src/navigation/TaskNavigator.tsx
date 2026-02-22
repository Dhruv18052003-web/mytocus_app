import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TaskStackParamList} from './types';
import TaskListScreen from '../screens/TaskListScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import CategoryFormScreen from '../screens/CategoryFormScreen';

const Stack = createNativeStackNavigator<TaskStackParamList>();

const TaskNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{title: 'MyTocus'}}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{title: 'Task Detail'}}
      />
      <Stack.Screen
        name="TaskForm"
        component={TaskFormScreen}
        options={({route}) => ({
          title: route.params?.taskId ? 'Edit Task' : 'New Task',
        })}
      />
      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{title: 'Categories'}}
      />
      <Stack.Screen
        name="CategoryForm"
        component={CategoryFormScreen}
        options={({route}) => ({
          title: route.params?.categoryId ? 'Edit Category' : 'New Category',
        })}
      />
    </Stack.Navigator>
  );
};

export default TaskNavigator;
