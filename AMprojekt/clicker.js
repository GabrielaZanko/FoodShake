import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

export default function ClickerScreen() {
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);

  const handleClick = () => {
    const newScore = score + 1;

    setScore(newScore);

    if (newScore % 10 === 0) {
      setLevel(level + 1);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.title}>FOOD CLICKER</Text>
        <Text style={styles.subtitle}>
          Klikaj i zdobywaj punkty
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.scoreLabel}>PUNKTY</Text>
          <Text style={styles.score}>{score}</Text>

          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>
              LEVEL {level}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.clickButton}
          onPress={handleClick}
        >
          <Text style={styles.burger}>🍟</Text>
          <Text style={styles.clickText}>KLIKNIJ!</Text>
        </TouchableOpacity>

        {/* Tips */}
        <View style={styles.tipBox}>
          <Text style={styles.tipTitle}>🔥 TIP</Text>
          <Text style={styles.tipText}>
            Co 10 kliknięć zdobywasz nowy level
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#18181b',
  },

  header: {
    backgroundColor: '#c2410c',
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  emoji: {
    fontSize: 70,
    marginBottom: 8,
  },

  title: {
    fontSize: 42,
    fontWeight: '900',
    color: 'white',
    letterSpacing: -1,
  },

  subtitle: {
    fontSize: 18,
    color: '#fed7aa',
    marginTop: 6,
  },

  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingVertical: 40,
  },

  card: {
    width: '100%',
    backgroundColor: '#27272a',
    borderRadius: 28,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3f3f46',
  },

  scoreLabel: {
    color: '#a1a1aa',
    fontSize: 18,
    letterSpacing: 2,
  },

  score: {
    color: 'white',
    fontSize: 72,
    fontWeight: '900',
    marginVertical: 10,
  },

  levelBadge: {
    backgroundColor: '#ea580c20',
    borderWidth: 1,
    borderColor: '#fb923c',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginTop: 10,
  },

  levelText: {
    color: '#fb923c',
    fontWeight: 'bold',
    fontSize: 18,
  },

  clickButton: {
    width: 240,
    height: 240,
    backgroundColor: '#ea580c',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,

    elevation: 12,
  },

  burger: {
    fontSize: 80,
    marginBottom: 10,
  },

  clickText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '900',
  },

  tipBox: {
    width: '100%',
    backgroundColor: '#27272a',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#3f3f46',
  },

  tipTitle: {
    color: '#fb923c',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  tipText: {
    color: '#d4d4d8',
    fontSize: 16,
    lineHeight: 24,
  },
});