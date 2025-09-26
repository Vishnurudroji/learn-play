import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BookOpen,
  Search,
  Filter,
  Plus,
  Play,
  Edit3,
  Trash2,
  Clock,
  Users,
  Star,
  Download,
} from 'lucide-react-native';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useRouter } from "expo-router";

interface Content {
  id: string;
  title: string;
  subject: string;
  grade: string;
  type: 'lesson' | 'quiz' | 'game' | 'video';
  duration: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  rating: number;
  downloads: number;
  createdBy: string;
  createdAt: string;
  description: string;
  tags: string[];
}
const router = useRouter();

const mockContent: Content[] = [
  {
    id: '1',
    title: 'Introduction to Algebra',
    subject: 'Mathematics',
    grade: 'Grade 8',
    type: 'lesson',
    duration: 45,
    difficulty: 'medium',
    rating: 4.8,
    downloads: 1250,
    createdBy: 'John Smith',
    createdAt: '2024-01-15',
    description: 'Learn the basics of algebraic expressions and equations',
    tags: ['algebra', 'equations', 'variables'],
  },
  {
    id: '2',
    title: 'Photosynthesis Quiz',
    subject: 'Science',
    grade: 'Grade 7',
    type: 'quiz',
    duration: 20,
    difficulty: 'easy',
    rating: 4.5,
    downloads: 890,
    createdBy: 'Sarah Johnson',
    createdAt: '2024-02-01',
    description: 'Test your knowledge about plant photosynthesis',
    tags: ['biology', 'plants', 'photosynthesis'],
  },
  {
    id: '3',
    title: 'Grammar Adventure Game',
    subject: 'English',
    grade: 'Grade 6',
    type: 'game',
    duration: 30,
    difficulty: 'easy',
    rating: 4.9,
    downloads: 2100,
    createdBy: 'Emily Davis',
    createdAt: '2024-01-20',
    description: 'Interactive game to learn grammar rules',
    tags: ['grammar', 'interactive', 'fun'],
  },
  {
    id: '4',
    title: 'World War II Documentary',
    subject: 'History',
    grade: 'Grade 10',
    type: 'video',
    duration: 60,
    difficulty: 'hard',
    rating: 4.7,
    downloads: 750,
    createdBy: 'Mike Wilson',
    createdAt: '2024-01-10',
    description: 'Comprehensive overview of World War II events',
    tags: ['history', 'war', 'documentary'],
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'lesson':
      return <BookOpen size={20} color="#3B82F6" />;
    case 'quiz':
      return <Clock size={20} color="#F59E0B" />;
    case 'game':
      return <Play size={20} color="#10B981" />;
    case 'video':
      return <Play size={20} color="#EF4444" />;
    default:
      return <BookOpen size={20} color="#6B7280" />;
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return '#10B981';
    case 'medium':
      return '#F59E0B';
    case 'hard':
      return '#EF4444';
    default:
      return '#6B7280';
  }
};

export default function ContentLibraryScreen() {
  const [content, setContent] = useState<Content[]>(mockContent);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSubject = selectedSubject === 'all' || item.subject === selectedSubject;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    
    return matchesSearch && matchesSubject && matchesType;
  });

  const subjects = Array.from(new Set(content.map(item => item.subject)));
  const types = Array.from(new Set(content.map(item => item.type)));

  const renderContentCard = (item: Content) => (
    <Card key={item.id} style={styles.contentCard}>
      <View style={styles.contentHeader}>
        <View style={styles.contentInfo}>
          <View style={styles.titleRow}>
            {getTypeIcon(item.type)}
            <Text style={styles.contentTitle}>{item.title}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.subject}>{item.subject}</Text>
            <Text style={styles.grade}>• {item.grade}</Text>
            <Text style={styles.duration}>• {item.duration}min</Text>
          </View>
          <Text style={styles.description}>{item.description}</Text>
          
          <View style={styles.tagsContainer}>
            {item.tags.slice(0, 3).map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
          
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Star size={14} color="#F59E0B" />
              <Text style={styles.statText}>{item.rating}</Text>
            </View>
            <View style={styles.stat}>
              <Download size={14} color="#6B7280" />
              <Text style={styles.statText}>{item.downloads}</Text>
            </View>
            <View style={[
              styles.difficultyBadge,
              { backgroundColor: getDifficultyColor(item.difficulty) }
            ]}>
              <Text style={styles.difficultyText}>{item.difficulty}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.contentActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => console.log('Edit content:', item.id)}
          >
            <Edit3 size={18} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => console.log('Delete content:', item.id)}
          >
            <Trash2 size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.contentFooter}>
        <Text style={styles.createdBy}>Created by {item.createdBy}</Text>
        <Text style={styles.createdAt}>{item.createdAt}</Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Content Library',
          headerStyle: { backgroundColor: '#10B981' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search content..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9CA3AF"
          />
        </View>
        
        <View style={styles.filtersContainer}>
          <TouchableOpacity style={styles.filterButton}>
            <Filter size={16} color="#6B7280" />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.quickFilters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.quickFilter,
              selectedSubject === 'all' && styles.activeFilter
            ]}
            onPress={() => setSelectedSubject('all')}
          >
            <Text style={[
              styles.quickFilterText,
              selectedSubject === 'all' && styles.activeFilterText
            ]}>All Subjects</Text>
          </TouchableOpacity>
          
          {subjects.map(subject => (
            <TouchableOpacity
              key={subject}
              style={[
                styles.quickFilter,
                selectedSubject === subject && styles.activeFilter
              ]}
              onPress={() => setSelectedSubject(subject)}
            >
              <Text style={[
                styles.quickFilterText,
                selectedSubject === subject && styles.activeFilterText
              ]}>
                {subject}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.typeFilters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.typeFilter,
              selectedType === 'all' && styles.activeTypeFilter
            ]}
            onPress={() => setSelectedType('all')}
          >
            <Text style={[
              styles.typeFilterText,
              selectedType === 'all' && styles.activeTypeFilterText
            ]}>All Types</Text>
          </TouchableOpacity>
          
          {types.map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeFilter,
                selectedType === type && styles.activeTypeFilter
              ]}
              onPress={() => setSelectedType(type)}
            >
              <Text style={[
                styles.typeFilterText,
                selectedType === type && styles.activeTypeFilterText
              ]}>
                {type.charAt(0).toUpperCase() + type.slice(1)}s
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.contentStatsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{filteredContent.length}</Text>
            <Text style={styles.statLabel}>Total Items</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>
              {filteredContent.filter(c => c.type === 'lesson').length}
            </Text>
            <Text style={styles.statLabel}>Lessons</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>
              {filteredContent.filter(c => c.type === 'quiz').length}
            </Text>
            <Text style={styles.statLabel}>Quizzes</Text>
          </Card>
        </View>

        <View style={styles.contentList}>
          {filteredContent.map(renderContentCard)}
        </View>
      </ScrollView>

      <View style={styles.fab}>
        <Button
        title="Add Content"
        onPress={() => router.push("/add-content")}
        variant="success"
        icon={Plus}
        testId="add-content-btn"
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: '#1F2937',
  },
  filtersContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  filterText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  quickFilters: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  quickFilter: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
  },
  activeFilter: {
    backgroundColor: '#10B981',
  },
  quickFilterText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  typeFilters: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
  },
  typeFilter: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  activeTypeFilter: {
    backgroundColor: '#3B82F6',
    borderColor: '#3B82F6',
  },
  typeFilterText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeTypeFilterText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  contentStatsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  contentList: {
    gap: 16,
  },
  contentCard: {
    padding: 16,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  contentInfo: {
    flex: 1,
    marginRight: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  subject: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: '600',
  },
  grade: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  duration: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    color: '#6B7280',
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    marginLeft: 'auto',
  },
  difficultyText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  contentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
  },
  contentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  createdBy: {
    fontSize: 12,
    color: '#6B7280',
  },
  createdAt: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});