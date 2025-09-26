import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/auth-store';

export default function QuizLanding() {
  const router = useRouter();
  const { user } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Center</Text>
      <Text style={styles.subtitle}>Choose an option to continue</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/quiz/create')}
      >
        <Text style={styles.buttonText}>Create Quiz</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.joinButton]}
        onPress={() => router.push('/quiz/join')}
      >
        <Text style={styles.buttonText}>Join Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8, color: '#1F2937' },
  subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 32 },
  button: {
    width: '80%',
    paddingVertical: 16,
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  joinButton: { backgroundColor: '#10B981' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
