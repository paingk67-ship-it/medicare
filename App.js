import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { AppProvider } from './src/context/AppContext';
import { FeedbackProvider } from './src/components/Feedback';
import RootNavigator from './src/navigation/RootNavigator';
import { C } from './src/theme';

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: C.blue, background: C.bg, card: C.bg, text: C.ink, border: C.line },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <FeedbackProvider>
          <NavigationContainer theme={navTheme}>
            <StatusBar style="dark" />
            <RootNavigator />
          </NavigationContainer>
        </FeedbackProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}
