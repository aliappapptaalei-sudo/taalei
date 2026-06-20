import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import MissionDaysScreen from '../screens/MissionDaysScreen';
import MissionListScreen from '../screens/MissionListScreen';
import AuditScreen from '../screens/AuditScreen';
import SettingsScreen from '../screens/SettingsScreen';

export type RootStackParamList = {
  Home: undefined;
  Missions: undefined;
  MissionList: {
    dayKey: string;
    dayTitle: string;
  };
  Audit: undefined;
  Settings: undefined;
};

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
        />

        <Stack.Screen
          name="Missions"
          component={MissionDaysScreen}
        />

        <Stack.Screen
          name="MissionList"
          component={MissionListScreen}
        />

        <Stack.Screen
          name="Audit"
          component={AuditScreen}
        />

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}