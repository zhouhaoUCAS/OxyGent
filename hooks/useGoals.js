import { useCallback, useEffect, useMemo } from 'react';
import { useGoalStore } from '../store/goalStore';
import { useAuthStore } from '../store/authStore';
import { scheduleGoalReminder, cancelGoalNotifications } from '../lib/notifications';
import { hapticFeedback } from '../utils/helpers';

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
    
    if (result.success && result.goal?.reminderTime) {
      await scheduleGoalReminder(result.goal);
    }
    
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
    console.log('[useGoals] remove 开始，目标 ID:', goalId);

    await cancelGoalNotifications(goalId);
    console.log('[useGoals] 通知已取消');

    const result = await deleteGoal(goalId);
    console.log('[useGoals] deleteGoal 结果:', result);

    if (result.success) {
      hapticFeedback('medium');
      console.log('[useGoals] 删除成功');
    } else {
      console.error('[useGoals] 删除失败:', result.error);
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
      hapticFeedback('success');
      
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
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    return goals.filter(goal => {
      if (!goal.isActive) return false;
      
      switch (goal.frequency) {
        case 'daily':
          return true;
        case 'weekly':
          return dayOfWeek === 1;
        case 'monthly':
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
  
  /**
   * 计算今日进度数据（供首页使用）
   */
  const todayProgress = useMemo(() => {
    const todayGoals = getTodayGoals();
    const total = todayGoals.length;
    const completed = todayGoals.filter(g => isTodayCompleted(g.id)).length;
    
    // 计算每个目标的进度
    const byGoal = {};
    todayGoals.forEach(goal => {
      byGoal[goal.id] = getTodayProgress(goal.id);
    });
    
    // 获取最大连续天数
    const streak = stats?.currentStreak || 0;
    
    return {
      total,
      completed,
      streak,
      byGoal,
    };
  }, [goals, todayCheckIns, stats, getTodayGoals, isTodayCompleted, getTodayProgress]);
  
  return {
    // 状态
    goals,
    todayCheckIns,
    todayProgress,  // 添加这个！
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
    checkIn: complete,  // 添加别名，首页用的是 checkIn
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