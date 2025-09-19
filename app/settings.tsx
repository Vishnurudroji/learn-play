import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Cog,
  Bell,
  Shield,
  Database,
  Palette,
  Globe,
  Download,
  Upload,
  Trash2,
  RefreshCw,
  ChevronRight,
  Moon,
  Sun,
  Volume2,
  Wifi,
} from 'lucide-react-native';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  type: 'toggle' | 'action' | 'navigation';
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
  destructive?: boolean;
}

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  const handleExportData = () => {
    Alert.alert(
      'Export Data',
      'This will export all school data to a file. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Export', onPress: () => console.log('Exporting data...') },
      ]
    );
  };

  const handleImportData = () => {
    Alert.alert(
      'Import Data',
      'This will import data from a file. Existing data may be overwritten. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Import', onPress: () => console.log('Importing data...') },
      ]
    );
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'This will permanently delete all data. This action cannot be undone. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => console.log('Resetting data...'),
        },
      ]
    );
  };

  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          id: 'dark-mode',
          title: 'Dark Mode',
          subtitle: 'Switch between light and dark themes',
          icon: darkMode ? <Moon size={20} color="#6B7280" /> : <Sun size={20} color="#6B7280" />,
          type: 'toggle' as const,
          value: darkMode,
          onToggle: setDarkMode,
        },
        {
          id: 'theme',
          title: 'Theme Colors',
          subtitle: 'Customize app colors',
          icon: <Palette size={20} color="#6B7280" />,
          type: 'navigation' as const,
          onPress: () => console.log('Open theme settings'),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          id: 'notifications',
          title: 'Push Notifications',
          subtitle: 'Receive updates and reminders',
          icon: <Bell size={20} color="#6B7280" />,
          type: 'toggle' as const,
          value: notifications,
          onToggle: setNotifications,
        },
        {
          id: 'sound',
          title: 'Sound Effects',
          subtitle: 'Play sounds for interactions',
          icon: <Volume2 size={20} color="#6B7280" />,
          type: 'toggle' as const,
          value: soundEnabled,
          onToggle: setSoundEnabled,
        },
      ],
    },
    {
      title: 'Data & Sync',
      items: [
        {
          id: 'offline-mode',
          title: 'Offline Mode',
          subtitle: 'Work without internet connection',
          icon: <Wifi size={20} color="#6B7280" />,
          type: 'toggle' as const,
          value: offlineMode,
          onToggle: setOfflineMode,
        },
        {
          id: 'auto-sync',
          title: 'Auto Sync',
          subtitle: 'Automatically sync when online',
          icon: <RefreshCw size={20} color="#6B7280" />,
          type: 'toggle' as const,
          value: autoSync,
          onToggle: setAutoSync,
        },
        {
          id: 'export-data',
          title: 'Export Data',
          subtitle: 'Download all school data',
          icon: <Download size={20} color="#6B7280" />,
          type: 'action' as const,
          onPress: handleExportData,
        },
        {
          id: 'import-data',
          title: 'Import Data',
          subtitle: 'Upload data from file',
          icon: <Upload size={20} color="#6B7280" />,
          type: 'action' as const,
          onPress: handleImportData,
        },
      ],
    },
    {
      title: 'System',
      items: [
        {
          id: 'language',
          title: 'Language',
          subtitle: 'English (US)',
          icon: <Globe size={20} color="#6B7280" />,
          type: 'navigation' as const,
          onPress: () => console.log('Open language settings'),
        },
        {
          id: 'security',
          title: 'Security Settings',
          subtitle: 'Manage access and permissions',
          icon: <Shield size={20} color="#6B7280" />,
          type: 'navigation' as const,
          onPress: () => console.log('Open security settings'),
        },
        {
          id: 'database',
          title: 'Database Management',
          subtitle: 'Optimize and maintain data',
          icon: <Database size={20} color="#6B7280" />,
          type: 'navigation' as const,
          onPress: () => console.log('Open database settings'),
        },
      ],
    },
    {
      title: 'Danger Zone',
      items: [
        {
          id: 'reset-data',
          title: 'Reset All Data',
          subtitle: 'Permanently delete all data',
          icon: <Trash2 size={20} color="#EF4444" />,
          type: 'action' as const,
          onPress: handleResetData,
          destructive: true,
        },
      ],
    },
  ];

  const renderSettingItem = (item: SettingItem) => {
    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.settingItem,
          item.destructive && styles.destructiveItem
        ]}
        onPress={item.onPress}
        disabled={item.type === 'toggle'}
      >
        <View style={styles.settingLeft}>
          <View style={[
            styles.settingIcon,
            item.destructive && styles.destructiveIcon
          ]}>
            {item.icon}
          </View>
          <View style={styles.settingInfo}>
            <Text style={[
              styles.settingTitle,
              item.destructive && styles.destructiveText
            ]}>
              {item.title}
            </Text>
            {item.subtitle && (
              <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
            )}
          </View>
        </View>
        
        <View style={styles.settingRight}>
          {item.type === 'toggle' && (
            <Switch
              value={item.value}
              onValueChange={item.onToggle}
              trackColor={{ false: '#E5E7EB', true: '#10B981' }}
              thumbColor={item.value ? '#FFFFFF' : '#FFFFFF'}
            />
          )}
          {item.type === 'navigation' && (
            <ChevronRight size={20} color="#9CA3AF" />
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Settings',
          headerStyle: { backgroundColor: '#6B7280' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* System Status */}
        <Card style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <Cog size={24} color="#10B981" />
            <Text style={styles.statusTitle}>System Status</Text>
          </View>
          <View style={styles.statusGrid}>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Version</Text>
              <Text style={styles.statusValue}>v2.1.0</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Last Sync</Text>
              <Text style={styles.statusValue}>2 min ago</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Storage</Text>
              <Text style={styles.statusValue}>2.4 GB</Text>
            </View>
            <View style={styles.statusItem}>
              <Text style={styles.statusLabel}>Users</Text>
              <Text style={styles.statusValue}>1,295</Text>
            </View>
          </View>
        </Card>

        {/* Settings Sections */}
        {settingSections.map((section, index) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card style={styles.sectionCard}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  {renderSettingItem(item)}
                  {itemIndex < section.items.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </View>
              ))}
            </Card>
          </View>
        ))}

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Button
            title="Sync Now"
            onPress={() => console.log('Manual sync')}
            variant="primary"
            icon={RefreshCw}
            style={styles.actionButton}
            testId="sync-now-btn"
          />
          <Button
            title="Check Updates"
            onPress={() => console.log('Check for updates')}
            variant="success"
            icon={Download}
            style={styles.actionButton}
            testId="check-updates-btn"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statusCard: {
    padding: 16,
    marginBottom: 24,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginLeft: 8,
  },
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  statusItem: {
    flex: 1,
    minWidth: '40%',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  destructiveItem: {
    backgroundColor: '#FEF2F2',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  destructiveIcon: {
    backgroundColor: '#FEE2E2',
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 2,
  },
  destructiveText: {
    color: '#EF4444',
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  settingRight: {
    marginLeft: 12,
  },
  separator: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 68,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
  },
});