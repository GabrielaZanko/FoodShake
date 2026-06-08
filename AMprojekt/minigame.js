import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function ReactionGameScreen() {
  const [gameState, setGameState] = useState('idle');
  const [reactionTime, setReactionTime] = useState(null);
  const [startTime, setStartTime] = useState(0);

  const startGame = () => {
    setGameState('waiting');
    setReactionTime(null);

    const randomDelay = Math.random() * 3000 + 1000;

    setTimeout(() => {
      setGameState('ready');
      setStartTime(Date.now());
    }, randomDelay);
  };

  const handlePress = () => {
    if (gameState === 'ready') {
      const time = Date.now() - startTime;

      setReactionTime(time);
      setGameState('finished');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <Text style={styles.title}>⚡ REACTION FOOD</Text>

      {gameState === 'idle' && (
        <>
          <Text style={styles.text}>
            Kliknij start i czekaj na emoji
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={startGame}
          >
            <Text style={styles.buttonText}>START</Text>
          </TouchableOpacity>
        </>
      )}

      {gameState === 'waiting' && (
        <Text style={styles.waiting}>
          ⏳ CZEKAJ...
        </Text>
      )}

      {gameState === 'ready' && (
        <TouchableOpacity
          style={styles.emojiButton}
          onPress={handlePress}
          activeOpacity={0.8}
        >
          <Text style={styles.emoji}>🍕</Text>
        </TouchableOpacity>
      )}

      {gameState === 'finished' && (
        <>
          <Text style={styles.result}>
            ⚡ {reactionTime} ms
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={startGame}
          >
            <Text style={styles.buttonText}>
              ZAGRAJ JESZCZE
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18181b',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 42,
    fontWeight: '900',
    color: 'white',
    marginBottom: 50,
  },

  text: {
    color: '#d4d4d8',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
  },

  waiting: {
    fontSize: 40,
    color: '#fb923c',
    fontWeight: 'bold',
  },

  emojiButton: {
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: '#ea580c',
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 120,
  },

  result: {
    fontSize: 56,
    color: '#fb923c',
    fontWeight: '900',
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#ea580c',
    paddingHorizontal: 40,
    paddingVertical: 20,
    borderRadius: 20,
  },

  buttonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});