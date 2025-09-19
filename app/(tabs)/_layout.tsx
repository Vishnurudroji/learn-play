import { Tabs } from "expo-router";
import React from "react";
import { 
  Home, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings,
  Trophy,
  Target,
  User,
} from "lucide-react-native";
import { useAuth } from "@/hooks/auth-store";

export default function TabLayout() {
  const { user } = useAuth();

  const getTabsForRole = () => {
    switch (user?.role) {
      case 'student':
        return [
          {
            name: "home",
            title: "Dashboard",
            icon: Home,
          },
          {
            name: "lessons",
            title: "Lessons",
            icon: BookOpen,
          },
          {
            name: "progress",
            title: "Progress",
            icon: Trophy,
          },
          {
            name: "profile",
            title: "Profile",
            icon: User,
          },
        ];
      case 'teacher':
        return [
          {
            name: "home",
            title: "Dashboard",
            icon: Home,
          },
          {
            name: "lessons",
            title: "Lessons",
            icon: BookOpen,
          },
          {
            name: "students",
            title: "Students",
            icon: Users,
          },
          {
            name: "analytics",
            title: "Analytics",
            icon: BarChart3,
          },
        ];
      case 'admin':
        return [
          {
            name: "home",
            title: "Dashboard",
            icon: Home,
          },
          {
            name: "users",
            title: "Users",
            icon: Users,
          },
          {
            name: "content",
            title: "Content",
            icon: BookOpen,
          },
          {
            name: "settings",
            title: "Settings",
            icon: Settings,
          },
        ];
      case 'principal':
        return [
          {
            name: "home",
            title: "Dashboard",
            icon: Home,
          },
          {
            name: "analytics",
            title: "Analytics",
            icon: BarChart3,
          },
          {
            name: "performance",
            title: "Performance",
            icon: Target,
          },
          {
            name: "reports",
            title: "Reports",
            icon: BookOpen,
          },
        ];
      default:
        return [
          {
            name: "home",
            title: "Dashboard",
            icon: Home,
          },
        ];
    }
  };

  const tabs = getTabsForRole();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4F46E5",
        tabBarInactiveTintColor: "#9CA3AF",
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#E5E7EB",
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      {tabs.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ color, size }) => (
              <tab.icon color={color} size={size || 24} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}