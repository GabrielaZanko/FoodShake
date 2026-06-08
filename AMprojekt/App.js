import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { challenges } from './challenges';

import ClickerScreen from "./clicker.js"

export default function App() {

  <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Clicker"
          component={ClickerScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>

  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [isShaking, setIsShaking] = useState(false);
  const subscriptionRef = useRef(null);

  const pickRandomChallenge = () => {
    setIsShaking(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setTimeout(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy), 80);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * challenges.length);
      setCurrentChallenge(challenges[randomIndex]);
      setIsShaking(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 650);
  };

  // Shake detection
  useEffect(() => {
    let lastUpdate = 0;
    let lastX = 0, lastY = 0, lastZ = 0;
    const THRESHOLD = 1300;

    Accelerometer.setUpdateInterval(100);

    subscriptionRef.current = Accelerometer.addListener((data) => {
      const { x, y, z } = data;
      const currTime = Date.now();

      if ((currTime - lastUpdate) > 100) {
        const speed = Math.abs(x + y + z - lastX - lastY - lastZ) / (currTime - lastUpdate) * 10000;
        if (speed > THRESHOLD && !isShaking) {
          pickRandomChallenge();
        }
        lastX = x;
        lastY = y;
        lastZ = z;
        lastUpdate = currTime;
      }
    });

    return () => subscriptionRef.current?.remove();
  }, [isShaking]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.emoji}>🥤</Text>
        <Text style={styles.title}>FOODSHAKE</Text>
        <Text style={styles.subtitle}>Kulinarne wyzwania</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.card, isShaking && styles.cardShaking]}>
          {!currentChallenge ? (
            <View style={styles.emptyState}>
              <Text style={styles.bigEmoji}>🎲</Text>
              <Text style={styles.heading}>Gotowa na wyzwanie?</Text>
              <Text style={styles.description}>
                Potrząśnij telefonem mocno{'\n'}lub kliknij przycisk
              </Text>
            </View>
          ) : (
            <View style={styles.challengeContainer}>
              <View style={styles.difficultyBadge}>
                <Text style={styles.difficultyText}>
                  {currentChallenge.difficulty.toUpperCase()}
                </Text>
              </View>

              <Text style={styles.challengeTitle}>
                {currentChallenge.title}
              </Text>

              <Text style={styles.challengeDesc}>
                {currentChallenge.description}
              </Text>

              <View style={styles.timeContainer}>
                <Text style={styles.timeEmoji}>⏱</Text>
                <Text style={styles.timeText}>{currentChallenge.time}</Text>
              </View>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.button, isShaking && styles.buttonDisabled]}
          onPress={pickRandomChallenge}
          disabled={isShaking}
        >
          <Text style={styles.buttonText}>
            {isShaking ? "TRZĘSIĘ SIĘ..." : "🍹 POTRZĄŚNIJ MNIE 🍹"}
          </Text>
        </TouchableOpacity>

        {currentChallenge && (
          <TouchableOpacity onPress={() => setCurrentChallenge(null)} style={styles.resetButton}>
            <Text style={styles.resetText}>Losuj kolejne wyzwanie →</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#18181b' },
  header: { backgroundColor: '#c2410c', paddingTop: 60, paddingBottom: 50, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  emoji: { fontSize: 80, marginBottom: 8 },
  title: { fontSize: 52, fontWeight: '900', color: 'white', letterSpacing: -2 },
  subtitle: { fontSize: 20, color: '#fed7aa', marginTop: 4 },

  scrollContent: { padding: 24, paddingTop: 30, alignItems: 'center' },
  card: { 
    backgroundColor: '#27272a', 
    borderRadius: 24, 
    padding: 32, 
    minHeight: 420, 
    width: '100%', 
    alignItems: 'center', 
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#3f3f46'
  },
  cardShaking: { opacity: 0.85, transform: [{ scale: 0.96 }] },

  emptyState: { alignItems: 'center' },
  bigEmoji: { fontSize: 100, marginBottom: 24 },
  heading: { fontSize: 32, fontWeight: 'bold', color: 'white', textAlign: 'center' },
  description: { fontSize: 17, color: '#a1a1aa', textAlign: 'center', marginTop: 12, lineHeight: 24 },

  challengeContainer: { alignItems: 'center', width: '100%' },
  difficultyBadge: { 
    backgroundColor: '#c2410c20', 
    paddingHorizontal: 20, 
    paddingVertical: 6, 
    borderRadius: 999, 
    borderWidth: 1, 
    borderColor: '#f97316' 
  },
  difficultyText: { color: '#fb923c', fontWeight: 'bold', fontSize: 16 },

  challengeTitle: { 
    fontSize: 34, 
    fontWeight: 'bold', 
    color: 'white', 
    textAlign: 'center', 
    marginVertical: 24, 
    lineHeight: 42 
  },
  challengeDesc: { 
    fontSize: 17, 
    color: '#d4d4d8', 
    textAlign: 'center', 
    lineHeight: 26 
  },
  timeContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#3f3f46', 
    paddingHorizontal: 24, 
    paddingVertical: 12, 
    borderRadius: 16, 
    marginTop: 20 
  },
  timeEmoji: { fontSize: 32, marginRight: 12 },
  timeText: { fontSize: 32, fontWeight: '600', color: '#fb923c' },

  button: { 
    backgroundColor: '#ea580c', 
    paddingVertical: 22, 
    paddingHorizontal: 40, 
    borderRadius: 20, 
    marginTop: 32, 
    width: '100%', 
    alignItems: 'center' 
  },
  buttonDisabled: { backgroundColor: '#9f4a0e' },
  buttonText: { fontSize: 24, fontWeight: 'bold', color: 'white' },

  resetButton: { marginTop: 24, marginBottom: 40 },
  resetText: { color: '#71717a', fontSize: 17 }
});
