import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/Navigation/appNavigator';
import { HealthProvider } from './src/screens/healthContext';

export default function App() {
  return (
    <HealthProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
        <AppNavigator />
      </NavigationContainer>
    </HealthProvider>
  );
}

