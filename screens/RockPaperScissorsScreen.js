import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, TextInput} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useRockPaperScissorsPlayRound from '../hooks/useRockPaperScissorsPlayRound';

const RockPaperScissorsScreen = () => {
  const { onPlayRound, playerScore, computerScore, winnerText } = useRockPaperScissorsPlayRound();
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.winner}>{winnerText}</Text>

      <View style={styles.scoreBoard}>
        <View style={styles.scoreColumn}>
          <Text style={styles.label}>Player</Text>
          <TextInput
            value={playerScore.toString()}
            editable={false}
            selectTextOnFocus={false}
            style={styles.input}
          />
        </View>

        <View style={styles.scoreColumn}>
          <Text style={styles.label}>Computer</Text>
          <TextInput
            value={computerScore.toString()}
            editable={false}
            selectTextOnFocus={false}
            style={styles.input}
          />
        </View>
      </View>


      <Text style={styles.title}>Choose:</Text>

      <View style={styles.options}>
        <Pressable style={styles.option} onPress={() => onPlayRound(0)}>
          <Image source={require('../assets/rock.png')} style={styles.image} />
          <Text>Rock</Text>
        </Pressable>

        <Pressable style={styles.option} onPress={() => onPlayRound(1)}>
          <Image source={require('../assets/paper.png')} style={styles.image} />
          <Text>Paper</Text>
        </Pressable>

        <Pressable style={styles.option} onPress={() => onPlayRound(2)}>
          <Image source={require('../assets/scissors.png')} style={styles.image} />
          <Text>Scissors</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  winner: {
  fontSize: 32,
  fontWeight: 'bold',
  textAlign: 'center',
  marginBottom: 24,
},

scoreBoard: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 24,
},

scoreColumn: {
  width: '45%',
  alignItems: 'center',
},
  label: {
    fontSize: 30,
    marginBottom: 8,
    textAlign: 'center',
  },
  input: {
    padding: 8,
    marginBottom: 16,
    textAlign: 'center',
  },
  title: {
    fontSize: 30,
    marginBottom: 24,
    textAlign: 'center',
  },
  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  option: {
    alignItems: 'center',
    padding: 12,
  },
  image: {
    width: 80,
    height: 80,
    resizeMode: 'contain',
  },
});

export default RockPaperScissorsScreen;