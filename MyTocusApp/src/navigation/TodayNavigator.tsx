import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TodayStackParamList} from './types';
import TodayScreen from '../screens/TodayScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';

const Stack = createNativeStackNavigator<TodayStackParamList>();

const TodayNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="TodayList"
        component={TodayScreen}
        options={{title: 'Today'}}
      />
      <Stack.Screen
        name="TodayDetail"
        component={TaskDetailScreen as React.ComponentType<object>}
        options={{title: 'Task Detail'}}
      />
    </Stack.Navigator>
  );
};

export default TodayNavigator;
