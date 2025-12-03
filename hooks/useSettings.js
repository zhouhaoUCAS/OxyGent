/**
 * 设置 Hook
 * 
 * 提供应用设置的访问和修改
 */

import { useEffect } from 'react';
import { useSettingsStore } from '../store/settingsStore';

/**
 * 设置 Hook
 * @returns {Object} 设置状态和方法
 */
export const useSettings = () => {
  const {
    themeMode,
    currentTheme,
    colors,
    hapticFeedback,
    notifications,
    language,
    isInitialized,
    initialize,
    setThemeMode,
    toggleTheme,
    setHapticFeedback,
    updateNotificationSettings,
    resetSettings,
    isDarkMode,
  } = useSettingsStore();
  
  // 初始化设置
  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [isInitialized, initialize]);
  
  return {
    // 状态
    themeMode,
    currentTheme,
    colors,
    hapticFeedback,
    notifications,
    language,
    isInitialized,
    isDarkMode: isDarkMode(),
    
    // 方法
    setThemeMode,
    toggleTheme,
    setHapticFeedback,
    updateNotificationSettings,
    resetSettings,
  };
};