import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RockPaperScissorsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Choose:</Text>

      <View style={styles.options}>
        <Pressable style={styles.option} onPress={() => {}}>
          <Image source={require('../assets/rock.png')} style={styles.image} />
          <Text>Rock</Text>
        </Pressable>

        <Pressable style={styles.option} onPress={() => {}}>
          <Image source={require('../assets/paper.png')} style={styles.image} />
          <Text>Paper</Text>
        </Pressable>

        <Pressable style={styles.option} onPress={() => {}}>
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