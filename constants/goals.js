// constants/goals.js

import { Colors } from './colors';

/**
 * 目标分类
 */
export const GOAL_CATEGORIES = [
  {
    id: 'fitness',
    name: '运动健身',
    icon: 'fitness',
    color: '#FF6B6B',
  },
  {
    id: 'health',
    name: '健康生活',
    icon: 'heart',
    color: '#F06595',
  },
  {
    id: 'learning',
    name: '学习成长',
    icon: 'book',
    color: '#845EF7',
  },
  {
    id: 'work',
    name: '工作效率',
    icon: 'briefcase',
    color: '#339AF0',
  },
  {
    id: 'mindfulness',
    name: '冥想正念',
    icon: 'leaf',
    color: '#20C997',
  },
  {
    id: 'lifestyle',
    name: '生活习惯',
    icon: 'sunny',
    color: '#FCC419',
  },
  {
    id: 'social',
    name: '社交关系',
    icon: 'people',
    color: '#FF922B',
  },
  {
    id: 'finance',
    name: '理财储蓄',
    icon: 'wallet',
    color: '#51CF66',
  },
  {
    id: 'creativity',
    name: '创意爱好',
    icon: 'color-palette',
    color: '#E599F7',
  },
  {
    id: 'other',
    name: '其他',
    icon: 'flag',
    color: '#868E96',
  },
];

/**
 * 目标频率选项
 */
export const GOAL_FREQUENCIES = [
  {
    id: 'daily',
    name: '每天',
    description: '每天都需要完成',
  },
  {
    id: 'weekly',
    name: '每周',
    description: '每周完成指定次数',
  },
  {
    id: 'custom',
    name: '自定义',
    description: '自定义完成频率',
  },
];

/**
 * 每周天数
 */
export const WEEKLY_DAYS = [
  { id: 0, label: '日', fullLabel: '周日' },
  { id: 1, label: '一', fullLabel: '周一' },
  { id: 2, label: '二', fullLabel: '周二' },
  { id: 3, label: '三', fullLabel: '周三' },
  { id: 4, label: '四', fullLabel: '周四' },
  { id: 5, label: '五', fullLabel: '周五' },
  { id: 6, label: '六', fullLabel: '周六' },
];

/**
 * 提醒时间选项
 */
export const REMINDER_TIMES = [
  { id: 'morning', label: '早上', time: '08:00', icon: 'sunny-outline' },
  { id: 'noon', label: '中午', time: '12:00', icon: 'partly-sunny-outline' },
  { id: 'evening', label: '傍晚', time: '18:00', icon: 'cloudy-night-outline' },
  { id: 'night', label: '晚上', time: '21:00', icon: 'moon-outline' },
  { id: 'custom', label: '自定义', time: null, icon: 'time-outline' },
];

/**
 * 根据分类ID获取分类信息
 */
export const getCategoryById = (categoryId) => {
  return GOAL_CATEGORIES.find((cat) => cat.id === categoryId) || GOAL_CATEGORIES[GOAL_CATEGORIES.length - 1];
};

/**
 * 根据频率ID获取频率信息
 */
export const getFrequencyById = (frequencyId) => {
  return GOAL_FREQUENCIES.find((freq) => freq.id === frequencyId) || GOAL_FREQUENCIES[0];
};

/**
 * 快速目标模板
 */
export const QUICK_TEMPLATES = [
  { name: '每天运动30分钟', category: 'fitness', icon: 'fitness', dailyTarget: 1 },
  { name: '每天阅读', category: 'learning', icon: 'book', dailyTarget: 1 },
  { name: '早起打卡', category: 'lifestyle', icon: 'sunny', dailyTarget: 1 },
  { name: '每天喝8杯水', category: 'health', icon: 'water', dailyTarget: 8 },
  { name: '冥想练习', category: 'mindfulness', icon: 'leaf', dailyTarget: 1 },
  { name: '学习新技能', category: 'learning', icon: 'school', dailyTarget: 1 },
];