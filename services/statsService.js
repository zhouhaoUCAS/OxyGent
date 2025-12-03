/**
 * 统计服务
 * 
 * 处理用户统计数据的计算和获取
 */

import { supabase } from '../lib/supabase';
import { getStartOfWeek, getStartOfMonth, addDays, formatDate } from '../utils/date';

export const statsService = {
  /**
   * 获取用户概览统计
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 统计概览
   */
  getOverviewStats: async (userId) => {
    // 获取目标总数
    const { count: totalGoals } = await supabase
      .from('goals')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_active', true);
    
    // 获取总打卡次数
    const { count: totalCheckIns } = await supabase
      .from('check_ins')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);
    
    // 获取最长连续天数
    const { data: goals } = await supabase
      .from('goals')
      .select('longest_streak')
      .eq('user_id', userId);
    
    const longestStreak = Math.max(
      0,
      ...goals.map(g => g.longest_streak || 0)
    );
    
    // 获取当前连续天数
    const { data: activeGoals } = await supabase
      .from('goals')
      .select('current_streak')
      .eq('user_id', userId)
      .eq('is_active', true);
    
    const currentStreak = Math.max(
      0,
      ...activeGoals.map(g => g.current_streak || 0)
    );
    
    return {
      totalGoals: totalGoals || 0,
      totalCheckIns: totalCheckIns || 0,
      longestStreak,
      currentStreak,
    };
  },
  
  /**
   * 获取本周统计
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 本周统计
   */
  getWeeklyStats: async (userId) => {
    const startOfWeek = getStartOfWeek();
    const startDate = formatDate(startOfWeek, 'YYYY-MM-DD');
    
    // 获取本周每天的打卡数据
    const { data: checkIns } = await supabase
      .from('check_ins')
      .select('date, count')
      .eq('user_id', userId)
      .gte('date', startDate);
    
    // 按日期分组
    const dailyStats = [];
    for (let i = 0; i < 7; i++) {
      const date = formatDate(addDays(startOfWeek, i), 'YYYY-MM-DD');
      const dayCheckIns = checkIns?.filter(c => c.date === date) || [];
      const count = dayCheckIns.reduce((sum, c) => sum + c.count, 0);
      
      dailyStats.push({
        date,
        count,
        dayOfWeek: i,
      });
    }
    
    // 计算本周总打卡数
    const weeklyTotal = dailyStats.reduce((sum, d) => sum + d.count, 0);
    
    // 计算完成率（假设每天应完成的目标数）
    const { count: activeGoals } = await supabase
      .from('goals')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('is_active', true);
    
    const expectedTotal = (activeGoals || 0) * 7;
    const completionRate = expectedTotal > 0 ? weeklyTotal / expectedTotal : 0;
    
    return {
      dailyStats,
      weeklyTotal,
      completionRate,
    };
  },
  
  /**
   * 获取本月统计
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 本月统计
   */
  getMonthlyStats: async (userId) => {
    const startOfMonth = getStartOfMonth();
    const startDate = formatDate(startOfMonth, 'YYYY-MM-DD');
    
    // 获取本月打卡数据
    const { data: checkIns } = await supabase
      .from('check_ins')
      .select('date, count')
      .eq('user_id', userId)
      .gte('date', startDate);
    
    // 计算本月总打卡数
    const monthlyTotal = checkIns?.reduce((sum, c) => sum + c.count, 0) || 0;
    
    // 计算打卡天数
    const uniqueDays = new Set(checkIns?.map(c => c.date) || []);
    const activeDays = uniqueDays.size;
    
    return {
      monthlyTotal,
      activeDays,
      checkIns: checkIns || [],
    };
  },
  
  /**
   * 获取目标完成趋势
   * @param {string} goalId - 目标 ID
   * @param {number} days - 天数
   * @returns {Promise<Array>} 趋势数据
   */
  getGoalTrend: async (goalId, days = 30) => {
    const startDate = formatDate(addDays(new Date(), -days), 'YYYY-MM-DD');
    
    const { data: checkIns } = await supabase
      .from('check_ins')
      .select('date, count')
      .eq('goal_id', goalId)
      .gte('date', startDate)
      .order('date', { ascending: true });
    
    // 填充缺失的日期
    const trend = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = formatDate(addDays(new Date(), -i), 'YYYY-MM-DD');
      const checkIn = checkIns?.find(c => c.date === date);
      
      trend.push({
        date,
        count: checkIn?.count || 0,
      });
    }
    
    return trend;
  },
  
  /**
   * 获取分类统计
   * @param {string} userId - 用户 ID
   * @returns {Promise<Array>} 分类统计
   */
  getCategoryStats: async (userId) => {
    const { data: goals } = await supabase
      .from('goals')
      .select('category_id, total_completions')
      .eq('user_id', userId)
      .eq('is_active', true);
    
    // 按分类汇总
    const categoryMap = {};
    goals?.forEach(goal => {
      const category = goal.category_id || 'other';
      if (!categoryMap[category]) {
        categoryMap[category] = {
          categoryId: category,
          goalCount: 0,
          totalCompletions: 0,
        };
      }
      categoryMap[category].goalCount++;
      categoryMap[category].totalCompletions += goal.total_completions || 0;
    });
    
    return Object.values(categoryMap);
  },
  
  /**
   * 获取成就统计
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 成就数据
   */
  getAchievements: async (userId) => {
    const profile = await supabase
      .from('profiles')
      .select('total_points, level')
      .eq('id', userId)
      .single();
    
    const overview = await statsService.getOverviewStats(userId);
    
    // 计算解锁的成就
    const achievements = [];
    
    // 打卡次数成就
    if (overview.totalCheckIns >= 1) {
      achievements.push({ id: 'first_checkin', name: '第一次打卡', unlocked: true });
    }
    if (overview.totalCheckIns >= 10) {
      achievements.push({ id: 'checkin_10', name: '打卡10次', unlocked: true });
    }
    if (overview.totalCheckIns >= 100) {
      achievements.push({ id: 'checkin_100', name: '打卡100次', unlocked: true });
    }
    
    // 连续天数成就
    if (overview.longestStreak >= 7) {
      achievements.push({ id: 'streak_7', name: '连续7天', unlocked: true });
    }
    if (overview.longestStreak >= 30) {
      achievements.push({ id: 'streak_30', name: '连续30天', unlocked: true });
    }
    
    return {
      points: profile.data?.total_points || 0,
      level: profile.data?.level || 1,
      achievements,
    };
  },
};