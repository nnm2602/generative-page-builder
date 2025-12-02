import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import PageGalleryScreen from './src/screens/PageGalleryScreen';
import PageViewScreen from './src/screens/PageViewScreen';
import PageCreateScreen from './src/screens/PageCreateScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="PageGallery"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#0a1628',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="PageGallery"
            component={PageGalleryScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="PageView"
            component={PageViewScreen}
            options={{ title: 'View Page' }}
          />
          <Stack.Screen
            name="PageCreate"
            component={PageCreateScreen}
            options={{ title: 'Create Page' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
