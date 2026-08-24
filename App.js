import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RockPaperScissorsScreen from './screens/RockPaperScissorsScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <RockPaperScissorsScreen />
    </SafeAreaProvider>
  );
}
