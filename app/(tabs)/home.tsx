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
  BookOpen,
  Trophy,
  Target,
  TrendingUp,
  Star,
  Clock,
  Users,
  Award,
  BarChart3,
  Library,
  UserPlus,
  Play,
  Cog,
} from 'lucide-react-native';
import { useAuth } from '@/hooks/auth-store';
import { useEducation } from '@/hooks/education-store';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Button from '@/components/ui/Button';
import ActionButton from '@/components/ui/ActionButton';
import { router } from 'expo-router';

export default function DashboardScreen() {
  const { user } = useAuth();
  const { lessons, progress, stats, isLoading } = useEducation();
  const insets = useSafeAreaInsets();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const renderStudentDashboard = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.userName}>{user?.name}!</Text>
          <Text style={styles.subtitle}>Ready to continue learning?</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Trophy size={24} color="#F59E0B" />
              <Text style={styles.statValue}>{stats?.totalXP || 0}</Text>
              <Text style={styles.statLabel}>XP Points</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Target size={24} color="#10B981" />
              <Text style={styles.statValue}>{stats?.streak || 0}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <BookOpen size={24} color="#3B82F6" />
              <Text style={styles.statValue}>{stats?.completedLessons || 0}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Star size={24} color="#8B5CF6" />
              <Text style={styles.statValue}>{stats?.level || 1}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
          </Card>
        </View>

        {/* Progress Section */}
        <Card style={styles.progressCard}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <View style={styles.progressContent}>
            <Text style={styles.progressText}>
              Level {stats?.level || 1} Progress
            </Text>
            <ProgressBar
              progress={((stats?.totalXP || 0) % 100)}
              height={12}
              progressColor="#10B981"
            />
            <Text style={styles.progressSubtext}>
              {100 - ((stats?.totalXP || 0) % 100)} XP to next level
            </Text>
          </View>
        </Card>

        {/* Recent Lessons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Continue Learning</Text>
          {lessons.slice(0, 3).map((lesson) => {
            const lessonProgress = progress.find(p => p.lessonId === lesson.id);
            const isCompleted = lessonProgress?.completed || false;
            
            return (
              <Card key={lesson.id} style={styles.lessonCard}>
                <View style={styles.lessonContent}>
                  <View style={styles.lessonInfo}>
                    <Text style={styles.lessonTitle}>{lesson.title}</Text>
                    <Text style={styles.lessonSubject}>{lesson.subject}</Text>
                    <Text style={styles.lessonDescription}>
                      {lesson.description}
                    </Text>
                    {isCompleted && (
                      <View style={styles.completedBadge}>
                        <Award size={16} color="#10B981" />
                        <Text style={styles.completedText}>Completed</Text>
                      </View>
                    )}
                  </View>
                  <Button
                    title={isCompleted ? "Review" : "Start Lesson"}
                    onPress={() => console.log(`Start lesson: ${lesson.id}`)}
                    size="small"
                    variant={isCompleted ? "outline" : "success"}
                    icon={isCompleted ? BookOpen : Play}
                    testId={`lesson-${lesson.id}-btn`}
                  />
                </View>
              </Card>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );

  const renderTeacherDashboard = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#3B82F6', '#1E40AF']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.userName}>Prof. {user?.name}!</Text>
          <Text style={styles.subtitle}>Manage your classes and lessons</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Users size={24} color="#3B82F6" />
              <Text style={styles.statValue}>156</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <BookOpen size={24} color="#10B981" />
              <Text style={styles.statValue}>{lessons.length}</Text>
              <Text style={styles.statLabel}>Lessons</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <TrendingUp size={24} color="#F59E0B" />
              <Text style={styles.statValue}>87%</Text>
              <Text style={styles.statLabel}>Avg Score</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Clock size={24} color="#8B5CF6" />
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>Pending</Text>
            </View>
          </Card>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionGrid}>
            <ActionButton
              title="Create Lesson"
              subtitle="Build new content"
              icon={BookOpen}
              variant="info"
              onPress={() => router.push('/lessons')}
              testId="create-lesson-btn"
            />
            <ActionButton
              title="View Students"
              subtitle="Manage classes"
              icon={Users}
              variant="success"
              onPress={() => router.push('/progress')}
              testId="manage-classes-btn"
            />
            <ActionButton
              title="View Reports"
              subtitle="Analytics & stats"
              icon={TrendingUp}
              variant="warning"
              onPress={() => router.push('/progress')}
              testId="view-reports-btn"
            />
            <ActionButton
              title="My Profile"
              subtitle="Account settings"
              icon={Target}
              variant="gradient"
              onPress={() => router.push('/profile')}
              testId="profile-btn"
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Card style={styles.activityCard}>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <BookOpen size={16} color="#3B82F6" />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>New lesson created</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <Users size={16} color="#10B981" />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>15 students completed quiz</Text>
                <Text style={styles.activityTime}>4 hours ago</Text>
              </View>
            </View>
            <View style={styles.activityItem}>
              <View style={styles.activityIcon}>
                <TrendingUp size={16} color="#F59E0B" />
              </View>
              <View style={styles.activityInfo}>
                <Text style={styles.activityTitle}>Class average improved</Text>
                <Text style={styles.activityTime}>1 day ago</Text>
              </View>
            </View>
          </Card>
        </View>
      </View>
    </ScrollView>
  );

  const renderAdminDashboard = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#8B5CF6', '#7C3AED']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Admin Panel</Text>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.subtitle}>School Management Dashboard</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Users size={24} color="#3B82F6" />
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Teachers</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <BookOpen size={24} color="#10B981" />
              <Text style={styles.statValue}>1,250</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Target size={24} color="#F59E0B" />
              <Text style={styles.statValue}>32</Text>
              <Text style={styles.statLabel}>Classes</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <TrendingUp size={24} color="#8B5CF6" />
              <Text style={styles.statValue}>94%</Text>
              <Text style={styles.statLabel}>Active Rate</Text>
            </View>
          </Card>
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Management Tools</Text>
          <View style={styles.actionGrid}>
            <ActionButton
              title="Manage Users"
              subtitle="Teachers & students"
              icon={UserPlus}
              variant="info"
              onPress={() => router.push('/manage-users')}
              testId="manage-users-btn"
            />
            <ActionButton
              title="Content Library"
              subtitle="Lessons & resources"
              icon={Library}
              variant="success"
              onPress={() => router.push('/content-library')}
              testId="content-library-btn"
            />
            <ActionButton
              title="Analytics"
              subtitle="School performance"
              icon={BarChart3}
              variant="warning"
              onPress={() => router.push('/analytics')}
              testId="analytics-btn"
            />
            <ActionButton
              title="Settings"
              subtitle="System config"
              icon={Cog}
              variant="gradient"
              onPress={() => router.push('/settings')}
              testId="settings-btn"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const renderPrincipalDashboard = () => (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={['#F59E0B', '#D97706']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Principal Dashboard</Text>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.subtitle}>School Performance Overview</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <TrendingUp size={24} color="#10B981" />
              <Text style={styles.statValue}>92%</Text>
              <Text style={styles.statLabel}>Overall Score</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Users size={24} color="#3B82F6" />
              <Text style={styles.statValue}>1,295</Text>
              <Text style={styles.statLabel}>Total Students</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <BookOpen size={24} color="#8B5CF6" />
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Active Teachers</Text>
            </View>
          </Card>
          
          <Card style={styles.statCard}>
            <View style={styles.statContent}>
              <Award size={24} color="#F59E0B" />
              <Text style={styles.statValue}>15</Text>
              <Text style={styles.statLabel}>Top Performers</Text>
            </View>
          </Card>
        </View>

        <Card style={styles.performanceCard}>
          <Text style={styles.sectionTitle}>School Performance</Text>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Mathematics</Text>
            <ProgressBar progress={88} progressColor="#10B981" />
            <Text style={styles.performanceValue}>88%</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>Science</Text>
            <ProgressBar progress={92} progressColor="#3B82F6" />
            <Text style={styles.performanceValue}>92%</Text>
          </View>
          <View style={styles.performanceItem}>
            <Text style={styles.performanceLabel}>English</Text>
            <ProgressBar progress={85} progressColor="#8B5CF6" />
            <Text style={styles.performanceValue}>85%</Text>
          </View>
        </Card>
      </View>
    </ScrollView>
  );

  switch (user?.role) {
    case 'teacher':
      return renderTeacherDashboard();
    case 'admin':
      return renderAdminDashboard();
    case 'principal':
      return renderPrincipalDashboard();
    default:
      return renderStudentDashboard();
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    paddingBottom: 24,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  greeting: {
    fontSize: 16,
    color: '#E5E7EB',
    marginBottom: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#D1D5DB',
  },
  content: {
    flex: 1,
    padding: 20,
    marginTop: -20,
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
    fontSize: 24,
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
  progressCard: {
    marginBottom: 24,
  },
  progressContent: {
    marginTop: 16,
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  progressSubtext: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  lessonCard: {
    marginBottom: 12,
  },
  lessonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lessonInfo: {
    flex: 1,
    marginRight: 16,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  lessonSubject: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  lessonDescription: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  completedText: {
    fontSize: 12,
    color: '#10B981',
    marginLeft: 4,
    fontWeight: '600',
  },
  quickActions: {
    marginBottom: 24,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 12,
    textAlign: 'center',
  },
  performanceCard: {
    marginBottom: 24,
  },
  performanceItem: {
    marginBottom: 16,
  },
  performanceLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  performanceValue: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'right',
  },
  activityCard: {
    padding: 16,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#6B7280',
  },
});