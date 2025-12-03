/**
 * 推送通知服务
 * 
 * 功能说明：
 * - 配置和注册推送通知
 * - 处理本地通知
 * - 管理通知权限
 * - 调度提醒通知
 */

import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { supabase } from './supabase';

// 配置通知处理方式
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    // 是否显示通知提醒
    shouldShowAlert: true,
    // 是否播放声音
    shouldPlaySound: true,
    // 是否显示角标
    shouldSetBadge: true,
  }),
});

/**
 * 注册推送通知并获取 token
 * @returns {Promise<string|null>} 推送 token
 */
export const registerForPushNotifications = async () => {
  // 检查是否是真机（模拟器不支持推送）
  if (!Device.isDevice) {
    console.log('Push notifications require a physical device');
    return null;
  }
  
  try {
    // 检查现有权限
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    
    // 如果没有权限，请求权限
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    
    // 权限被拒绝
    if (finalStatus !== 'granted') {
      console.log('Push notification permission denied');
      return null;
    }
    
    // 获取推送 token
    const { data: tokenData } = await Notifications.getExpoPushTokenAsync({
      projectId: process.env.EXPO_PUBLIC_PROJECT_ID,
    });
    
    const token = tokenData;
    
    // Android 需要设置通知渠道
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#6366F1',
      });
      
      // 创建提醒专用渠道
      await Notifications.setNotificationChannelAsync('reminders', {
        name: '目标提醒',
        description: '目标打卡提醒通知',
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#6366F1',
      });
    }
    
    return token;
  } catch (error) {
    console.error('Register push notification error:', error);
    return null;
  }
};

/**
 * 保存推送 token 到服务器
 * @param {string} userId - 用户 ID
 * @param {string} token - 推送 token
 */
export const savePushToken = async (userId, token) => {
  if (!userId || !token) return;
  
  try {
    const { error } = await supabase
      .from('push_tokens')
      .upsert({
        user_id: userId,
        token,
        platform: Platform.OS,
        updated_at: new Date().toISOString(),
      }, {
        onConflict: 'user_id',
      });
    
    if (error) throw error;
  } catch (error) {
    console.error('Save push token error:', error);
  }
};

/**
 * 调度本地提醒通知
 * @param {Object} options - 通知配置
 * @param {string} options.id - 通知唯一标识
 * @param {string} options.title - 通知标题
 * @param {string} options.body - 通知内容
 * @param {Date} options.triggerDate - 触发时间
 * @param {Object} options.data - 附加数据
 * @param {boolean} options.repeat - 是否重复（每天）
 * @returns {Promise<string>} 通知 ID
 */
export const scheduleNotification = async (options) => {
  const {
    id,
    title,
    body,
    triggerDate,
    data = {},
    repeat = false,
  } = options;
  
  // 如果已存在相同 ID 的通知，先取消
  if (id) {
    await cancelNotification(id);
  }
  
  // 计算触发时间
  const trigger = repeat
    ? {
        hour: triggerDate.getHours(),
        minute: triggerDate.getMinutes(),
        repeats: true,
      }
    : triggerDate;
  
  try {
    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { ...data, notificationId: id },
        sound: true,
        badge: 1,
      },
      trigger,
      identifier: id,
    });
    
    return notificationId;
  } catch (error) {
    console.error('Schedule notification error:', error);
    throw error;
  }
};

/**
 * 调度目标提醒
 * @param {Object} goal - 目标信息
 * @param {string} goal.id - 目标 ID
 * @param {string} goal.name - 目标名称
 * @param {string} goal.reminderTime - 提醒时间 (HH:mm)
 */
export const scheduleGoalReminder = async (goal) => {
  const { id, name, reminderTime } = goal;
  
  if (!reminderTime) return;
  
  // 解析提醒时间
  const [hours, minutes] = reminderTime.split(':').map(Number);
  
  // 创建触发时间
  const triggerDate = new Date();
  triggerDate.setHours(hours, minutes, 0, 0);
  
  // 如果时间已过，设置为明天
  if (triggerDate <= new Date()) {
    triggerDate.setDate(triggerDate.getDate() + 1);
  }
  
  await scheduleNotification({
    id: `goal-reminder-${id}`,
    title: '目标提醒 ⏰',
    body: `是时候完成今天的「${name}」了！`,
    triggerDate,
    data: { type: 'goal_reminder', goalId: id },
    repeat: true,
  });
};

/**
 * 取消指定通知
 * @param {string} notificationId - 通知 ID
 */
export const cancelNotification = async (notificationId) => {
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch (error) {
    console.error('Cancel notification error:', error);
  }
};

/**
 * 取消目标相关的所有通知
 * @param {string} goalId - 目标 ID
 */
export const cancelGoalNotifications = async (goalId) => {
  await cancelNotification(`goal-reminder-${goalId}`);
};

/**
 * 取消所有已调度的通知
 */
export const cancelAllNotifications = async () => {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Cancel all notifications error:', error);
  }
};

/**
 * 获取所有已调度的通知
 * @returns {Promise<Array>} 通知列表
 */
export const getScheduledNotifications = async () => {
  try {
    return await Notifications.getAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Get scheduled notifications error:', error);
    return [];
  }
};

/**
 * 发送即时本地通知
 * @param {Object} options - 通知配置
 * @param {string} options.title - 通知标题
 * @param {string} options.body - 通知内容
 * @param {Object} options.data - 附加数据
 */
export const sendLocalNotification = async ({ title, body, data = {} }) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data,
        sound: true,
      },
      trigger: null, // 立即发送
    });
  } catch (error) {
    console.error('Send local notification error:', error);
  }
};

/**
 * 添加通知接收监听器
 * @param {Function} callback - 回调函数
 * @returns {Object} 订阅对象
 */
export const addNotificationReceivedListener = (callback) => {
  return Notifications.addNotificationReceivedListener(callback);
};

/**
 * 添加通知响应监听器（用户点击通知时触发）
 * @param {Function} callback - 回调函数
 * @returns {Object} 订阅对象
 */
export const addNotificationResponseListener = (callback) => {
  return Notifications.addNotificationResponseReceivedListener(callback);
};

/**
 * 清除应用角标
 */
export const clearBadge = async () => {
  try {
    await Notifications.setBadgeCountAsync(0);
  } catch (error) {
    console.error('Clear badge error:', error);
  }
};

export default {
  registerForPushNotifications,
  savePushToken,
  scheduleNotification,
  scheduleGoalReminder,
  cancelNotification,
  cancelGoalNotifications,
  cancelAllNotifications,
  getScheduledNotifications,
  sendLocalNotification,
  addNotificationReceivedListener,
  addNotificationResponseListener,
  clearBadge,
};