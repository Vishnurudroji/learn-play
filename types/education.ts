export interface Lesson {
  id: string;
  title: string;
  description: string;
  subject: string;
  grade: number;
  difficulty: 'easy' | 'medium' | 'hard';
  content: LessonContent;
  quizzes: Quiz[];
  createdBy: string;
  createdAt: string;
  tags: string[];
  isPublished: boolean;
}

export interface LessonContent {
  text?: string;
  images?: string[];
  audio?: string;
  video?: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  questions: Question[];
  timeLimit?: number;
  passingScore: number;
}

export interface Question {
  id: string;
  type: 'mcq' | 'true-false' | 'fill-blank' | 'match-pairs';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  points: number;
}

export interface StudentProgress {
  userId: string;
  lessonId: string;
  completed: boolean;
  score?: number;
  attempts: number;
  lastAttempt: string;
  timeSpent: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: string;
}

export interface StudentStats {
  userId: string;
  totalXP: number;
  level: number;
  streak: number;
  badges: string[];
  completedLessons: number;
  averageScore: number;
}