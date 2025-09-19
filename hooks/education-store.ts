import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Lesson, StudentProgress, StudentStats } from '@/types/education';

const LESSONS_KEY = 'edu_platform_lessons';
const PROGRESS_KEY = 'edu_platform_progress';
const STATS_KEY = 'edu_platform_stats';

export const [EducationProvider, useEducation] = createContextHook(() => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [progress, setProgress] = useState<StudentProgress[]>([]);
  const [stats, setStats] = useState<StudentStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [lessonsData, progressData, statsData] = await Promise.all([
        AsyncStorage.getItem(LESSONS_KEY),
        AsyncStorage.getItem(PROGRESS_KEY),
        AsyncStorage.getItem(STATS_KEY),
      ]);

      if (lessonsData) setLessons(JSON.parse(lessonsData));
      if (progressData) setProgress(JSON.parse(progressData));
      if (statsData) setStats(JSON.parse(statsData));

      // Initialize with mock data if empty
      if (!lessonsData) {
        const mockLessons = generateMockLessons();
        setLessons(mockLessons);
        await AsyncStorage.setItem(LESSONS_KEY, JSON.stringify(mockLessons));
      }

      if (!statsData) {
        const mockStats: StudentStats = {
          userId: 'current_user',
          totalXP: 150,
          level: 3,
          streak: 5,
          badges: ['math_master', 'streak_keeper'],
          completedLessons: 8,
          averageScore: 85,
        };
        setStats(mockStats);
        await AsyncStorage.setItem(STATS_KEY, JSON.stringify(mockStats));
      }
    } catch (error) {
      console.error('Failed to load education data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addLesson = useCallback(async (lesson: Omit<Lesson, 'id' | 'createdAt'>) => {
    const newLesson: Lesson = {
      ...lesson,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    const updatedLessons = [...lessons, newLesson];
    setLessons(updatedLessons);
    await AsyncStorage.setItem(LESSONS_KEY, JSON.stringify(updatedLessons));
  }, [lessons]);

  const updateProgress = useCallback(async (lessonId: string, score: number, timeSpent: number) => {
    const existingProgress = progress.find(p => p.lessonId === lessonId);
    
    if (existingProgress) {
      const updatedProgress = progress.map(p =>
        p.lessonId === lessonId
          ? {
              ...p,
              completed: true,
              score: Math.max(p.score || 0, score),
              attempts: p.attempts + 1,
              lastAttempt: new Date().toISOString(),
              timeSpent: p.timeSpent + timeSpent,
            }
          : p
      );
      setProgress(updatedProgress);
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
    } else {
      const newProgress: StudentProgress = {
        userId: 'current_user',
        lessonId,
        completed: true,
        score,
        attempts: 1,
        lastAttempt: new Date().toISOString(),
        timeSpent,
      };
      const updatedProgress = [...progress, newProgress];
      setProgress(updatedProgress);
      await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(updatedProgress));
    }

    // Update stats
    if (stats) {
      const updatedStats = {
        ...stats,
        totalXP: stats.totalXP + Math.floor(score / 10),
        completedLessons: progress.filter(p => p.completed).length + 1,
      };
      setStats(updatedStats);
      await AsyncStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));
    }
  }, [progress, stats]);

  return useMemo(() => ({
    lessons,
    progress,
    stats,
    isLoading,
    addLesson,
    updateProgress,
  }), [lessons, progress, stats, isLoading, addLesson, updateProgress]);
});

const generateMockLessons = (): Lesson[] => [
  {
    id: '1',
    title: 'Introduction to Algebra',
    description: 'Learn the basics of algebraic expressions and equations',
    subject: 'Mathematics',
    grade: 8,
    difficulty: 'easy',
    content: {
      text: 'Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols.',
    },
    quizzes: [{
      id: 'q1',
      lessonId: '1',
      title: 'Algebra Basics Quiz',
      questions: [{
        id: 'q1_1',
        type: 'mcq',
        question: 'What is 2x + 3 when x = 5?',
        options: ['10', '13', '15', '8'],
        correctAnswer: '13',
        points: 10,
      }],
      passingScore: 70,
    }],
    createdBy: 'teacher_1',
    createdAt: new Date().toISOString(),
    tags: ['algebra', 'math', 'basics'],
    isPublished: true,
  },
  {
    id: '2',
    title: 'Photosynthesis Process',
    description: 'Understanding how plants make their own food',
    subject: 'Science',
    grade: 7,
    difficulty: 'medium',
    content: {
      text: 'Photosynthesis is the process by which plants use sunlight, water, and carbon dioxide to create oxygen and energy.',
    },
    quizzes: [{
      id: 'q2',
      lessonId: '2',
      title: 'Photosynthesis Quiz',
      questions: [{
        id: 'q2_1',
        type: 'true-false',
        question: 'Plants need sunlight for photosynthesis',
        correctAnswer: 'true',
        points: 10,
      }],
      passingScore: 70,
    }],
    createdBy: 'teacher_2',
    createdAt: new Date().toISOString(),
    tags: ['photosynthesis', 'science', 'biology'],
    isPublished: true,
  },
];