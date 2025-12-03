/**
 * 应用入口页面
 */

import { useEffect } from 'react';
import { useRouter, useRootNavigationState } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { Colors } from '../constants/colors';

export default function Index() {
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const { isAuthenticated, isInitialized, user } = useAuthStore();
  
  useEffect(() => {
    // 确保导航状态已准备好
    if (!navigationState?.key) return;
    
    // 确保认证状态已初始化
    if (!isInitialized) return;
    
    // 根据状态进行路由跳转
    if (!isAuthenticated) {
      router.replace('/welcome');
    } else if (!user?.onboardingCompleted) {
      router.replace('/(onboarding)/intro');
    } else {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isInitialized, user, navigationState?.key]);
  
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Colors.primary[500]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});