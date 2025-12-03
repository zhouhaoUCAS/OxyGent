/**
 * 认证相关 Hook
 * 
 * 提供用户认证状态和操作的便捷访问
 */

import { useCallback, useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';

/**
 * 认证 Hook
 * @returns {Object} 认证状态和方法
 */
export const useAuth = () => {
  const router = useRouter();
  const segments = useSegments();
  
  // 从 store 获取状态和方法
  const {
    user,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    initialize,
    signInWithEmail,
    signUpWithEmail,
    signOut,
    resetPassword,
    updateProfile,
    addPoints,
    clearError,
  } = useAuthStore();
  
  // 初始化认证状态
  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [isInitialized, initialize]);
  
  // 路由守卫：根据认证状态重定向
  useEffect(() => {
    if (!isInitialized) return;
    
    const inAuthGroup = segments[0] === '(auth)';
    const inOnboardingGroup = segments[0] === '(onboarding)';
    
    if (!isAuthenticated && !inAuthGroup) {
      // 未登录且不在认证页面，跳转到欢迎页
      router.replace('/welcome');
    } else if (isAuthenticated && inAuthGroup) {
      // 已登录但在认证页面，跳转到主页
      if (user?.onboardingCompleted) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(onboarding)/intro');
      }
    }
  }, [isAuthenticated, isInitialized, segments, user, router]);
  
  /**
   * 登录并处理导航
   */
  const login = useCallback(async (email, password) => {
    const result = await signInWithEmail(email, password);
    
    if (result.success) {
      // 登录成功后的导航由 useEffect 处理
    }
    
    return result;
  }, [signInWithEmail]);
  
  /**
   * 注册并处理导航
   */
  const register = useCallback(async (email, password, name) => {
    const result = await signUpWithEmail(email, password, name);
    
    if (result.success) {
      // 注册成功后跳转到引导页
      router.replace('/(onboarding)/intro');
    }
    
    return result;
  }, [signUpWithEmail, router]);
  
  /**
   * 退出登录并跳转
   */
  const logout = useCallback(async () => {
    const result = await signOut();
    
    if (result.success) {
      router.replace('/welcome');
    }
    
    return result;
  }, [signOut, router]);
  
  /**
   * 完成引导流程
   */
  const completeOnboarding = useCallback(async () => {
    const result = await updateProfile({ onboardingCompleted: true });
    
    if (result.success) {
      router.replace('/(tabs)');
    }
    
    return result;
  }, [updateProfile, router]);
  
  return {
    // 状态
    user,
    isAuthenticated,
    isLoading,
    isInitialized,
    error,
    
    // 方法
    login,
    register,
    logout,
    resetPassword,
    updateProfile,
    addPoints,
    completeOnboarding,
    clearError,
  };
};