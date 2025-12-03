/**
 * 应用根布局
 */

import React, { useEffect, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// 状态管理
import { useAuthStore } from '../store/authStore';
import { useSettingsStore } from '../store/settingsStore';
import { useCompanionStore } from '../store/companionStore';
import { LogBox, Alert } from 'react-native';
// 样式
import { Colors } from '../constants/colors';
import { TouchableOpacity } from 'react-native';

// 显示所有警告（开发时）
LogBox.ignoreAllLogs(false);


// 开发环境下给所有 TouchableOpacity 添加日志
if (__DEV__) {
  const originalRender = TouchableOpacity.render;
  if (originalRender) {
    TouchableOpacity.render = function(props, ref) {
      const wrappedOnPress = props.onPress ? async (...args) => {
        console.log('[Touch] pressed', props.testID || 'unknown');
        try {
          await props.onPress(...args);
        } catch (e) {
          console.error('[Touch] error:', e);
          Alert.alert('Error', e.message);
        }
      } : undefined;
      
      return originalRender({ ...props, onPress: wrappedOnPress }, ref);
    };
  }
}

// 捕获未处理的 Promise 错误
if (__DEV__) {
  const originalHandler = ErrorUtils.getGlobalHandler();
  ErrorUtils.setGlobalHandler((error, isFatal) => {
    console.error('Global Error:', error);
    Alert.alert(
      'Error',
      error?.message || String(error),
      [{ text: 'OK' }]
    );
    originalHandler(error, isFatal);
  });
}

// 保持闪屏显示，直到准备就绪
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // 加载自定义字体
  const [fontsLoaded] = useFonts({
    // 'CustomFont-Regular': require('../assets/fonts/CustomFont-Regular.ttf'),
  });
  
  // 全局状态初始化
  const initializeAuth = useAuthStore(state => state.initialize);
  const authInitialized = useAuthStore(state => state.isInitialized);
  
  const initializeSettings = useSettingsStore(state => state.initialize);
  const settingsInitialized = useSettingsStore(state => state.isInitialized);
  
  const initializeCompanion = useCompanionStore(state => state.initialize);
  const companionInitialized = useCompanionStore(state => state.isInitialized);
  
  // 初始化所有状态
  useEffect(() => {
    const initialize = async () => {
      try {
        await Promise.all([
          initializeAuth(),
          initializeSettings(),
          initializeCompanion(),
        ]);
      } catch (error) {
        console.error('Initialization error:', error);
      }
    };
    
    initialize();
  }, [initializeAuth, initializeSettings, initializeCompanion]);
  
  // 检查是否准备就绪
  const isReady = fontsLoaded && authInitialized && settingsInitialized && companionInitialized;
  
  // 隐藏闪屏
  useEffect(() => {
    if (isReady) {
      SplashScreen.hideAsync();
    }
  }, [isReady]);
  
  // 关键修改：始终渲染 Stack，但在未准备好时显示加载界面
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <View style={styles.container}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.background },
              animation: 'slide_from_right',
            }}
          >
            {/* index 页面 - 处理初始路由 */}
            <Stack.Screen
              name="index"
              options={{
                headerShown: false,
              }}
            />
            
            {/* 认证相关页面 */}
            <Stack.Screen
              name="(auth)"
              options={{
                headerShown: false,
              }}
            />
            
            {/* 主要标签页 */}
            <Stack.Screen
              name="(tabs)"
              options={{
                headerShown: false,
              }}
            />
            
            {/* 引导流程 */}
            <Stack.Screen
              name="(onboarding)"
              options={{
                headerShown: false,
                gestureEnabled: false,
              }}
            />
            
            {/* 目标详情模态框 */}
            <Stack.Screen
              name="goal/[id]"
              options={{
                presentation: 'modal',
                animation: 'slide_from_bottom',
              }}
            />
            
            {/* 创建目标页面 */}
            <Stack.Screen
              name="goal/create"
              options={{
                presentation: 'modal',
                animation: 'slide_from_bottom',
              }}
            />
            
            {/* 设置页面 */}
            <Stack.Screen
              name="settings"
              options={{
                animation: 'slide_from_right',
              }}
            />
          </Stack>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});