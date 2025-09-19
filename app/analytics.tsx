import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  TrendingUp,
  TrendingDown,
  Users,
  BookOpen,
  Trophy,
  Clock,
  Target,
  Download,
} from 'lucide-react-native';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';



interface AnalyticsData {
  totalStudents: number;
  activeStudents: number;
  totalLessons: number;
  completedLessons: number;
  averageScore: number;
  engagementRate: number;
  weeklyGrowth: number;
  monthlyGrowth: number;
}

interface SubjectPerformance {
  subject: string;
  score: number;
  improvement: number;
  studentsCount: number;
}

interface WeeklyData {
  day: string;
  students: number;
  lessons: number;
}

const mockAnalytics: AnalyticsData = {
  totalStudents: 1295,
  activeStudents: 1156,
  totalLessons: 450,
  completedLessons: 12750,
  averageScore: 87.5,
  engagementRate: 89.2,
  weeklyGrowth: 12.5,
  monthlyGrowth: 34.8,
};

const mockSubjectPerformance: SubjectPerformance[] = [
  { subject: 'Mathematics', score: 88, improvement: 5.2, studentsCount: 450 },
  { subject: 'Science', score: 92, improvement: 3.8, studentsCount: 420 },
  { subject: 'English', score: 85, improvement: -1.2, studentsCount: 380 },
  { subject: 'History', score: 79, improvement: 7.5, studentsCount: 320 },
  { subject: 'Geography', score: 83, improvement: 2.1, studentsCount: 290 },
];

const mockWeeklyData: WeeklyData[] = [
  { day: 'Mon', students: 890, lessons: 1250 },
  { day: 'Tue', students: 920, lessons: 1380 },
  { day: 'Wed', students: 850, lessons: 1150 },
  { day: 'Thu', students: 980, lessons: 1420 },
  { day: 'Fri', students: 1050, lessons: 1580 },
  { day: 'Sat', students: 650, lessons: 890 },
  { day: 'Sun', students: 580, lessons: 750 },
];

export default function AnalyticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [selectedMetric, setSelectedMetric] = useState<'students' | 'lessons'>('students');

  const renderStatCard = (title: string, value: string | number, icon: React.ReactNode, change?: number, changeLabel?: string) => (
    <Card style={styles.statCard}>
      <View style={styles.statHeader}>
        <View style={styles.statIcon}>
          {icon}
        </View>
        <View style={styles.statInfo}>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
          {change !== undefined && (
            <View style={styles.changeContainer}>
              {change > 0 ? (
                <TrendingUp size={12} color="#10B981" />
              ) : (
                <TrendingDown size={12} color="#EF4444" />
              )}
              <Text style={[
                styles.changeText,
                { color: change > 0 ? '#10B981' : '#EF4444' }
              ]}>
                {Math.abs(change)}% {changeLabel}
              </Text>
            </View>
          )}
        </View>
      </View>
    </Card>
  );

  const renderSubjectCard = (subject: SubjectPerformance) => (
    <Card key={subject.subject} style={styles.subjectCard}>
      <View style={styles.subjectHeader}>
        <Text style={styles.subjectName}>{subject.subject}</Text>
        <View style={styles.subjectStats}>
          <Text style={styles.subjectScore}>{subject.score}%</Text>
          <View style={[
            styles.improvementBadge,
            { backgroundColor: subject.improvement > 0 ? '#10B981' : '#EF4444' }
          ]}>
            <Text style={styles.improvementText}>
              {subject.improvement > 0 ? '+' : ''}{subject.improvement}%
            </Text>
          </View>
        </View>
      </View>
      <ProgressBar
        progress={subject.score}
        height={8}
        progressColor={subject.score > 85 ? '#10B981' : subject.score > 70 ? '#F59E0B' : '#EF4444'}
      />
      <Text style={styles.studentCount}>{subject.studentsCount} students</Text>
    </Card>
  );

  const renderWeeklyChart = () => {
    const maxValue = Math.max(...mockWeeklyData.map(d => selectedMetric === 'students' ? d.students : d.lessons));
    
    return (
      <Card style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Weekly {selectedMetric === 'students' ? 'Active Students' : 'Lessons Completed'}</Text>
          <View style={styles.metricToggle}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                selectedMetric === 'students' && styles.activeToggle
              ]}
              onPress={() => setSelectedMetric('students')}
            >
              <Text style={[
                styles.toggleText,
                selectedMetric === 'students' && styles.activeToggleText
              ]}>Students</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                selectedMetric === 'lessons' && styles.activeToggle
              ]}
              onPress={() => setSelectedMetric('lessons')}
            >
              <Text style={[
                styles.toggleText,
                selectedMetric === 'lessons' && styles.activeToggleText
              ]}>Lessons</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.chart}>
          {mockWeeklyData.map((data, index) => {
            const value = selectedMetric === 'students' ? data.students : data.lessons;
            const height = (value / maxValue) * 120;
            
            return (
              <View key={data.day} style={styles.chartBar}>
                <View style={styles.barContainer}>
                  <View style={[
                    styles.bar,
                    {
                      height,
                      backgroundColor: selectedMetric === 'students' ? '#3B82F6' : '#10B981'
                    }
                  ]} />
                </View>
                <Text style={styles.barLabel}>{data.day}</Text>
                <Text style={styles.barValue}>{value}</Text>
              </View>
            );
          })}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Analytics Dashboard',
          headerStyle: { backgroundColor: '#F59E0B' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          headerRight: () => (
            <TouchableOpacity style={styles.exportButton}>
              <Download size={20} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {(['week', 'month', 'year'] as const).map(period => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.activePeriod
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period && styles.activePeriodText
              ]}>
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsGrid}>
          {renderStatCard(
            'Total Students',
            mockAnalytics.totalStudents.toLocaleString(),
            <Users size={24} color="#3B82F6" />,
            mockAnalytics.weeklyGrowth,
            'this week'
          )}
          {renderStatCard(
            'Active Students',
            mockAnalytics.activeStudents.toLocaleString(),
            <Target size={24} color="#10B981" />,
            5.2,
            'vs last week'
          )}
          {renderStatCard(
            'Avg Score',
            `${mockAnalytics.averageScore}%`,
            <Trophy size={24} color="#F59E0B" />,
            2.1,
            'improvement'
          )}
          {renderStatCard(
            'Engagement',
            `${mockAnalytics.engagementRate}%`,
            <Clock size={24} color="#8B5CF6" />,
            -1.5,
            'vs last week'
          )}
        </View>

        {/* Weekly Chart */}
        {renderWeeklyChart()}

        {/* Subject Performance */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Subject Performance</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.subjectsList}>
            {mockSubjectPerformance.map(renderSubjectCard)}
          </View>
        </Card>

        {/* Quick Insights */}
        <Card style={styles.insightsCard}>
          <Text style={styles.sectionTitle}>Quick Insights</Text>
          <View style={styles.insightsList}>
            <View style={styles.insight}>
              <View style={styles.insightIcon}>
                <TrendingUp size={16} color="#10B981" />
              </View>
              <Text style={styles.insightText}>
                Mathematics performance improved by 5.2% this week
              </Text>
            </View>
            <View style={styles.insight}>
              <View style={styles.insightIcon}>
                <Users size={16} color="#3B82F6" />
              </View>
              <Text style={styles.insightText}>
                156 new students joined this month
              </Text>
            </View>
            <View style={styles.insight}>
              <View style={styles.insightIcon}>
                <BookOpen size={16} color="#F59E0B" />
              </View>
              <Text style={styles.insightText}>
                Most popular lesson: &quot;Introduction to Algebra&quot;
              </Text>
            </View>
            <View style={styles.insight}>
              <View style={styles.insightIcon}>
                <Clock size={16} color="#EF4444" />
              </View>
              <Text style={styles.insightText}>
                Average study time decreased by 8 minutes
              </Text>
            </View>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  exportButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 8,
  },
  activePeriod: {
    backgroundColor: '#F59E0B',
  },
  periodText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activePeriodText: {
    color: '#FFFFFF',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  statIcon: {
    marginRight: 12,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 4,
  },
  chartCard: {
    marginBottom: 20,
    padding: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  metricToggle: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 2,
  },
  toggleButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  activeToggle: {
    backgroundColor: '#FFFFFF',
  },
  toggleText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeToggleText: {
    color: '#1F2937',
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 160,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
  },
  barContainer: {
    height: 120,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 24,
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  barValue: {
    fontSize: 10,
    color: '#1F2937',
    fontWeight: '600',
  },
  sectionCard: {
    marginBottom: 20,
    padding: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  viewAllText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  subjectsList: {
    gap: 12,
  },
  subjectCard: {
    padding: 16,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  subjectStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subjectScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  improvementBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  improvementText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  studentCount: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  insightsCard: {
    marginBottom: 20,
    padding: 16,
  },
  insightsList: {
    gap: 16,
  },
  insight: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  insightIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
});