// app/quiz/create.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';


export default function CreateQuiz() {
  const router = useRouter();

  const [creatorName, setCreatorName] = useState('');
  const [password, setPassword] = useState('');
  const [questions, setQuestions] = useState([
    { question: '', options: ['', '', '', ''], answer: '' },
  ]);

  const handleAddQuestion = () => {
    setQuestions([
      ...questions,
      { question: '', options: ['', '', '', ''], answer: '' },
    ]);
  };

  const handleQuestionChange = (
    index: number,
    field: string,
    value: string,
    optionIndex?: number
  ) => {
    const updated = [...questions];
    if (field === 'question' || field === 'answer') {
      updated[index][field] = value;
    } else if (field === 'option' && optionIndex !== undefined) {
      updated[index].options[optionIndex] = value;
    }
    setQuestions(updated);
  };

  const handleCreateQuiz = async () => {
    if (!creatorName || !password) {
      Alert.alert('Error', 'Enter name and password.');
      return;
    }

    // Ensure all questions are valid
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question || !q.answer || q.options.some((opt) => !opt)) {
        Alert.alert('Error', `Please complete all fields for question ${i + 1}.`);
        return;
      }
    }

    const newQuiz = {
      id: Date.now().toString(), // unique ID
      creatorName,
      password,
      questions,
    };

    const quizzes = JSON.parse((await AsyncStorage.getItem('quizzes')) || '[]');
    quizzes.push(newQuiz);
    await AsyncStorage.setItem('quizzes', JSON.stringify(quizzes));

    // Success alert + navigate to lessons
    Alert.alert('Quiz Created', `Quiz ID: ${newQuiz.id}`, [
      {
        text: 'OK',
        onPress: () => {
          // Navigate to lessons page or quiz list
          router.push('/lessons');
        },
      },
    ]);

    // Clear form
    setCreatorName('');
    setPassword('');
    setQuestions([{ question: '', options: ['', '', '', ''], answer: '' }]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 50 }}>
      <Text style={styles.title}>Create Quiz</Text>

      <Text style={styles.label}>Your Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={creatorName}
        onChangeText={setCreatorName}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {questions.map((q, index) => (
        <View key={index} style={styles.questionBlock}>
          <Text style={styles.label}>Question {index + 1}</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter question"
            value={q.question}
            onChangeText={(text) => handleQuestionChange(index, 'question', text)}
          />

          {q.options.map((opt, optIndex) => (
            <TextInput
              key={optIndex}
              style={styles.input}
              placeholder={`Option ${optIndex + 1}`}
              value={opt}
              onChangeText={(text) => handleQuestionChange(index, 'option', text, optIndex)}
            />
          ))}

          <TextInput
            style={styles.input}
            placeholder="Correct answer"
            value={q.answer}
            onChangeText={(text) => handleQuestionChange(index, 'answer', text)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.addButton} onPress={handleAddQuestion}>
        <Text style={styles.addButtonText}>+ Add Question</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleCreateQuiz}>
        <Text style={styles.buttonText}>Create Quiz</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 24, textAlign: 'center', color: '#1F2937' },
  label: { fontSize: 14, color: '#6B7280', marginBottom: 6 },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  addButton: {
    backgroundColor: '#10B981',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  addButtonText: { color: '#fff', fontWeight: '600' },
  questionBlock: { marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#E5E7EB', paddingBottom: 16 },
});
