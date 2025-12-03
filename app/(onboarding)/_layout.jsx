/**
 * 引导流程布局
 */

import React from 'react';
import { Stack } from 'expo-router';
import { Colors } from '../../constants/colors';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: Colors.background },
        animation: 'slide_from_right',
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="intro" />
      <Stack.Screen name="mbti-test" />
      <Stack.Screen name="select-companion" />
      <Stack.Screen name="first-goal" />
      <Stack.Screen name="complete" />
    </Stack>
  );
}