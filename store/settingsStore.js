/**
 * 设置状态管理
 * 
 * 管理用户偏好设置、主题、通知等配置
 */

import { create } from 'zustand';
import { Appearance } from 'react-native';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { Colors, DarkColors } from '../constants/colors';

/**
 * @typedef {'light'|'dark'|'system'} ThemeMode
 */

/**
 * @typedef {Object} NotificationSettings
 * @property {boolean} enabled - 是否启用通知
 * @property {boolean} goalReminders - 目标提醒
 * @property {boolean} dailyMotivation - 每日激励
 * @property {boolean} streakAlerts - 连续打卡提醒
 * @property {boolean} weeklyReport - 周报
 */

/**
 * @typedef {Object} Settings
 * @property {ThemeMode} themeMode - 主题模式
 * @property {boolean} hapticFeedback - 触觉反馈
 * @property {NotificationSettings} notifications - 通知设置
 * @property {string} language - 语言
 */

// 默认设置
const defaultSettings = {
  themeMode: 'system',
  hapticFeedback: true,
  notifications: {
    enabled: true,
    goalReminders: true,
    dailyMotivation: true,
    streakAlerts: true,
    weeklyReport: false,
  },
  language: 'zh-CN',
};

export const useSettingsStore = create((set, get) => ({
  // ==================== 状态 ====================
  
  /** @type {ThemeMode} 主题模式 */
  themeMode: 'system',
  
  /** @type {'light'|'dark'} 当前实际主题 */
  currentTheme: Appearance.getColorScheme() || 'light',
  
  /** @type {Object} 当前主题色值 */
  colors: Colors,
  
  /** @type {boolean} 是否启用触觉反馈 */
  hapticFeedback: true,
  
  /** @type {NotificationSettings} 通知设置 */
  notifications: defaultSettings.notifications,
  
  /** @type {string} 语言 */
  language: 'zh-CN',
  
  /** @type {boolean} 是否已初始化 */
  isInitialized: false,
  
  // ==================== Actions ====================
  
  /**
   * 初始化设置
   * 从本地存储加载用户设置
   */
  initialize: async () => {
    try {
      // 加载主题设置
      const savedThemeMode = await storage.get(STORAGE_KEYS.THEME_MODE);
      const themeMode = savedThemeMode || 'system';
      
      // 加载通知设置
      const savedNotifications = await storage.get(
        STORAGE_KEYS.NOTIFICATION_SETTINGS
      );
      const notifications = savedNotifications || defaultSettings.notifications;
      
      // 计算当前实际主题
      const currentTheme = resolveTheme(themeMode);
      
      set({
        themeMode,
        currentTheme,
        colors: currentTheme === 'dark' ? DarkColors : Colors,
        notifications,
        isInitialized: true,
      });
      
      // 监听系统主题变化
      Appearance.addChangeListener(({ colorScheme }) => {
        const { themeMode } = get();
        if (themeMode === 'system') {
          const newTheme = colorScheme || 'light';
          set({
            currentTheme: newTheme,
            colors: newTheme === 'dark' ? DarkColors : Colors,
          });
        }
      });
    } catch (error) {
      console.error('Initialize settings error:', error);
      set({ isInitialized: true });
    }
  },
  
  /**
   * 设置主题模式
   * @param {ThemeMode} mode - 主题模式
   */
  setThemeMode: async (mode) => {
    try {
      await storage.set(STORAGE_KEYS.THEME_MODE, mode);
      
      const currentTheme = resolveTheme(mode);
      
      set({
        themeMode: mode,
        currentTheme,
        colors: currentTheme === 'dark' ? DarkColors : Colors,
      });
    } catch (error) {
      console.error('Set theme mode error:', error);
    }
  },
  
  /**
   * 切换主题
   * 在浅色和深色之间切换
   */
  toggleTheme: async () => {
    const { currentTheme } = get();
    const newMode = currentTheme === 'light' ? 'dark' : 'light';
    await get().setThemeMode(newMode);
  },
  
  /**
   * 设置触觉反馈
   * @param {boolean} enabled - 是否启用
   */
  setHapticFeedback: (enabled) => {
    set({ hapticFeedback: enabled });
  },
  
  /**
   * 更新通知设置
   * @param {Partial<NotificationSettings>} updates - 更新内容
   */
  updateNotificationSettings: async (updates) => {
    const { notifications } = get();
    const newSettings = { ...notifications, ...updates };
    
    try {
      await storage.set(STORAGE_KEYS.NOTIFICATION_SETTINGS, newSettings);
      set({ notifications: newSettings });
    } catch (error) {
      console.error('Update notification settings error:', error);
    }
  },
  
  /**
   * 重置所有设置为默认值
   */
  resetSettings: async () => {
    try {
      await storage.remove(STORAGE_KEYS.THEME_MODE);
      await storage.remove(STORAGE_KEYS.NOTIFICATION_SETTINGS);
      
      const currentTheme = resolveTheme('system');
      
      set({
        themeMode: 'system',
        currentTheme,
        colors: currentTheme === 'dark' ? DarkColors : Colors,
        hapticFeedback: true,
        notifications: defaultSettings.notifications,
      });
    } catch (error) {
      console.error('Reset settings error:', error);
    }
  },
  
  /**
   * 获取当前是否为深色主题
   * @returns {boolean}
   */
  isDarkMode: () => get().currentTheme === 'dark',
}));

// ==================== 辅助函数 ====================

/**
 * 根据主题模式解析实际主题
 * @param {ThemeMode} mode - 主题模式
 * @returns {'light'|'dark'} 实际主题
 */
const resolveTheme = (mode) => {
  if (mode === 'system') {
    return Appearance.getColorScheme() || 'light';
  }
  return mode;
};