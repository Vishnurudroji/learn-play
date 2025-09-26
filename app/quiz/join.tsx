// app/quiz/join.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Quiz = {
  id: string;
  creatorName: string;
  password: string;
  questions?: {
    question: string;
    options: string[];
    answer: string;
  }[];
};

export default function JoinQuiz() {
  const [quizIdOrPassword, setQuizIdOrPassword] = useState('');
  const [joinedQuiz, setJoinedQuiz] = useState<Quiz | null>(null);

  const handleJoinQuiz = async () => {
    const quizzes: Quiz[] = JSON.parse(await AsyncStorage.getItem('quizzes') || '[]');
    const matchedQuiz = quizzes.find(q =>
      q.id === quizIdOrPassword || q.password === quizIdOrPassword
    );
    if (!matchedQuiz) {
      alert('Quiz not found!');
      return;
    }
    setJoinedQuiz(matchedQuiz);
    setQuizIdOrPassword('');
  };

  const handleExitQuiz = () => {
    setJoinedQuiz(null);
  };

  if (joinedQuiz) {
    return (
      <View style={styles.container}>
        <Text style={styles.quizTitle}>Quiz by {joinedQuiz.creatorName}</Text>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {joinedQuiz.questions?.map((q, index) => (
            <View key={index} style={styles.questionCard}>
              <Text style={styles.questionText}>{index + 1}. {q.question}</Text>
              {q.options.map((opt, i) => (
                <View key={i} style={styles.optionCard}>
                  <Text style={styles.optionText}>{opt}</Text>
                </View>
              ))}
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.exitButton} onPress={handleExitQuiz}>
          <Text style={styles.exitButtonText}>Exit Quiz</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Join form
  return (
    <View style={styles.container}>
      <Text style={styles.quizTitle}>Join Quiz</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Quiz ID or Password"
        value={quizIdOrPassword}
        onChangeText={setQuizIdOrPassword}
      />

      <TouchableOpacity style={styles.joinButton} onPress={handleJoinQuiz}>
        <Text style={styles.joinButtonText}>Join Quiz</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', padding: 20 },
  scrollContainer: { paddingBottom: 80 },
  quizTitle: { fontSize: 28, fontWeight: '700', marginBottom: 24, textAlign: 'center', color: '#1F2937' },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  joinButton: {
    backgroundColor: '#4F46E5',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  joinButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  questionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  questionText: { fontSize: 16, fontWeight: '600', marginBottom: 12, color: '#111827' },

  optionCard: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  optionText: { fontSize: 15, color: '#374151' },

  exitButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#EF4444',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  exitButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
