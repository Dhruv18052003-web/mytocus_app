import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HistoryStackParamList} from './types';
import HistoryScreen from '../screens/HistoryScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';

const Stack = createNativeStackNavigator<HistoryStackParamList>();

const HistoryNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HistoryList"
        component={HistoryScreen}
        options={{title: 'History'}}
      />
      <Stack.Screen
        name="HistoryDetail"
        component={TaskDetailScreen as React.ComponentType<object>}
        options={{title: 'Task Detail'}}
      />
    </Stack.Navigator>
  );
};

export default HistoryNavigator;
