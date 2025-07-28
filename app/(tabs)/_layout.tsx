import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: '#3B3F49',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            shadowColor: '#000',
            shadowOffset: {
              width: 0,
              height: -2,
            },
            shadowOpacity: 0.25,
            shadowRadius: 16,
            elevation: 10,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            paddingHorizontal: 20, // Reduced for better distribution of 5 tabs
            paddingVertical: 16,
          },
          default: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            elevation: 10,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            paddingHorizontal: 20, // Reduced for better distribution of 5 tabs
            paddingVertical: 16,
          },
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name="home" 
              size={24} 
              color={focused ? Colors.primary : '#3B3F49'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="auto-donate"
        options={{
          title: 'Auto Donate',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name="refresh" 
              size={24} 
              color={focused ? Colors.primary : '#3B3F49'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="round-up"
        options={{
          title: 'Round up',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name="card" 
              size={24} 
              color={focused ? Colors.primary : '#3B3F49'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="portfolio"
        options={{
          title: 'Portfolio',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name="pie-chart" 
              size={24} 
              color={focused ? Colors.primary : '#3B3F49'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name="person" 
              size={24} 
              color={focused ? Colors.primary : '#3B3F49'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null, // This hides the tab from the tab bar
        }}
      />
    </Tabs>
  );
}
