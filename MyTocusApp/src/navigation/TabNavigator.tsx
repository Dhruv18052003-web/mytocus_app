import React from 'react';
import {View} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useNavigation, CommonActions} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {TabParamList} from './types';
import TaskNavigator from './TaskNavigator';
import TodayNavigator from './TodayNavigator';
import HistoryNavigator from './HistoryNavigator';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const EmptyScreen = () => <View />;

const TabNavigator: React.FC = () => {
  const navigation = useNavigation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#9CA3AF',
      }}>
      <Tab.Screen
        name="Tasks"
        component={TaskNavigator}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="format-list-checks" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Today"
        component={TodayNavigator}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="calendar-today" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="NewTask"
        component={EmptyScreen}
        options={{
          tabBarLabel: 'New Task',
          tabBarIcon: ({color, size}) => (
            <Icon name="plus-circle" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: e => {
            e.preventDefault();
            navigation.dispatch(
              CommonActions.navigate({
                name: 'Tasks',
                params: {screen: 'TaskForm', params: {}},
              }),
            );
          },
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryNavigator}
        options={{
          tabBarIcon: ({color, size}) => (
            <Icon name="history" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          headerShown: true,
          tabBarIcon: ({color, size}) => (
            <Icon name="cog" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
