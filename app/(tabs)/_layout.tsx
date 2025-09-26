import { Tabs } from "expo-router";
import React from "react";
import { Home, BookOpen, Trophy, User } from "lucide-react-native";

export default function TabLayout() {
  const tabs = [
    { name: "home", title: "Dashboard", icon: Home },
    { name: "lessons", title: "Lessons", icon: BookOpen },
    { name: "progress", title: "Progress", icon: Trophy },
    { name: "profile", title: "Profile", icon: User },
  ];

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
