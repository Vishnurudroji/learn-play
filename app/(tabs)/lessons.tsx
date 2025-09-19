import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Search, Filter, BookOpen, Clock, Star, Award } from 'lucide-react-native';
import { useEducation } from '@/hooks/education-store';
import { useAuth } from '@/hooks/auth-store';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function LessonsScreen() {
  const { lessons, progress } = useEducation();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const insets = useSafeAreaInsets();

  const subjects = ['All', ...new Set(lessons.map(lesson => lesson.subject))];

  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || lesson.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '#10B981';
      case 'medium': return '#F59E0B';
      case 'hard': return '#EF4444';
      default: return '#6B7280';
    }
  };

  const renderStudentView = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Text style={styles.title}>Lessons</Text>
        <Text style={styles.subtitle}>Continue your learning journey</Text>
      </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#6B7280" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search lessons..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.subjectFilter}
          contentContainerStyle={styles.subjectFilterContent}
        >
          {subjects.map((subject) => (
            <TouchableOpacity
              key={subject}
              style={[
                styles.subjectChip,
                selectedSubject === subject && styles.subjectChipActive,
              ]}
              onPress={() => {
                if (subject.trim() && subject.length <= 100) {
                  setSelectedSubject(subject.trim());
                }
              }}
            >
              <Text
                style={[
                  styles.subjectChipText,
                  selectedSubject === subject && styles.subjectChipTextActive,
                ]}
              >
                {subject}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.lessonsContainer}>
          {filteredLessons.map((lesson) => {
            const lessonProgress = progress.find(p => p.lessonId === lesson.id);
            const isCompleted = lessonProgress?.completed || false;
            const score = lessonProgress?.score || 0;

            return (
              <Card key={lesson.id} style={styles.lessonCard}>
                <View style={styles.lessonHeader}>
                  <View style={styles.lessonInfo}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                    <Text style={styles.lessonSubject}>{lesson.subject}</Text>
                  </View>
                  <View style={[
                    styles.difficultyBadge,
                    { backgroundColor: getDifficultyColor(lesson.difficulty) + '20' }
                  ]}>
                    <Text style={[
                      styles.difficultyText,
                      { color: getDifficultyColor(lesson.difficulty) }
                    ]}>
                      {lesson.difficulty}
                    </Text>
                  </View>
                </View>

                <Text style={styles.lessonDescription}>{lesson.description}</Text>

                <View style={styles.lessonMeta}>
                  <View style={styles.metaItem}>
                    <Clock size={16} color="#6B7280" />
                    <Text style={styles.metaText}>15 min</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <BookOpen size={16} color="#6B7280" />
                    <Text style={styles.metaText}>Grade {lesson.grade}</Text>
                  </View>
                  {isCompleted && (
                    <View style={styles.metaItem}>
                      <Star size={16} color="#F59E0B" />
                      <Text style={styles.metaText}>{score}%</Text>
                    </View>
                  )}
                </View>

                <View style={styles.lessonActions}>
                  {isCompleted && (
                    <View style={styles.completedBadge}>
                      <Award size={16} color="#10B981" />
                      <Text style={styles.completedText}>Completed</Text>
                    </View>
                  )}
                  <Button
                    title={isCompleted ? "Review" : "Start Lesson"}
                    onPress={() => {}}
                    size="small"
                    variant={isCompleted ? "outline" : "primary"}
                  />
                </View>
              </Card>
            );
          })}
        </View>
    </ScrollView>
  );

  const renderTeacherView = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Text style={styles.title}>My Lessons</Text>
        <Text style={styles.subtitle}>Manage your course content</Text>
      </View>

        <View style={styles.teacherActions}>
          <Button
            title="Create New Lesson"
            onPress={() => {}}
            style={styles.createButton}
          />
        </View>

        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Search size={20} color="#6B7280" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search lessons..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={20} color="#4F46E5" />
          </TouchableOpacity>
        </View>

        <View style={styles.lessonsContainer}>
          {filteredLessons.map((lesson) => (
            <Card key={lesson.id} style={styles.teacherLessonCard}>
              <View style={styles.lessonHeader}>
                <View style={styles.lessonInfo}>
                  <Text style={styles.lessonTitle}>{lesson.title}</Text>
                  <Text style={styles.lessonSubject}>{lesson.subject}</Text>
                </View>
                <View style={styles.lessonStatus}>
                  <View style={[
                    styles.statusDot,
                    { backgroundColor: lesson.isPublished ? '#10B981' : '#F59E0B' }
                  ]} />
                  <Text style={styles.statusText}>
                    {lesson.isPublished ? 'Published' : 'Draft'}
                  </Text>
                </View>
              </View>

              <Text style={styles.lessonDescription}>{lesson.description}</Text>

              <View style={styles.teacherLessonMeta}>
                <View style={styles.metaItem}>
                  <BookOpen size={16} color="#6B7280" />
                  <Text style={styles.metaText}>Grade {lesson.grade}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaText}>
                    {lesson.quizzes.length} Quiz{lesson.quizzes.length !== 1 ? 'es' : ''}
                  </Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaText}>
                    Created {new Date(lesson.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              </View>

              <View style={styles.teacherActions}>
                <Button
                  title="Edit"
                  onPress={() => {}}
                  size="small"
                  variant="outline"
                  style={styles.actionButton}
                />
                <Button
                  title="View Analytics"
                  onPress={() => {}}
                  size="small"
                  style={styles.actionButton}
                />
              </View>
            </Card>
          ))}
        </View>
    </ScrollView>
  );

  return user?.role === 'teacher' ? renderTeacherView() : renderStudentView();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1F2937',
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  subjectFilter: {
    marginBottom: 20,
  },
  subjectFilterContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  subjectChip: {
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  subjectChipActive: {
    backgroundColor: '#4F46E5',
  },
  subjectChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  subjectChipTextActive: {
    color: '#FFFFFF',
  },
  lessonsContainer: {
    padding: 20,
    paddingTop: 0,
  },
  lessonCard: {
    marginBottom: 16,
    padding: 20,
  },
  teacherLessonCard: {
    marginBottom: 16,
    padding: 20,
  },
  lessonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  lessonSubject: {
    fontSize: 14,
    color: '#4F46E5',
    fontWeight: '600',
  },
  difficultyBadge: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  lessonDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  lessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
  },
  teacherLessonMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#6B7280',
  },
  lessonActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teacherActions: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completedText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
  },
  createButton: {
    marginHorizontal: 20,
    marginBottom: 16,
  },
  lessonStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '600',
  },
  actionButton: {
    minWidth: 80,
  },
});