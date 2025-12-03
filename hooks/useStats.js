// hooks/useStats.js

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useGoals } from './useGoals';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CHECKINS_STORAGE_KEY = '@soulgoal_checkins';

/**
 * 统计数据 Hook
 * 提供各类统计数据（完成率/连续天数/趋势等）
 */
export const useStats = () => {
  const { goals } = useGoals();
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);

  // 加载打卡记录
  useEffect(() => {
    loadCheckins();
  }, []);

  const loadCheckins = async () => {
    try {
      setLoading(true);
      const stored = await AsyncStorage.getItem(CHECKINS_STORAGE_KEY);
      if (stored) {
        setCheckins(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load checkins:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * 获取日期字符串 YYYY-MM-DD
   */
  const formatDate = (date) => {
    const d = new Date(date);
    return d.toISOString().split('T')[0];
  };

  /**
   * 获取过去N天的日期数组
   */
  const getPastDays = (days) => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < days; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      dates.push(formatDate(date));
    }

    return dates;
  };

  /**
   * 检查某天某目标是否完成
   */
  const isGoalCompletedOnDate = useCallback((goalId, dateStr) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return false;

    const dayCheckins = checkins.filter(
      (c) => c.goalId === goalId && (c.date === dateStr || c.checkinDate?.startsWith(dateStr))
    );

    const totalCount = dayCheckins.reduce((sum, c) => sum + (c.count || 1), 0);
    return totalCount >= (goal.dailyTarget || 1);
  }, [goals, checkins]);

  /**
   * 检查某天是否有任何目标完成
   */
  const hasAnyCompletionOnDate = useCallback((dateStr) => {
    const activeGoals = goals.filter((g) => g.status === 'active');
    return activeGoals.some((goal) => isGoalCompletedOnDate(goal.id, dateStr));
  }, [goals, isGoalCompletedOnDate]);

  /**
   * 周统计数据
   */
  const weeklyStats = useMemo(() => {
    const past7Days = getPastDays(7);
    const activeGoals = goals.filter((g) => g.status === 'active');

    // 每天的完成情况
    const dailyData = past7Days.map((dateStr) => {
      const completedGoals = activeGoals.filter((goal) =>
        isGoalCompletedOnDate(goal.id, dateStr)
      );

      return {
        date: dateStr,
        dayOfWeek: new Date(dateStr).getDay(),
        completedCount: completedGoals.length,
        totalCount: activeGoals.length,
        completionRate: activeGoals.length > 0
          ? Math.round((completedGoals.length / activeGoals.length) * 100)
          : 0,
      };
    }).reverse(); // 按时间正序

    // 本周总完成次数
    const totalCompleted = dailyData.reduce((sum, d) => sum + d.completedCount, 0);
    const totalPossible = dailyData.reduce((sum, d) => sum + d.totalCount, 0);

    // 本周平均完成率
    const averageRate = totalPossible > 0
      ? Math.round((totalCompleted / totalPossible) * 100)
      : 0;

    // 本周最佳天
    const bestDay = dailyData.reduce((best, current) =>
      current.completionRate > (best?.completionRate || 0) ? current : best
    , null);

    // 与上周对比
    const past14Days = getPastDays(14);
    const lastWeekDays = past14Days.slice(7);
    const lastWeekCompleted = lastWeekDays.reduce((sum, dateStr) => {
      return sum + activeGoals.filter((goal) =>
        isGoalCompletedOnDate(goal.id, dateStr)
      ).length;
    }, 0);
    const lastWeekPossible = lastWeekDays.length * activeGoals.length;
    const lastWeekRate = lastWeekPossible > 0
      ? Math.round((lastWeekCompleted / lastWeekPossible) * 100)
      : 0;

    const weekOverWeekChange = averageRate - lastWeekRate;

    return {
      dailyData,
      totalCompleted,
      totalPossible,
      averageRate,
      bestDay,
      lastWeekRate,
      weekOverWeekChange,
      trend: weekOverWeekChange > 0 ? 'up' : weekOverWeekChange < 0 ? 'down' : 'stable',
    };
  }, [goals, checkins, isGoalCompletedOnDate]);

  /**
   * 月统计数据
   */
  const monthlyStats = useMemo(() => {
    const past30Days = getPastDays(30);
    const activeGoals = goals.filter((g) => g.status === 'active');

    // 按周分组
    const weeks = [];
    for (let i = 0; i < 30; i += 7) {
      const weekDays = past30Days.slice(i, Math.min(i + 7, 30));
      const weekCompleted = weekDays.reduce((sum, dateStr) => {
        return sum + activeGoals.filter((goal) =>
          isGoalCompletedOnDate(goal.id, dateStr)
        ).length;
      }, 0);
      const weekPossible = weekDays.length * activeGoals.length;

      weeks.push({
        weekNumber: Math.floor(i / 7) + 1,
        startDate: weekDays[weekDays.length - 1],
        endDate: weekDays[0],
        completedCount: weekCompleted,
        totalCount: weekPossible,
        completionRate: weekPossible > 0
          ? Math.round((weekCompleted / weekPossible) * 100)
          : 0,
      });
    }

    // 本月总完成次数
    const totalCompleted = past30Days.reduce((sum, dateStr) => {
      return sum + activeGoals.filter((goal) =>
        isGoalCompletedOnDate(goal.id, dateStr)
      ).length;
    }, 0);
    const totalPossible = past30Days.length * activeGoals.length;

    // 本月平均完成率
    const averageRate = totalPossible > 0
      ? Math.round((totalCompleted / totalPossible) * 100)
      : 0;

    // 完成天数（至少完成一个目标的天数）
    const activeDays = past30Days.filter((dateStr) =>
      hasAnyCompletionOnDate(dateStr)
    ).length;

    // 完美天数（所有目标都完成的天数）
    const perfectDays = past30Days.filter((dateStr) => {
      return activeGoals.length > 0 && activeGoals.every((goal) =>
        isGoalCompletedOnDate(goal.id, dateStr)
      );
    }).length;

    return {
      weeks: weeks.reverse(),
      totalCompleted,
      totalPossible,
      averageRate,
      activeDays,
      perfectDays,
      totalDays: past30Days.length,
    };
  }, [goals, checkins, isGoalCompletedOnDate, hasAnyCompletionOnDate]);

  /**
   * 总体统计数据
   */
  const overallStats = useMemo(() => {
    const activeGoals = goals.filter((g) => g.status === 'active');
    const allGoals = goals;

    // 总打卡次数
    const totalCheckins = checkins.length;

    // 各分类统计
    const categoryStats = {};
    allGoals.forEach((goal) => {
      const category = goal.category || 'other';
      if (!categoryStats[category]) {
        categoryStats[category] = {
          category,
          goalCount: 0,
          checkinCount: 0,
        };
      }
      categoryStats[category].goalCount++;
      categoryStats[category].checkinCount += checkins.filter(
        (c) => c.goalId === goal.id
      ).length;
    });

    // 各目标统计
    const goalStats = allGoals.map((goal) => {
      const goalCheckins = checkins.filter((c) => c.goalId === goal.id);
      
      // 计算完成天数
      const completedDates = new Set();
      goalCheckins.forEach((c) => {
        const dateStr = c.date || c.checkinDate?.split('T')[0];
        if (dateStr && isGoalCompletedOnDate(goal.id, dateStr)) {
          completedDates.add(dateStr);
        }
      });

      return {
        goalId: goal.id,
        goalName: goal.name,
        category: goal.category,
        color: goal.color,
        icon: goal.icon,
        totalCheckins: goalCheckins.length,
        completedDays: completedDates.size,
      };
    });

    // 最活跃的目标
    const mostActiveGoal = goalStats.reduce((most, current) =>
      current.totalCheckins > (most?.totalCheckins || 0) ? current : most
    , null);

    return {
      totalGoals: allGoals.length,
      activeGoals: activeGoals.length,
      totalCheckins,
      categoryStats: Object.values(categoryStats),
      goalStats,
      mostActiveGoal,
    };
  }, [goals, checkins, isGoalCompletedOnDate]);

  /**
   * 连续打卡天数
   */
  const streakDays = useMemo(() => {
    const activeGoals = goals.filter((g) => g.status === 'active');
    
    if (activeGoals.length === 0) {
      return {
        current: 0,
        longest: 0,
        lastCheckinDate: null,
      };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = formatDate(today);

    // 计算当前连续天数
    let currentStreak = 0;
    let checkDate = new Date(today);
    let foundGap = false;

    // 检查今天是否已打卡
    const todayHasCheckin = hasAnyCompletionOnDate(todayStr);
    
    // 如果今天没打卡，从昨天开始检查
    if (!todayHasCheckin) {
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // 往前查找连续天数
    for (let i = 0; i < 365 && !foundGap; i++) {
      const dateStr = formatDate(checkDate);
      if (hasAnyCompletionOnDate(dateStr)) {
        currentStreak++;
      } else {
        foundGap = true;
      }
      checkDate.setDate(checkDate.getDate() - 1);
    }

    // 计算最长连续天数
    let longestStreak = 0;
    let tempStreak = 0;
    const allDates = [...new Set(checkins.map((c) => c.date || c.checkinDate?.split('T')[0]))].sort();

    if (allDates.length > 0) {
      const startDate = new Date(allDates[0]);
      const endDate = new Date(allDates[allDates.length - 1]);
      
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = formatDate(d);
        if (hasAnyCompletionOnDate(dateStr)) {
          tempStreak++;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          tempStreak = 0;
        }
      }
    }

    // 最后打卡日期
    const sortedCheckins = [...checkins].sort((a, b) => {
      const dateA = a.date || a.checkinDate;
      const dateB = b.date || b.checkinDate;
      return new Date(dateB) - new Date(dateA);
    });
    const lastCheckinDate = sortedCheckins[0]?.date || sortedCheckins[0]?.checkinDate?.split('T')[0] || null;

    return {
      current: currentStreak,
      longest: Math.max(longestStreak, currentStreak),
      lastCheckinDate,
      isCheckedInToday: todayHasCheckin,
    };
  }, [goals, checkins, hasAnyCompletionOnDate]);

  /**
   * 刷新统计数据
   */
  const refresh = useCallback(async () => {
    await loadCheckins();
  }, []);

  return {
    // 统计数据
    weeklyStats,
    monthlyStats,
    overallStats,
    streakDays,
    
    // 状态
    loading,
    
    // 方法
    refresh,
  };
};

export default useStats;