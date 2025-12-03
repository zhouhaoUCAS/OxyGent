// 应用配置
export const AppConfig = {
  name: 'SoulGoal',
  version: '1.0.0',
  description: 'AI 驱动的目标追踪伴侣',
  
  // API 配置
  api: {
    baseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    timeout: 30000,
  },
  
  // 功能开关
  features: {
    darkMode: true,
    notifications: true,
    haptics: true,
    analytics: true,
    crashReporting: true,
  },
  
  // 默认设置
  defaults: {
    theme: 'system', // 'light' | 'dark' | 'system'
    language: 'zh-CN',
    notificationsEnabled: true,
    hapticFeedback: true,
  },
  
  // 限制配置
  limits: {
    maxGoals: 20,
    maxDailyMessages: 100,
    maxGoalNameLength: 50,
    maxGoalDescriptionLength: 200,
    minStreakDays: 0,
    maxStreakDays: 365,
  },
  
  // 积分系统
  points: {
    dailyCheckin: 10,
    goalComplete: 50,
    streakBonus: 5, // 每连续天数额外积分
    weeklyStreak: 20,
    monthlyStreak: 100,
  },
  
  // 等级系统
  levels: [
    { level: 1, name: '新手', minPoints: 0, maxPoints: 100 },
    { level: 2, name: '初学者', minPoints: 100, maxPoints: 300 },
    { level: 3, name: '进步者', minPoints: 300, maxPoints: 600 },
    { level: 4, name: '坚持者', minPoints: 600, maxPoints: 1000 },
    { level: 5, name: '挑战者', minPoints: 1000, maxPoints: 1500 },
    { level: 6, name: '实践家', minPoints: 1500, maxPoints: 2200 },
    { level: 7, name: '专注者', minPoints: 2200, maxPoints: 3000 },
    { level: 8, name: '达成者', minPoints: 3000, maxPoints: 4000 },
    { level: 9, name: '大师', minPoints: 4000, maxPoints: 5500 },
    { level: 10, name: '传奇', minPoints: 5500, maxPoints: Infinity },
  ],
  
  // 链接
  links: {
    privacy: 'https://soulgoal.app/privacy',
    terms: 'https://soulgoal.app/terms',
    support: 'https://soulgoal.app/support',
    feedback: 'https://soulgoal.app/feedback',
  },
};

// 获取用户等级
export const getUserLevel = (points) => {
  return AppConfig.levels.find(
    level => points >= level.minPoints && points < level.maxPoints
  ) || AppConfig.levels[0];
};

// 计算到下一等级所需积分
export const getPointsToNextLevel = (points) => {
  const currentLevel = getUserLevel(points);
  if (currentLevel.maxPoints === Infinity) return 0;
  return currentLevel.maxPoints - points;
};