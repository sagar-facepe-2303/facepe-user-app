/**
 * AppNavigator Component
 * Root navigation container using React Navigation
 * Wraps the BottomTabNavigator as the main navigation structure
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabNavigator from './BottomTabNavigator';

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <BottomTabNavigator />
    </NavigationContainer>
  );
};

export default AppNavigator;
