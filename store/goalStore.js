/**
 * 目标状态管理
 * 
 * 管理用户的所有目标、打卡记录、进度统计等
 */

import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { getStartOfDay, isToday, isSameDay, addDays } from '../utils/date';

/**
 * @typedef {Object} Goal
 * @property {string} id - 目标 ID
 * @property {string} userId - 用户 ID
 * @property {string} name - 目标名称
 * @property {string} description - 目标描述
 * @property {string} categoryId - 分类 ID
 * @property {string} frequency - 频率类型 (daily/weekly/monthly)
 * @property {number} targetCount - 目标次数
 * @property {string|null} reminderTime - 提醒时间
 * @property {string} color - 颜色
 * @property {string} icon - 图标
 * @property {number} currentStreak - 当前连续天数
 * @property {number} longestStreak - 最长连续天数
 * @property {number} totalCompletions - 总完成次数
 * @property {boolean} isActive - 是否激活
 * @property {string} createdAt - 创建时间
 * @property {string} updatedAt - 更新时间
 */

/**
 * @typedef {Object} CheckIn
 * @property {string} id - 打卡 ID
 * @property {string} goalId - 目标 ID
 * @property {string} userId - 用户 ID
 * @property {string} date - 打卡日期
 * @property {number} count - 完成次数
 * @property {string|null} note - 备注
 * @property {string} createdAt - 创建时间
 */

export const useGoalStore = create((set, get) => ({
  // ==================== 状态 ====================
  goals: [],
  todayCheckIns: [],
  isLoading: false,
  isRefreshing: false,
  error: null,
  
  // 统计数据
  stats: {
    totalGoals: 0,
    activeGoals: 0,
    todayCompleted: 0,
    currentStreak: 0,
    weeklyProgress: [],
  },
  
  // ==================== Actions ====================
  
  /**
   * 获取用户的所有目标
   * @param {string} userId - 用户 ID
   */
  fetchGoals: async (userId) => {
    set({ isLoading: true, error: null });
    
    try {
      // 获取目标列表
      const { data: goals, error } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', userId)
        .eq('is_active', true)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      // 转换字段名（数据库下划线 -> 前端驼峰）
      const formattedGoals = goals.map(formatGoalFromDB);
      
      // 获取今日打卡记录
      const today = getStartOfDay().toISOString().split('T')[0];
      const { data: checkIns } = await supabase
        .from('check_ins')
        .select('*')
        .eq('user_id', userId)
        .eq('date', today);
      
      const formattedCheckIns = (checkIns || []).map(formatCheckInFromDB);
      
      // 计算统计数据
      const stats = calculateStats(formattedGoals, formattedCheckIns);
      
      set({
        goals: formattedGoals,
        todayCheckIns: formattedCheckIns,
        stats,
        isLoading: false,
      });
    } catch (error) {
      console.error('Fetch goals error:', error);
      set({ isLoading: false, error: error.message });
    }
  },
  
  /**
   * 刷新目标数据（下拉刷新）
   * @param {string} userId - 用户 ID
   */
  refreshGoals: async (userId) => {
    set({ isRefreshing: true });
    await get().fetchGoals(userId);
    set({ isRefreshing: false });
  },
  
  /**
   * 创建新目标
   * @param {Partial<Goal>} goalData - 目标数据
   * @returns {Promise<{success: boolean, goal?: Goal, error?: string}>}
   */
  createGoal: async (goalData) => {
    set({ isLoading: true, error: null });
    
    try {
      const dbData = {
        user_id: goalData.userId,
        name: goalData.name,
        description: goalData.description || '',
        category_id: goalData.categoryId,
        frequency: goalData.frequency || 'daily',
        target_count: goalData.targetCount || 1,
        reminder_time: goalData.reminderTime,
        color: goalData.color || '#6366F1',
        icon: goalData.icon || 'target',
        current_streak: 0,
        longest_streak: 0,
        total_completions: 0,
        is_active: true,
      };
      
      const { data, error } = await supabase
        .from('goals')
        .insert(dbData)
        .select()
        .single();
      
      if (error) throw error;
      
      const newGoal = formatGoalFromDB(data);
      
      // 更新本地状态
      set(state => ({
        goals: [newGoal, ...state.goals],
        stats: {
          ...state.stats,
          totalGoals: state.stats.totalGoals + 1,
          activeGoals: state.stats.activeGoals + 1,
        },
        isLoading: false,
      }));
      
      return { success: true, goal: newGoal };
    } catch (error) {
      console.error('Create goal error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 更新目标
   * @param {string} goalId - 目标 ID
   * @param {Partial<Goal>} updates - 更新数据
   */
  updateGoal: async (goalId, updates) => {
    set({ isLoading: true, error: null });
    
    try {
      const dbUpdates = {};
      if (updates.name !== undefined) dbUpdates.name = updates.name;
      if (updates.description !== undefined) dbUpdates.description = updates.description;
      if (updates.categoryId !== undefined) dbUpdates.category_id = updates.categoryId;
      if (updates.frequency !== undefined) dbUpdates.frequency = updates.frequency;
      if (updates.targetCount !== undefined) dbUpdates.target_count = updates.targetCount;
      if (updates.reminderTime !== undefined) dbUpdates.reminder_time = updates.reminderTime;
      if (updates.color !== undefined) dbUpdates.color = updates.color;
      if (updates.icon !== undefined) dbUpdates.icon = updates.icon;
      
      const { error } = await supabase
        .from('goals')
        .update(dbUpdates)
        .eq('id', goalId);
      
      if (error) throw error;
      
      // 更新本地状态
      set(state => ({
        goals: state.goals.map(g => 
          g.id === goalId ? { ...g, ...updates } : g
        ),
        isLoading: false,
      }));
      
      return { success: true };
    } catch (error) {
      console.error('Update goal error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 删除目标（软删除）
   * @param {string} goalId - 目标 ID
   */
  deleteGoal: async (goalId) => {
    console.log('[goalStore] deleteGoal 开始，目标 ID:', goalId);
    set({ isLoading: true, error: null });

    try {
      // 软删除：设置 is_active 为 false
      const { data, error } = await supabase
        .from('goals')
        .update({ is_active: false })
        .eq('id', goalId)
        .select();

      console.log('[goalStore] 数据库更新结果:', { data, error });

      if (error) throw error;

      // 更新本地状态
      set(state => {
        const updatedGoals = state.goals.filter(g => g.id !== goalId);
        console.log('[goalStore] 本地状态更新，删除前:', state.goals.length, '删除后:', updatedGoals.length);

        return {
          goals: updatedGoals,
          stats: {
            ...state.stats,
            totalGoals: state.stats.totalGoals - 1,
            activeGoals: state.stats.activeGoals - 1,
          },
          isLoading: false,
        };
      });

      console.log('[goalStore] deleteGoal 成功');
      return { success: true };
    } catch (error) {
      console.error('[goalStore] Delete goal error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 打卡完成目标（每次都创建新记录）
   * @param {string} goalId - 目标 ID
   * @param {string} userId - 用户 ID
   * @param {Object} options - 可选参数
   * @param {string} options.note - 备注
   */
  checkIn: async (goalId, userId, options = {}) => {
    const { goals, todayCheckIns } = get();
    const goal = goals.find(g => g.id === goalId);
    
    if (!goal) {
      return { success: false, error: 'Goal not found' };
    }
    
    const today = getStartOfDay().toISOString().split('T')[0];
    
    try {
      // 每次打卡都创建新记录
      const { data, error } = await supabase
        .from('check_ins')
        .insert({
          goal_id: goalId,
          user_id: userId,
          date: today,
          count: options.count || 1,
          note: options.note || null,
        })
        .select()
        .single();
      
      if (error) throw error;
      
      // 计算今日该目标的总打卡次数
      const todayGoalCheckIns = todayCheckIns.filter(c => c.goalId === goalId);
      const todayTotalCount = todayGoalCheckIns.reduce((sum, c) => sum + c.count, 0) + 1;
      
      // 计算连续天数
      let newStreak = goal.currentStreak;
      let longestStreak = goal.longestStreak;
      
      // 只有今天第一次打卡时才更新连续天数
      if (todayGoalCheckIns.length === 0) {
        const lastCheckIn = await getLastCheckIn(goalId, today);
        
        if (lastCheckIn && isConsecutiveDay(lastCheckIn.date, today)) {
          newStreak = goal.currentStreak + 1;
        } else {
          newStreak = 1;
        }
        
        longestStreak = Math.max(longestStreak, newStreak);
        
        // 更新目标的连续天数
        await supabase
          .from('goals')
          .update({
            current_streak: newStreak,
            longest_streak: longestStreak,
            total_completions: goal.totalCompletions + 1,
          })
          .eq('id', goalId);
      }
      
      // 更新本地状态
      const newCheckIn = formatCheckInFromDB(data);
      
      set(state => ({
        todayCheckIns: [...state.todayCheckIns, newCheckIn],
        goals: state.goals.map(g =>
          g.id === goalId
            ? {
                ...g,
                currentStreak: newStreak,
                longestStreak,
                totalCompletions: todayGoalCheckIns.length === 0 
                  ? g.totalCompletions + 1 
                  : g.totalCompletions,
              }
            : g
        ),
        stats: {
          ...state.stats,
          todayCompleted: todayTotalCount >= goal.targetCount && todayGoalCheckIns.length === 0
            ? state.stats.todayCompleted + 1
            : state.stats.todayCompleted,
          currentStreak: Math.max(state.stats.currentStreak, newStreak),
        },
      }));
      
      return {
        success: true,
        streak: newStreak,
        isNewRecord: newStreak > goal.longestStreak,
        todayCount: todayTotalCount,
      };
    } catch (error) {
      console.error('Check in error:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 获取目标的打卡历史
   * @param {string} goalId - 目标 ID
   * @param {number} days - 天数（默认30天）
   */
  getCheckInHistory: async (goalId, days = 30) => {
    try {
      const startDate = addDays(new Date(), -days).toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('check_ins')
        .select('*')
        .eq('goal_id', goalId)
        .gte('date', startDate)
        .order('date', { ascending: false });
      
      if (error) throw error;
      
      return data.map(formatCheckInFromDB);
    } catch (error) {
      console.error('Get check in history error:', error);
      return [];
    }
  },
  
  /**
   * 获取指定目标
   * @param {string} goalId - 目标 ID
   */
  getGoalById: (goalId) => {
    return get().goals.find(g => g.id === goalId);
  },
  
  /**
   * 检查今日是否已完成指定目标
   * @param {string} goalId - 目标 ID
   */
  isTodayCompleted: (goalId) => {
  const { todayCheckIns, goals } = get();
  const goal = goals.find(g => g.id === goalId);
  
  if (!goal) return false;
  
  const totalCount = todayCheckIns
    .filter(c => c.goalId === goalId)
    .reduce((sum, c) => sum + c.count, 0);
  
  return totalCount >= goal.targetCount;
},
  
  /**
   * 获取今日完成进度
   * @param {string} goalId - 目标 ID
   */
  getTodayProgress: (goalId) => {
  const { todayCheckIns, goals } = get();
  const goal = goals.find(g => g.id === goalId);
  
  if (!goal) return { current: 0, target: 1, percentage: 0 };
  
  // 统计该目标今日所有打卡记录的 count 总和
  const current = todayCheckIns
    .filter(c => c.goalId === goalId)
    .reduce((sum, c) => sum + c.count, 0);
  
  const target = goal.targetCount;
  const percentage = Math.min(current / target, 1);
  
  return { current, target, percentage };
},
  
  /**
   * 清除错误
   */
  clearError: () => set({ error: null }),
}));

// ==================== 辅助函数 ====================

/**
 * 数据库目标格式转前端格式
 * @param {Object} dbGoal - 数据库目标对象
 * @returns {Goal} 前端目标对象
 */
const formatGoalFromDB = (dbGoal) => ({
  id: dbGoal.id,
  userId: dbGoal.user_id,
  name: dbGoal.name,
  description: dbGoal.description,
  categoryId: dbGoal.category_id,
  frequency: dbGoal.frequency,
  targetCount: dbGoal.target_count,
  reminderTime: dbGoal.reminder_time,
  color: dbGoal.color,
  icon: dbGoal.icon,
  currentStreak: dbGoal.current_streak,
  longestStreak: dbGoal.longest_streak,
  totalCompletions: dbGoal.total_completions,
  isActive: dbGoal.is_active,
  createdAt: dbGoal.created_at,
  updatedAt: dbGoal.updated_at,
});

/**
 * 数据库打卡格式转前端格式
 * @param {Object} dbCheckIn - 数据库打卡对象
 * @returns {CheckIn} 前端打卡对象
 */
const formatCheckInFromDB = (dbCheckIn) => ({
  id: dbCheckIn.id,
  goalId: dbCheckIn.goal_id,
  userId: dbCheckIn.user_id,
  date: dbCheckIn.date,
  count: dbCheckIn.count,
  note: dbCheckIn.note,
  createdAt: dbCheckIn.created_at,
});

/**
 * 获取上次打卡记录
 * @param {string} goalId - 目标 ID
 * @param {string} excludeDate - 排除的日期
 */
const getLastCheckIn = async (goalId, excludeDate) => {
  const { data, error } = await supabase
    .from('check_ins')
    .select('*')
    .eq('goal_id', goalId)
    .lt('date', excludeDate)
    .order('date', { ascending: false })
    .limit(1)
    .maybeSingle();  // 改用 maybeSingle() 允许空结果

  if (error && error.code !== 'PGRST116') {
    // PGRST116 是"没有找到行"错误，这是正常的
    console.error('Error fetching last check-in:', error);
  }

  return data;
};

/**
 * 判断两个日期是否连续
 * @param {string} date1 - 日期1
 * @param {string} date2 - 日期2
 */
const isConsecutiveDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2 - d1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
};

/**
 * 计算统计数据
 * @param {Goal[]} goals - 目标列表
 * @param {CheckIn[]} todayCheckIns - 今日打卡记录
 */
const calculateStats = (goals, todayCheckIns) => {
  const activeGoals = goals.filter(g => g.isActive).length;
  
  // 统计每个目标的今日完成情况
  const todayCompleted = goals.filter(goal => {
    const totalCount = todayCheckIns
      .filter(c => c.goalId === goal.id)
      .reduce((sum, c) => sum + c.count, 0);
    return totalCount >= goal.targetCount;
  }).length;
  
  const currentStreak = goals.reduce(
    (max, g) => Math.max(max, g.currentStreak),
    0
  );
  
  return {
    totalGoals: goals.length,
    activeGoals,
    todayCompleted,
    currentStreak,
    weeklyProgress: [],
  };
};