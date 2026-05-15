import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { MainTabParamList } from './types';
import HomeScreen from '../features/home/screens/HomeScreen';
import { CameraScanScreen } from '../features/scan/screens/CameraScanScreen';
import ProfileScreen from '../features/profile/screens/ProfileScreen';

const Stack = createNativeStackNavigator<MainTabParamList>();

export default function MainNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="CameraScan" component={CameraScanScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
