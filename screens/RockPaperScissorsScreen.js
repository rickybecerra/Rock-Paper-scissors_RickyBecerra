import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text, TextInput } from 'react-native-paper';

const RockPaperScissorsScreen = () => {
    return (
        <SafeAreaView>
            <Text variant="headlineMedium">Rock Paper Scissors</Text>
            <Button mode="contained" onPress={() => {}}>Rock</Button>
            <Button mode="contained" onPress={() => {}}>Paper</Button>
            <Button mode="contained" onPress={() => {}}>Scissors</Button>
        </SafeAreaView>
    );
};

export default RockPaperScissorsScreen;
