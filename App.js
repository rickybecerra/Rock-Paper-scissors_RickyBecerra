import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RockPaperScissorsScreen from './screens/RockPaperScissorsScreen';
import { Text } from 'react-native-paper';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <Text variant="titleLarge" style={styles.headerTitle}>
          Rock Paper Scissors
        </Text>
        <RockPaperScissorsScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerTitle: {
    paddingTop: 15,
    paddingBottom: 15,
    paddingHorizontal: 16,
    textAlign: 'center',
    color: '#ffffff',
    fontWeight: '800',
    backgroundColor: '#4264eb',
  },
});
