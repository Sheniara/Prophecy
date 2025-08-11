import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View, Pressable } from 'react-native';

const FORESIGHT_PHRASES: string[] = [
  'Today is going to be a good day.',
  'You will see an important sight today.',
  'A pleasant surprise is on its way.',
  'Clarity comes when you slow down.',
  'Trust the small signals—they matter.',
  'A long-awaited message will find you.',
  'Your patience will open a new door.',
  'You will meet someone inspiring soon.',
  'Your idea will land better than you expect.',
  'An old worry will fade today.',
  'Momentum will return when you take one small step.',
  'Your curiosity will lead to a breakthrough.',
  'Kindness you give today will come back quickly.',
  'A simple choice will make your day easier.',
  'You will spot an opportunity in disguise.',
  'Someone will appreciate your honesty.',
  'Calm focus will win over haste.',
  'A helpful coincidence is near.',
  'Your work will be recognized soon.',
  'A fresh start appears when you tidy one thing.'
];

export default function App() {
  const [currentPhrase, setCurrentPhrase] = useState<string | null>(null);

  const buttonLabel = useMemo(() => (currentPhrase ? 'Cast again' : 'Cast a foresight'), [currentPhrase]);

  function pickRandomPhrase(): void {
    if (FORESIGHT_PHRASES.length === 0) return;
    if (FORESIGHT_PHRASES.length === 1) {
      setCurrentPhrase(FORESIGHT_PHRASES[0]);
      return;
    }

    // Avoid repeating the exact previous phrase if possible
    let next = FORESIGHT_PHRASES[Math.floor(Math.random() * FORESIGHT_PHRASES.length)];
    if (currentPhrase) {
      const maxAttempts = 5;
      let attempts = 0;
      while (next === currentPhrase && attempts < maxAttempts) {
        next = FORESIGHT_PHRASES[Math.floor(Math.random() * FORESIGHT_PHRASES.length)];
        attempts += 1;
      }
    }
    setCurrentPhrase(next);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.centerArea}>
          {currentPhrase ? (
            <Text style={styles.phraseText}>{currentPhrase}</Text>
          ) : (
            <Text style={styles.placeholderText}>Cast a foresight to reveal your day</Text>
          )}
        </View>

        <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={pickRandomPhrase}>
          <Text style={styles.buttonText}>{buttonLabel}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff'
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    justifyContent: 'space-between'
  },
  centerArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  phraseText: {
    fontSize: 24,
    textAlign: 'center',
    color: '#111827',
    lineHeight: 32
  },
  placeholderText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#6b7280'
  },
  button: {
    backgroundColor: '#111827',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16
  },
  buttonPressed: {
    opacity: 0.9
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600'
  }
});
