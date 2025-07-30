import { Tabs } from 'expo-router';
import React from 'react';
import { Image, Platform } from 'react-native';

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
            paddingHorizontal: 16,
            paddingVertical: 16,
            height: 80,
          },
          default: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 0,
            elevation: 10,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            paddingHorizontal: 32,
            paddingVertical: 16,
            height: 80,
          },
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={require('@/assets/images/home.png')} 
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? Colors.primary : '#8C9099'
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="auto-donate"
        options={{
          title: 'Auto Donate',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={require('@/assets/images/auto-donate.png')} 
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? Colors.primary : '#8C9099'
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="round-up"
        options={{
          title: 'Round up',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={require('@/assets/images/round-up.png')} 
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? Colors.primary : '#8C9099'
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="portfolio"
        options={{
          title: 'Portfolio',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={require('@/assets/images/portfolio.png')} 
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? Colors.primary : '#8C9099'
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Image 
              source={require('@/assets/images/profile.png')} 
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? Colors.primary : '#8C9099'
              }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
