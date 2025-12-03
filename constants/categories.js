import { CategoryImages } from './images';

export const GoalCategories = [
  {
    id: 'health',
    name: '健康',
    icon: 'heart',
    image: CategoryImages.health,
    color: '#EF4444',
    description: '身心健康管理',
    examples: ['每天喝8杯水', '按时吃早餐', '定期体检'],
  },
  {
    id: 'fitness',
    name: '健身',
    icon: 'dumbbell',
    image: CategoryImages.fitness,
    color: '#F97316',
    description: '运动与锻炼',
    examples: ['每周跑步3次', '每天做俯卧撑', '学会游泳'],
  },
  {
    id: 'learning',
    name: '学习',
    icon: 'book-open',
    image: CategoryImages.learning,
    color: '#3B82F6',
    description: '知识与技能提升',
    examples: ['每天阅读30分钟', '学习一门外语', '完成在线课程'],
  },
  {
    id: 'career',
    name: '事业',
    icon: 'briefcase',
    image: CategoryImages.career,
    color: '#6366F1',
    description: '职业发展与工作',
    examples: ['完成项目交付', '获得升职', '拓展人脉'],
  },
  {
    id: 'finance',
    name: '财务',
    icon: 'dollar-sign',
    image: CategoryImages.finance,
    color: '#10B981',
    description: '理财与储蓄',
    examples: ['每月存款1000元', '记账习惯', '学习投资'],
  },
  {
    id: 'relationship',
    name: '人际',
    icon: 'users',
    image: CategoryImages.relationship,
    color: '#EC4899',
    description: '社交与人际关系',
    examples: ['每周联系家人', '结交新朋友', '改善沟通'],
  },
  {
    id: 'creativity',
    name: '创造',
    icon: 'palette',
    image: CategoryImages.creativity,
    color: '#8B5CF6',
    description: '创意与艺术',
    examples: ['每天写作', '学习绘画', '创作音乐'],
  },
  {
    id: 'mindfulness',
    name: '正念',
    icon: 'sun',
    image: CategoryImages.mindfulness,
    color: '#14B8A6',
    description: '冥想与内心成长',
    examples: ['每天冥想10分钟', '写感恩日记', '早起习惯'],
  },
];

// 目标频率选项
export const GoalFrequencies = [
  { id: 'daily', name: '每天', value: 1, unit: 'day' },
  { id: 'weekly', name: '每周', value: 7, unit: 'week' },
  { id: 'monthly', name: '每月', value: 30, unit: 'month' },
  { id: 'custom', name: '自定义', value: null, unit: 'custom' },
];

// 提醒时间选项
export const ReminderTimes = [
  { id: 'morning', name: '早晨', time: '07:00', icon: 'sunrise' },
  { id: 'noon', name: '中午', time: '12:00', icon: 'sun' },
  { id: 'afternoon', name: '下午', time: '15:00', icon: 'cloud' },
  { id: 'evening', name: '晚上', time: '20:00', icon: 'moon' },
  { id: 'custom', name: '自定义', time: null, icon: 'clock' },
];

// 目标难度
export const GoalDifficulties = [
  { id: 'easy', name: '简单', description: '轻松达成', multiplier: 1 },
  { id: 'medium', name: '中等', description: '需要一定努力', multiplier: 1.5 },
  { id: 'hard', name: '困难', description: '挑战自我', multiplier: 2 },
];

// 根据 ID 获取分类
export const getCategoryById = (id) => 
  GoalCategories.find(cat => cat.id === id);
