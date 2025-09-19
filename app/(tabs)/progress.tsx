import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Trophy,
  Target,
  Star,
  Award,
  Calendar,
  BookOpen,
  Clock,
} from 'lucide-react-native';
import { useEducation } from '@/hooks/education-store';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';

const badges = [
  {
    id: 'math_master',
    name: 'Math Master',
    description: 'Complete 10 math lessons',
    icon: '🧮',
    color: '#3B82F6',
    earned: true,
  },
  {
    id: 'streak_keeper',
    name: 'Streak Keeper',
    description: '7-day learning streak',
    icon: '🔥',
    color: '#F59E0B',
    earned: true,
  },
  {
    id: 'science_explorer',
    name: 'Science Explorer',
    description: 'Complete 5 science lessons',
    icon: '🔬',
    color: '#10B981',
    earned: false,
  },
  {
    id: 'quiz_champion',
    name: 'Quiz Champion',
    description: 'Score 90%+ on 5 quizzes',
    icon: '🏆',
    color: '#8B5CF6',
    earned: false,
  },
];

export default function ProgressScreen() {
  const { lessons, progress, stats } = useEducation();
  const insets = useSafeAreaInsets();

  const completedLessons = progress.filter(p => p.completed).length;
  const totalLessons = lessons.length;
  const completionRate = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  const averageScore = progress.length > 0 
    ? progress.reduce((sum, p) => sum + (p.score || 0), 0) / progress.length 
    : 0;

  const totalTimeSpent = progress.reduce((sum, p) => sum + p.timeSpent, 0);
  const hoursSpent = Math.floor(totalTimeSpent / 60);
  const minutesSpent = totalTimeSpent % 60;

  const recentActivity = progress
    .sort((a, b) => new Date(b.lastAttempt).getTime() - new Date(a.lastAttempt).getTime())
    .slice(0, 5)
    .map(p => {
      const lesson = lessons.find(l => l.id === p.lessonId);
      return { ...p, lesson };
    });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#10B981', '#059669']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Your Progress</Text>
          <Text style={styles.headerSubtitle}>Keep up the great work!</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Level Progress */}
        <Card style={styles.levelCard}>
          <View style={styles.levelHeader}>
            <View style={styles.levelInfo}>
              <Text style={styles.levelTitle}>Level {stats?.level || 1}</Text>
              <Text style={styles.levelSubtitle}>
                {stats?.totalXP || 0} XP
              </Text>
            </View>
            <View style={styles.levelIcon}>
              <Trophy size={32} color="#F59E0B" />
            </View>
          </View>
          <ProgressBar
            progress={((stats?.totalXP || 0) % 100)}
            height={12}
            progressColor="#10B981"
          />
          <Text style={styles.levelProgress}>
            {100 - ((stats?.totalXP || 0) % 100)} XP to Level {(stats?.level || 1) + 1}
          </Text>
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Target size={24} color="#10B981" />
              <Text style={styles.statValue}>{completionRate.toFixed(0)}%</Text>
              <Text style={styles.statLabel}>Completion Rate</Text>
            </View>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Star size={24} color="#F59E0B" />
              <Text style={styles.statValue}>{averageScore.toFixed(0)}%</Text>
              <Text style={styles.statLabel}>Average Score</Text>
            </View>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Calendar size={24} color="#8B5CF6" />
              <Text style={styles.statValue}>{stats?.streak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Clock size={24} color="#3B82F6" />
              <Text style={styles.statValue}>{hoursSpent}h {minutesSpent}m</Text>
              <Text style={styles.statLabel}>Time Spent</Text>
            </View>
          </Card>
        </View>

        {/* Badges Section */}
        <Card style={styles.badgesCard}>
          <Text style={styles.sectionTitle}>Badges & Achievements</Text>
          <View style={styles.badgesGrid}>
            {badges.map((badge) => (
              <View
                key={badge.id}
                style={[
                  styles.badgeItem,
                  !badge.earned && styles.badgeItemLocked,
                ]}
              >
                <View style={[
                  styles.badgeIcon,
                  { backgroundColor: badge.color + '20' },
                  !badge.earned && styles.badgeIconLocked,
                ]}>
                  <Text style={styles.badgeEmoji}>{badge.icon}</Text>
                </View>
                <Text style={[
                  styles.badgeName,
                  !badge.earned && styles.badgeNameLocked,
                ]}>
                  {badge.name}
                </Text>
                <Text style={styles.badgeDescription}>
                  {badge.description}
                </Text>
                {badge.earned && (
                  <View style={styles.earnedBadge}>
                    <Award size={12} color="#10B981" />
                    <Text style={styles.earnedText}>Earned</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </Card>

        {/* Subject Progress */}
        <Card style={styles.subjectCard}>
          <Text style={styles.sectionTitle}>Subject Progress</Text>
          <View style={styles.subjectItem}>
            <Text style={styles.subjectName}>Mathematics</Text>
            <ProgressBar progress={75} progressColor="#3B82F6" />
            <Text style={styles.subjectProgress}>3/4 lessons completed</Text>
          </View>
          <View style={styles.subjectItem}>
            <Text style={styles.subjectName}>Science</Text>
            <ProgressBar progress={50} progressColor="#10B981" />
            <Text style={styles.subjectProgress}>2/4 lessons completed</Text>
          </View>
          <View style={styles.subjectItem}>
            <Text style={styles.subjectName}>English</Text>
            <ProgressBar progress={25} progressColor="#8B5CF6" />
            <Text style={styles.subjectProgress}>1/4 lessons completed</Text>
          </View>
        </Card>

        {/* Recent Activity */}
        <Card style={styles.activityCard}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {recentActivity.map((activity) => (
            <View key={activity.lessonId} style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <BookOpen size={16} color="#6B7280" />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>
                  {activity.lesson?.title || 'Unknown Lesson'}
                </Text>
                <Text style={styles.activityDate}>
                  {new Date(activity.lastAttempt).toLocaleDateString()}
                </Text>
              </View>
              <View style={styles.activityScore}>
                <Text style={styles.scoreText}>{activity.score}%</Text>
              </View>
            </View>
          ))}
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingBottom: 24,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#D1FAE5',
  },
  content: {
    flex: 1,
    padding: 20,
    marginTop: -20,
  },
  levelCard: {
    marginBottom: 24,
    padding: 20,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  levelInfo: {
    flex: 1,
  },
  levelTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  levelSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  levelIcon: {
    backgroundColor: '#FEF3C7',
    borderRadius: 20,
    padding: 12,
  },
  levelProgress: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
  },
  statContent: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  badgesCard: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  badgeItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
  },
  badgeItemLocked: {
    opacity: 0.5,
  },
  badgeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  badgeIconLocked: {
    backgroundColor: '#F3F4F6',
  },
  badgeEmoji: {
    fontSize: 24,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  badgeNameLocked: {
    color: '#9CA3AF',
  },
  badgeDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
  },
  earnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  earnedText: {
    fontSize: 10,
    color: '#10B981',
    fontWeight: '600',
  },
  subjectCard: {
    marginBottom: 24,
  },
  subjectItem: {
    marginBottom: 16,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  subjectProgress: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  activityCard: {
    marginBottom: 24,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activityIcon: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 8,
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    color: '#6B7280',
  },
  activityScore: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  scoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
});