import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { GraduationCap, Users, BookOpen, BarChart3 } from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import type { UserRole } from '@/types/auth';

const roles = [
  {
    id: 'student' as UserRole,
    title: 'Student',
    description: 'Access lessons, quizzes, and track your progress',
    icon: GraduationCap,
    color: '#10B981',
  },
  {
    id: 'teacher' as UserRole,
    title: 'Teacher',
    description: 'Create lessons, manage classes, and track student performance',
    icon: BookOpen,
    color: '#3B82F6',
  },
  {
    id: 'admin' as UserRole,
    title: 'Admin',
    description: 'Manage school accounts, teachers, and students',
    icon: Users,
    color: '#8B5CF6',
  },
  {
    id: 'principal' as UserRole,
    title: 'Principal',
    description: 'View analytics and oversee school performance',
    icon: BarChart3,
    color: '#F59E0B',
  },
];

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const insets = useSafeAreaInsets();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    const result = await login(email, password, selectedRole);
    setIsLoading(false);

    if (result.success) {
      router.replace('/(tabs)/home');
    } else {
      Alert.alert('Login Failed', result.error || 'Please try again');
    }
  };

  return (
    <LinearGradient
      colors={['#667eea', '#764ba2']}
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.title}>EduPlatform</Text>
            <Text style={styles.subtitle}>
              Empowering Education Through Technology
            </Text>
          </View>

          <Card style={styles.loginCard}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                secureTextEntry
                autoComplete="password"
              />
            </View>

            <View style={styles.roleContainer}>
              <Text style={styles.label}>Select Your Role</Text>
              <View style={styles.roleGrid}>
                {roles.map((role) => {
                  const IconComponent = role.icon;
                  const isSelected = selectedRole === role.id;
                  
                  return (
                    <TouchableOpacity
                      key={role.id}
                      style={[
                        styles.roleCard,
                        isSelected && { borderColor: role.color, borderWidth: 2 },
                      ]}
                      onPress={() => setSelectedRole(role.id)}
                    >
                      <IconComponent
                        size={24}
                        color={isSelected ? role.color : '#6B7280'}
                      />
                      <Text style={[
                        styles.roleTitle,
                        isSelected && { color: role.color },
                      ]}>
                        {role.title}
                      </Text>
                      <Text style={styles.roleDescription}>
                        {role.description}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <Button
              title={isLoading ? 'Signing In...' : 'Sign In'}
              onPress={handleLogin}
              disabled={isLoading}
              style={styles.loginButton}
            />
          </Card>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#E5E7EB',
    textAlign: 'center',
  },
  loginCard: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
  },
  roleContainer: {
    marginBottom: 24,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  roleCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
  },
  loginButton: {
    marginTop: 8,
  },
});