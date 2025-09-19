import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  UserPlus,
  Search,
  Filter,
  Edit3,
  Trash2,
  Users,
  GraduationCap,
  Shield,
  Crown,
} from 'lucide-react-native';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin' | 'principal';
  status: 'active' | 'inactive';
  classId?: string;
  joinedAt: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@school.edu',
    role: 'teacher',
    status: 'active',
    joinedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@school.edu',
    role: 'student',
    status: 'active',
    classId: 'Class 10A',
    joinedAt: '2024-02-01',
  },
  {
    id: '3',
    name: 'Mike Wilson',
    email: 'mike.w@school.edu',
    role: 'admin',
    status: 'active',
    joinedAt: '2023-09-01',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@school.edu',
    role: 'student',
    status: 'inactive',
    classId: 'Class 9B',
    joinedAt: '2024-01-20',
  },
];

const getRoleIcon = (role: string) => {
  switch (role) {
    case 'student':
      return <GraduationCap size={20} color="#3B82F6" />;
    case 'teacher':
      return <Users size={20} color="#10B981" />;
    case 'admin':
      return <Shield size={20} color="#8B5CF6" />;
    case 'principal':
      return <Crown size={20} color="#F59E0B" />;
    default:
      return <Users size={20} color="#6B7280" />;
  }
};

const getRoleColor = (role: string) => {
  switch (role) {
    case 'student':
      return '#3B82F6';
    case 'teacher':
      return '#10B981';
    case 'admin':
      return '#8B5CF6';
    case 'principal':
      return '#F59E0B';
    default:
      return '#6B7280';
  }
};

export default function ManageUsersScreen() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleDeleteUser = (userId: string) => {
    Alert.alert(
      'Delete User',
      'Are you sure you want to delete this user?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setUsers(users.filter(user => user.id !== userId));
          },
        },
      ]
    );
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
  };

  const renderUserCard = (user: User) => (
    <Card key={user.id} style={styles.userCard}>
      <View style={styles.userHeader}>
        <View style={styles.userInfo}>
          <View style={styles.userNameRow}>
            {getRoleIcon(user.role)}
            <Text style={styles.userName}>{user.name}</Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: user.status === 'active' ? '#10B981' : '#EF4444' }
            ]}>
              <Text style={styles.statusText}>{user.status}</Text>
            </View>
          </View>
          <Text style={styles.userEmail}>{user.email}</Text>
          <View style={styles.userMeta}>
            <Text style={[
              styles.userRole,
              { color: getRoleColor(user.role) }
            ]}>
              {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
            </Text>
            {user.classId && (
              <Text style={styles.userClass}>• {user.classId}</Text>
            )}
            <Text style={styles.joinDate}>• Joined {user.joinedAt}</Text>
          </View>
        </View>
        <View style={styles.userActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => console.log('Edit user:', user.id)}
          >
            <Edit3 size={18} color="#6B7280" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.toggleButton]}
            onPress={() => handleToggleStatus(user.id)}
          >
            <Text style={[
              styles.toggleText,
              { color: user.status === 'active' ? '#EF4444' : '#10B981' }
            ]}>
              {user.status === 'active' ? 'Deactivate' : 'Activate'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={() => handleDeleteUser(user.id)}
          >
            <Trash2 size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Manage Users',
          headerStyle: { backgroundColor: '#8B5CF6' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#6B7280" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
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
              selectedRole === 'all' && styles.activeFilter
            ]}
            onPress={() => setSelectedRole('all')}
          >
            <Text style={[
              styles.quickFilterText,
              selectedRole === 'all' && styles.activeFilterText
            ]}>All Roles</Text>
          </TouchableOpacity>
          
          {['student', 'teacher', 'admin', 'principal'].map(role => (
            <TouchableOpacity
              key={role}
              style={[
                styles.quickFilter,
                selectedRole === role && styles.activeFilter
              ]}
              onPress={() => setSelectedRole(role)}
            >
              <Text style={[
                styles.quickFilterText,
                selectedRole === role && styles.activeFilterText
              ]}>
                {role.charAt(0).toUpperCase() + role.slice(1)}s
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>{filteredUsers.length}</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>
              {filteredUsers.filter(u => u.status === 'active').length}
            </Text>
            <Text style={styles.statLabel}>Active</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statNumber}>
              {filteredUsers.filter(u => u.role === 'student').length}
            </Text>
            <Text style={styles.statLabel}>Students</Text>
          </Card>
        </View>

        <View style={styles.usersList}>
          {filteredUsers.map(renderUserCard)}
        </View>
      </ScrollView>

      <View style={styles.fab}>
        <Button
          title="Add User"
          onPress={() => console.log('Add new user')}
          variant="success"
          icon={UserPlus}
          testId="add-user-btn"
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
    backgroundColor: '#8B5CF6',
  },
  quickFilterText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsRow: {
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
  usersList: {
    gap: 12,
  },
  userCard: {
    padding: 16,
  },
  userHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  userInfo: {
    flex: 1,
    marginRight: 12,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 8,
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  userEmail: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  userMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  userRole: {
    fontSize: 12,
    fontWeight: '600',
  },
  userClass: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  joinDate: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  userActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  toggleButton: {
    paddingHorizontal: 12,
  },
  toggleText: {
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
});