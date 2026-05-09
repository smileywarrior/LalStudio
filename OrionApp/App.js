/**
 * OrionApp — Entry Point
 *
 *  src/
 *  ├── frontend/              ← UI Layer
 *  │   ├── screens/           — HomeScreen, VoiceScreen, ChatScreen, PlanScreen, ProfileScreen
 *  │   ├── components/        — ScreenWrapper, TopNav
 *  │   ├── navigation/        — AppNavigator (Tab + Stack)
 *  │   └── constants/         — colors.js
 *  └── backend/               ← Logic & API Layer
 *      ├── services/          — groqService.js, googleAuthService.js
 *      └── config/            — globalState.js
 */
import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/frontend/navigation/AppNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <AppNavigator />
    </NavigationContainer>
  );
}
