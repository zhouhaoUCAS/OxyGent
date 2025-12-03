/**
 * 目标管理 Hook
 * 
 * 提供目标数据和操作的便捷访问
 */

import { useCallback, useEffect } from 'react';
import { useGoalStore } from '../store/goalStore';
import { useAuthStore } from '../store/authStore';
import { scheduleGoalReminder, cancelGoalNotifications } from '../lib/notifications';
import { hapticFeedback } from '../utils/helpers';

/**
 * 目标管理 Hook
 * @returns {Object} 目标状态和方法
 */
export const useGoals = () => {
  const { user } = useAuthStore();
  
  const {
    goals,
    todayCheckIns,
    stats,
    isLoading,
    isRefreshing,
    error,
    fetchGoals,
    refreshGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    checkIn,
    getGoalById,
    isTodayCompleted,
    getTodayProgress,
    getCheckInHistory,
    clearError,
  } = useGoalStore();
  
  // 初始加载目标
  useEffect(() => {
    if (user?.id) {
      fetchGoals(user.id);
    }
  }, [user?.id, fetchGoals]);
  
  /**
   * 刷新目标数据
   */
  const refresh = useCallback(async () => {
    if (user?.id) {
      await refreshGoals(user.id);
    }
  }, [user?.id, refreshGoals]);
  
  /**
   * 创建目标并设置提醒
   */
  const create = useCallback(async (goalData) => {
    if (!user?.id) {
      return { success: false, error: 'Not authenticated' };
    }
    
    const result = await createGoal({
      ...goalData,
      userId: user.id,
    });
    
    // 如果设置了提醒时间，调度通知
    if (result.success && result.goal?.reminderTime) {
      await scheduleGoalReminder(result.goal);
    }
    
    // 触觉反馈
    if (result.success) {
      hapticFeedback('success');
    }
    
    return result;
  }, [user?.id, createGoal]);
  
  /**
   * 更新目标
   */
  const update = useCallback(async (goalId, updates) => {
    const result = await updateGoal(goalId, updates);
    
    // 如果更新了提醒时间，重新调度通知
    if (result.success && updates.reminderTime !== undefined) {
      const goal = getGoalById(goalId);
      if (goal) {
        await cancelGoalNotifications(goalId);
        if (updates.reminderTime) {
          await scheduleGoalReminder({ ...goal, ...updates });
        }
      }
    }
    
    return result;
  }, [updateGoal, getGoalById]);
  
  /**
   * 删除目标
   */
  const remove = useCallback(async (goalId) => {
    // 取消相关通知
    await cancelGoalNotifications(goalId);
    
    const result = await deleteGoal(goalId);
    
    if (result.success) {
      hapticFeedback('medium');
    }
    
    return result;
  }, [deleteGoal]);
  
  /**
   * 打卡完成
   */
  const complete = useCallback(async (goalId, options = {}) => {
    if (!user?.id) {
      return { success: false, error: 'Not authenticated' };
    }
    
    const result = await checkIn(goalId, user.id, options);
    
    if (result.success) {
      // 打卡成功，触觉反馈
      hapticFeedback('success');
      
      // 如果创造了新记录，给予额外反馈
      if (result.isNewRecord) {
        hapticFeedback('heavy');
      }
    }
    
    return result;
  }, [user?.id, checkIn]);
  
  /**
   * 获取今日需要完成的目标
   */
  const getTodayGoals = useCallback(() => {
    // 筛选今日需要完成的目标（基于频率）
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    return goals.filter(goal => {
      if (!goal.isActive) return false;
      
      switch (goal.frequency) {
        case 'daily':
          return true;
        case 'weekly':
          // 假设周一为每周开始
          return dayOfWeek === 1;
        case 'monthly':
          // 每月1日
          return today.getDate() === 1;
        default:
          return true;
      }
    });
  }, [goals]);
  
  /**
   * 获取今日完成进度百分比
   */
  const getTodayCompletionRate = useCallback(() => {
    const todayGoals = getTodayGoals();
    if (todayGoals.length === 0) return 1;
    
    const completedCount = todayGoals.filter(g => isTodayCompleted(g.id)).length;
    return completedCount / todayGoals.length;
  }, [getTodayGoals, isTodayCompleted]);
  
  /**
   * 按分类分组目标
   */
  const getGoalsByCategory = useCallback(() => {
    const grouped = {};
    
    goals.forEach(goal => {
      const category = goal.categoryId || 'other';
      if (!grouped[category]) {
        grouped[category] = [];
      }
      grouped[category].push(goal);
    });
    
    return grouped;
  }, [goals]);
  
  return {
    // 状态
    goals,
    todayCheckIns,
    stats,
    isLoading,
    isRefreshing,
    error,
    
    // 方法
    refresh,
    create,
    update,
    remove,
    complete,
    getGoalById,
    isTodayCompleted,
    getTodayProgress,
    getCheckInHistory,
    getTodayGoals,
    getTodayCompletionRate,
    getGoalsByCategory,
    clearError,
  };
};