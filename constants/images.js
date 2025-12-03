/**
 * 图片资源统一管理
 * 
 * 使用方式：
 * import { Images } from '@/constants/images';
 * <Image source={Images.logo} />
 * 
 * 优点：
 * 1. 路径统一管理，修改方便
 * 2. TypeScript 友好，有智能提示
 * 3. 防止路径拼写错误
 * 4. 方便后期替换或切换 CDN
 */


// ==================== 本地图片资源 ====================
// 暂时使用在线占位图，后续可替换为本地 require

// 占位图生成辅助函数
// constants/images.js

// ==================== 资源路径常量（供 app.config.js 使用）====================
export const AssetPaths = {
  // 品牌图片路径
  icon: './assets/images/icon.png',
  splash: './assets/images/splash.png',
  adaptiveIcon: './assets/images/adaptive-icon.png',
  favicon: './assets/images/favicon.png',
  notificationIcon: './assets/images/notification-icon.png',
  
  // 品牌
  logo: './assets/images/brand/logo.png',
  logoLight: './assets/images/brand/logo-light.png',
  logoDark: './assets/images/brand/logo-dark.png',
};

// ==================== 运行时占位图（开发阶段使用）====================
const placeholder = (text, bg = '6366f1', size = 200) => ({
  uri: `https://ui-avatars.com/api/?background=${bg}&color=fff&name=${encodeURIComponent(text)}&size=${size}&bold=true`,
});

const illustrationPlaceholder = (text, width = 300, height = 200) => ({
  uri: `https://placehold.co/${width}x${height}/f3f4f6/6b7280?text=${encodeURIComponent(text)}`,
});

// ==================== 品牌图片 ====================
export const BrandImages = {
  logo: placeholder('SG', '6366f1', 100),
  logoLight: placeholder('SG', 'ffffff', 100),
  logoDark: placeholder('SG', '1f2937', 100),
  splash: illustrationPlaceholder('SoulGoal', 400, 800),
};

// ==================== 教练头像 ====================
export const CoachAvatars = {
  // 分析师 (紫色系)
  intj: placeholder('INTJ', '7c3aed'),
  intp: placeholder('INTP', '8b5cf6'),
  entj: placeholder('ENTJ', '6d28d9'),
  entp: placeholder('ENTP', 'a855f7'),

  // 外交家 (绿色系)
  infj: placeholder('INFJ', '059669'),
  infp: placeholder('INFP', '10b981'),
  enfj: placeholder('ENFJ', '047857'),
  enfp: placeholder('ENFP', '34d399'),

  // 守护者 (蓝色系)
  istj: placeholder('ISTJ', '2563eb'),
  isfj: placeholder('ISFJ', '3b82f6'),
  estj: placeholder('ESTJ', '1d4ed8'),
  esfj: placeholder('ESFJ', '60a5fa'),

  // 探险家 (橙色系)
  istp: placeholder('ISTP', 'ea580c'),
  isfp: placeholder('ISFP', 'f97316'),
  estp: placeholder('ESTP', 'c2410c'),
  esfp: placeholder('ESFP', 'fb923c'),

  // 默认
  default: placeholder('AI', '6b7280'),
};

// ==================== 引导页插图 ====================
export const OnboardingImages = {
  welcome: illustrationPlaceholder('Welcome', 300, 300),
  goal: illustrationPlaceholder('Set+Goals', 300, 300),
  companion: illustrationPlaceholder('AI+Coach', 300, 300),
  track: illustrationPlaceholder('Track', 300, 300),
  complete: illustrationPlaceholder('Complete', 300, 300),
};

// ==================== 空状态插图 ====================
export const PlaceholderImages = {
  emptyChat: illustrationPlaceholder('No+Messages', 200, 200),
  emptyGoals: illustrationPlaceholder('No+Goals', 200, 200),
  emptyStats: illustrationPlaceholder('No+Stats', 200, 200),
  noData: illustrationPlaceholder('No+Data', 200, 200),
  error: illustrationPlaceholder('Error', 200, 200),
};

// ==================== 装饰插图 ====================
export const IllustrationImages = {
  success: illustrationPlaceholder('✓+Success', 200, 200),
  celebration: illustrationPlaceholder('🎉+Congrats', 200, 200),
  trophy: illustrationPlaceholder('🏆+Trophy', 200, 200),
  streak: illustrationPlaceholder('🔥+Streak', 200, 200),
};

// ==================== 分类图标 ====================
export const CategoryImages = {
  health: placeholder('❤️', 'ef4444', 80),
  fitness: placeholder('💪', 'f97316', 80),
  learning: placeholder('📚', '3b82f6', 80),
  career: placeholder('💼', '8b5cf6', 80),
  finance: placeholder('💰', '22c55e', 80),
  relationship: placeholder('👥', 'ec4899', 80),
  creativity: placeholder('🎨', 'f59e0b', 80),
  mindfulness: placeholder('🧘', '14b8a6', 80),
};

// ==================== 用户相关 ====================
export const UserImages = {
  defaultAvatar: placeholder('U', '6366f1'),
};

// ==================== 辅助函数 ====================

/**
 * 获取教练头像
 * @param {string} coachType - MBTI 类型
 * @returns {object} 图片源
 */
export const getCoachAvatar = (coachType) => {
  const type = coachType?.toLowerCase() || 'default';
  return CoachAvatars[type] || CoachAvatars.default;
};

/**
 * 获取用户头像
 * @param {string} userName - 用户名
 * @param {string} avatarUrl - 自定义头像 URL
 * @returns {object} 图片源
 */
export const getUserAvatar = (userName, avatarUrl) => {
  if (avatarUrl) {
    return { uri: avatarUrl };
  }
  const initials = (userName || 'U').substring(0, 2).toUpperCase();
  return placeholder(initials, '6366f1');
};

/**
 * 获取分类图标
 * @param {string} category - 分类名称
 * @returns {object} 图片源
 */
export const getCategoryImage = (category) => {
  return CategoryImages[category?.toLowerCase()] || placeholder('📌', '6b7280', 80);
};

// // ==================== 本地图片资源 ====================

// // 品牌图片
// export const BrandImages = {
//   logo: require('../assets/images/brand/logo.png'),
//   logoLight: require('../assets/images/brand/logo-light.png'),
//   logoDark: require('../assets/images/brand/logo-dark.png'),
//   splash: require('../assets/images/splash.png'),
// };

// // 教练头像
// export const CoachAvatars = {
//   entj: require('../assets/images/avatars/coach-entj.png'),
//   enfp: require('../assets/images/avatars/coach-enfp.png'),
//   intj: require('../assets/images/avatars/coach-intj.png'),
//   infp: require('../assets/images/avatars/coach-infp.png'),
//   istj: require('../assets/images/avatars/coach-istj.png'),
//   isfj: require('../assets/images/avatars/coach-isfj.png'),
//   estj: require('../assets/images/avatars/coach-estj.png'),
//   esfj: require('../assets/images/avatars/coach-esfj.png'),
//   istp: require('../assets/images/avatars/coach-istp.png'),
//   isfp: require('../assets/images/avatars/coach-isfp.png'),
//   estp: require('../assets/images/avatars/coach-estp.png'),
//   esfp: require('../assets/images/avatars/coach-esfp.png'),
//   intp: require('../assets/images/avatars/coach-intp.png'),
//   entp: require('../assets/images/avatars/coach-entp.png'),
//   infj: require('../assets/images/avatars/coach-infj.png'),
//   enfj: require('../assets/images/avatars/coach-enfj.png'),
//   default: require('../assets/images/avatars/coach-default.png'),
// };

// // 引导页插图
// export const OnboardingImages = {
//   welcome: require('../assets/images/onboarding/welcome.png'),
//   goal: require('../assets/images/onboarding/step-goal.png'),
//   companion: require('../assets/images/onboarding/step-companion.png'),
//   track: require('../assets/images/onboarding/step-track.png'),
//   complete: require('../assets/images/onboarding/step-complete.png'),
// };

// // 空状态插图
// export const PlaceholderImages = {
//   emptyChat: require('../assets/images/placeholders/empty-chat.png'),
//   emptyGoals: require('../assets/images/placeholders/empty-goals.png'),
//   emptyStats: require('../assets/images/placeholders/empty-stats.png'),
//   noData: require('../assets/images/placeholders/no-data.png'),
//   error: require('../assets/images/placeholders/error.png'),
// };

// // 装饰插图
// export const IllustrationImages = {
//   success: require('../assets/images/illustrations/success.png'),
//   celebration: require('../assets/images/illustrations/celebration.png'),
//   trophy: require('../assets/images/illustrations/trophy.png'),
//   streak: require('../assets/images/illustrations/streak.png'),
// };

// // 分类图标
// export const CategoryImages = {
//   health: require('../assets/images/categories/health.png'),
//   fitness: require('../assets/images/categories/fitness.png'),
//   learning: require('../assets/images/categories/learning.png'),
//   career: require('../assets/images/categories/career.png'),
//   finance: require('../assets/images/categories/finance.png'),
//   relationship: require('../assets/images/categories/relationship.png'),
//   creativity: require('../assets/images/categories/creativity.png'),
//   mindfulness: require('../assets/images/categories/mindfulness.png'),
// };

// // 用户相关
// export const UserImages = {
//   defaultAvatar: require('../assets/images/user/default-avatar.png'),
// };