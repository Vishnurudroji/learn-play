import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, View } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface ActionButtonProps {
  title: string;
  subtitle?: string;
  onPress: () => void;
  icon: LucideIcon;
  variant?: 'default' | 'gradient' | 'success' | 'warning' | 'danger' | 'info';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  testId?: string;
}

const variantColors = {
  default: {
    background: '#FFFFFF',
    iconColor: '#4F46E5',
    titleColor: '#1F2937',
    subtitleColor: '#6B7280',
    gradient: ['#FFFFFF', '#FFFFFF'],
  },
  gradient: {
    background: '#4F46E5',
    iconColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    subtitleColor: '#E5E7EB',
    gradient: ['#667eea', '#764ba2'],
  },
  success: {
    background: '#10B981',
    iconColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    subtitleColor: '#D1FAE5',
    gradient: ['#10B981', '#059669'],
  },
  warning: {
    background: '#F59E0B',
    iconColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    subtitleColor: '#FEF3C7',
    gradient: ['#F59E0B', '#D97706'],
  },
  danger: {
    background: '#EF4444',
    iconColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    subtitleColor: '#FEE2E2',
    gradient: ['#EF4444', '#DC2626'],
  },
  info: {
    background: '#3B82F6',
    iconColor: '#FFFFFF',
    titleColor: '#FFFFFF',
    subtitleColor: '#DBEAFE',
    gradient: ['#3B82F6', '#2563EB'],
  },
};

export default function ActionButton({
  title,
  subtitle,
  onPress,
  icon: Icon,
  variant = 'default',
  size = 'medium',
  disabled = false,
  style,
  testId,
}: ActionButtonProps) {
  const colors = variantColors[variant];
  const iconSize = size === 'small' ? 24 : size === 'large' ? 40 : 32;
  
  const content = (
    <>
      <Icon size={iconSize} color={colors.iconColor} style={styles.icon} />
      <Text style={[
        styles.title,
        styles[`${size}Title`],
        { color: colors.titleColor }
      ]}>
        {title}
      </Text>
      {subtitle && (
        <Text style={[
          styles.subtitle,
          styles[`${size}Subtitle`],
          { color: colors.subtitleColor }
        ]}>
          {subtitle}
        </Text>
      )}
    </>
  );

  if (variant === 'gradient' || variant === 'success' || variant === 'warning' || variant === 'danger' || variant === 'info') {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          styles[size],
          disabled && styles.disabled,
          style,
        ]}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        testID={testId}
      >
        <LinearGradient
          colors={colors.gradient as [string, string, ...string[]]}
          style={styles.gradientContainer}
        >
          <View style={styles.contentContainer}>
            {content}
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[size],
        { backgroundColor: colors.background },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      testID={testId}
    >
      <View style={styles.contentContainer}>
        {content}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  gradientContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  small: {
    padding: 16,
    minHeight: 80,
    minWidth: 120,
  },
  medium: {
    padding: 20,
    minHeight: 100,
    minWidth: 140,
  },
  large: {
    padding: 24,
    minHeight: 120,
    minWidth: 160,
  },
  disabled: {
    opacity: 0.5,
  },
  icon: {
    marginBottom: 8,
  },
  title: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  smallTitle: {
    fontSize: 12,
  },
  mediumTitle: {
    fontSize: 14,
  },
  largeTitle: {
    fontSize: 16,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 16,
  },
  smallSubtitle: {
    fontSize: 10,
  },
  mediumSubtitle: {
    fontSize: 11,
  },
  largeSubtitle: {
    fontSize: 12,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});