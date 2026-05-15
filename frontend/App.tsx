import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import ToastContainer from './src/components/Toast';
import { View } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
      <ToastContainer />
    </View>
  );
}
