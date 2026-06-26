import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import AppRotas from './rotas/AppRotas';
export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <NavigationContainer>
          <AppRotas />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
