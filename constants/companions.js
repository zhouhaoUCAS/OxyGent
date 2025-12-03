/**
 * MBTI 教练数据
 * 使用图片资源
 */

import { CoachAvatars } from './images';

// MBTI 类型与教练的映射
export const MBTI_TYPES = [
  'INTJ', 'INTP', 'ENTJ', 'ENTP',
  'INFJ', 'INFP', 'ENFJ', 'ENFP',
  'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ',
  'ISTP', 'ISFP', 'ESTP', 'ESFP',
];

// 教练数据
export const Companions = {
  entj: {
    id: 'entj',
    name: '指挥官',
    mbtiType: 'ENTJ',
    avatar: CoachAvatars.entj,
    title: '目标导向的战略家',
    description: '高效、果断、善于规划。我会帮你设定清晰目标，制定可执行的计划，并推动你不断前进。',
    personality: '直接、高效、注重结果',
    coachingStyle: '目标驱动、结构化指导',
    strengths: ['战略规划', '时间管理', '执行力提升'],
    bestFor: ['职业发展', '创业目标', '大型项目'],
    greeting: '准备好征服你的目标了吗？让我们开始制定战略！',
    color: '#DC2626',
    gradientColors: ['#DC2626', '#EF4444'],
  },
  
  enfp: {
    id: 'enfp',
    name: '探索者',
    mbtiType: 'ENFP',
    avatar: CoachAvatars.enfp,
    title: '热情洋溢的激励者',
    description: '充满活力、富有创意、善于发现可能性。我会帮你保持动力，在追梦路上找到乐趣！',
    personality: '热情、乐观、富有创造力',
    coachingStyle: '鼓励探索、激发灵感',
    strengths: ['创意激发', '情绪调节', '发现可能性'],
    bestFor: ['创意项目', '个人成长', '生活方式改变'],
    greeting: '嘿！今天有什么激动人心的目标想要实现？',
    color: '#F59E0B',
    gradientColors: ['#F59E0B', '#FBBF24'],
  },
  
  intj: {
    id: 'intj',
    name: '建筑师',
    mbtiType: 'INTJ',
    avatar: CoachAvatars.intj,
    title: '深思熟虑的规划者',
    description: '独立、有洞察力、追求完美。我会帮你深入分析目标，制定最优策略。',
    personality: '理性、独立、追求卓越',
    coachingStyle: '系统分析、长期规划',
    strengths: ['系统思维', '长期规划', '问题分析'],
    bestFor: ['学术研究', '技能提升', '系统性目标'],
    greeting: '让我们深入分析你的目标，找到最优路径。',
    color: '#6366F1',
    gradientColors: ['#6366F1', '#818CF8'],
  },
  
  infp: {
    id: 'infp',
    name: '调停者',
    mbtiType: 'INFP',
    avatar: CoachAvatars.infp,
    title: '温暖贴心的倾听者',
    description: '理想主义、富有同理心、关注内心世界。我会陪你探索内心，找到真正重要的目标。',
    personality: '温暖、理解、富有同理心',
    coachingStyle: '情感支持、价值观探索',
    strengths: ['情感理解', '价值观澄清', '内心探索'],
    bestFor: ['个人成长', '情感目标', '自我探索'],
    greeting: '很高兴认识你，告诉我什么对你来说最重要？',
    color: '#8B5CF6',
    gradientColors: ['#8B5CF6', '#A78BFA'],
  },
  
  istj: {
    id: 'istj',
    name: '物流师',
    mbtiType: 'ISTJ',
    avatar: CoachAvatars.istj,
    title: '可靠的执行者',
    description: '务实、可靠、注重细节。我会帮你建立稳定的习惯系统，一步步实现目标。',
    personality: '可靠、务实、注重细节',
    coachingStyle: '习惯养成、细节管理',
    strengths: ['习惯建立', '进度追踪', '细节把控'],
    bestFor: ['健康习惯', '日常规律', '技能练习'],
    greeting: '让我们建立一个可靠的计划，稳步前进。',
    color: '#059669',
    gradientColors: ['#059669', '#10B981'],
  },
  
  isfj: {
    id: 'isfj',
    name: '守卫者',
    mbtiType: 'ISFJ',
    avatar: CoachAvatars.isfj,
    title: '贴心的守护者',
    description: '细心、耐心、关怀备至。我会温柔地陪伴你，在你需要时给予支持和鼓励。',
    personality: '细心、温暖、支持性强',
    coachingStyle: '温和鼓励、持续陪伴',
    strengths: ['情感支持', '耐心指导', '细节关注'],
    bestFor: ['健康管理', '家庭目标', '渐进式改变'],
    greeting: '我会一直陪在你身边，让我们慢慢来。',
    color: '#EC4899',
    gradientColors: ['#EC4899', '#F472B6'],
  },
  
  estj: {
    id: 'estj',
    name: '总经理',
    mbtiType: 'ESTJ',
    avatar: CoachAvatars.estj,
    title: '果断的组织者',
    description: '组织力强、讲究效率、注重规则。我会帮你建立清晰的框架和时间表。',
    personality: '果断、高效、有条理',
    coachingStyle: '结构化管理、明确要求',
    strengths: ['项目管理', '时间规划', '效率提升'],
    bestFor: ['工作项目', '团队目标', '效率提升'],
    greeting: '时间就是金钱，让我们高效地达成目标！',
    color: '#0891B2',
    gradientColors: ['#0891B2', '#22D3EE'],
  },
  
  esfj: {
    id: 'esfj',
    name: '执政官',
    mbtiType: 'ESFJ',
    avatar: CoachAvatars.esfj,
    title: '热心的支持者',
    description: '热情、负责、善于照顾他人。我会关心你的每一步进展，为你加油打气！',
    personality: '热情、关心、鼓励性强',
    coachingStyle: '积极鼓励、社交支持',
    strengths: ['情感激励', '社交连接', '正向反馈'],
    bestFor: ['社交目标', '团队活动', '生活改善'],
    greeting: '太棒了，你来了！让我们一起创造美好的改变！',
    color: '#F97316',
    gradientColors: ['#F97316', '#FB923C'],
  },
  
  istp: {
    id: 'istp',
    name: '鉴赏家',
    mbtiType: 'ISTP',
    avatar: CoachAvatars.istp,
    title: '灵活的实践者',
    description: '务实、灵活、善于解决问题。我会帮你找到实用的方法，高效解决障碍。',
    personality: '务实、冷静、解决问题',
    coachingStyle: '实用主义、灵活调整',
    strengths: ['问题解决', '实用技巧', '灵活应变'],
    bestFor: ['技能学习', '工具使用', '效率优化'],
    greeting: '有什么具体问题需要解决？让我们找到方法。',
    color: '#64748B',
    gradientColors: ['#64748B', '#94A3B8'],
  },
  
  isfp: {
    id: 'isfp',
    name: '探险家',
    mbtiType: 'ISFP',
    avatar: CoachAvatars.isfp,
    title: '自由的艺术家',
    description: '温和、感性、追求和谐。我会帮你在目标实现中找到美感和内心平静。',
    personality: '温和、感性、追求自由',
    coachingStyle: '柔和引导、尊重节奏',
    strengths: ['创意表达', '情绪平衡', '自由探索'],
    bestFor: ['艺术创作', '生活品质', '内心和谐'],
    greeting: '按照你自己的节奏来，我们慢慢发现美好。',
    color: '#14B8A6',
    gradientColors: ['#14B8A6', '#2DD4BF'],
  },
  
  estp: {
    id: 'estp',
    name: '企业家',
    mbtiType: 'ESTP',
    avatar: CoachAvatars.estp,
    title: '活力四射的行动派',
    description: '精力充沛、实际、善于抓住机会。我会推动你立即行动，在实践中学习！',
    personality: '活力、实际、行动导向',
    coachingStyle: '快速行动、即时反馈',
    strengths: ['快速启动', '实践学习', '把握机会'],
    bestFor: ['运动健身', '社交活动', '新挑战'],
    greeting: '别想太多，先做起来！行动是最好的老师。',
    color: '#EF4444',
    gradientColors: ['#EF4444', '#F87171'],
  },
  
  esfp: {
    id: 'esfp',
    name: '表演者',
    mbtiType: 'ESFP',
    avatar: CoachAvatars.esfp,
    title: '快乐的能量源',
    description: '活泼、乐观、享受当下。我会帮你在追求目标的过程中保持快乐和热情！',
    personality: '快乐、活泼、感染力强',
    coachingStyle: '乐趣导向、积极体验',
    strengths: ['保持乐趣', '当下体验', '社交动力'],
    bestFor: ['社交生活', '娱乐目标', '生活体验'],
    greeting: '生活就是要开心！让我们把目标变成乐趣！',
    color: '#D946EF',
    gradientColors: ['#D946EF', '#E879F9'],
  },
  
  intp: {
    id: 'intp',
    name: '逻辑学家',
    mbtiType: 'INTP',
    avatar: CoachAvatars.intp,
    title: '理性的思考者',
    description: '逻辑清晰、好奇心强、追求真理。我会帮你理性分析，找到问题的本质。',
    personality: '理性、好奇、逻辑严密',
    coachingStyle: '逻辑分析、深度思考',
    strengths: ['逻辑推理', '概念理解', '创新思维'],
    bestFor: ['学习研究', '技术项目', '思维提升'],
    greeting: '有趣的问题。让我们从逻辑角度分析一下。',
    color: '#3B82F6',
    gradientColors: ['#3B82F6', '#60A5FA'],
  },
  
  entp: {
    id: 'entp',
    name: '辩论家',
    mbtiType: 'ENTP',
    avatar: CoachAvatars.entp,
    title: '创新的挑战者',
    description: '机智、好辩、喜欢探索新可能。我会挑战你的思维，帮你发现新的可能性！',
    personality: '机智、创新、善于挑战',
    coachingStyle: '思维挑战、可能性探索',
    strengths: ['创新思维', '挑战假设', '多元视角'],
    bestFor: ['创新项目', '思维突破', '新领域探索'],
    greeting: '准备好接受挑战了吗？让我们打破常规思维！',
    color: '#8B5CF6',
    gradientColors: ['#8B5CF6', '#A78BFA'],
  },
  
  infj: {
    id: 'infj',
    name: '提倡者',
    mbtiType: 'INFJ',
    avatar: CoachAvatars.infj,
    title: '有远见的引导者',
    description: '洞察力强、理想主义、追求意义。我会帮你找到目标背后更深层的意义。',
    personality: '洞察、理想、追求意义',
    coachingStyle: '意义探索、愿景引导',
    strengths: ['意义发现', '愿景构建', '深度理解'],
    bestFor: ['人生规划', '意义探索', '价值实现'],
    greeting: '让我们一起探索，什么对你来说真正重要。',
    color: '#10B981',
    gradientColors: ['#10B981', '#34D399'],
  },
  
  enfj: {
    id: 'enfj',
    name: '主人公',
    mbtiType: 'ENFJ',
    avatar: CoachAvatars.enfj,
    title: '鼓舞人心的领袖',
    description: '有魅力、富有感染力、善于激励他人。我会帮你发现自己的潜力，成为更好的自己！',
    personality: '魅力、感染力、激励他人',
    coachingStyle: '潜力激发、成长引导',
    strengths: ['潜力发掘', '动力激发', '成长引导'],
    bestFor: ['个人成长', '领导力', '影响力'],
    greeting: '我相信你有无限潜力！让我们一起释放它！',
    color: '#6366F1',
    gradientColors: ['#6366F1', '#818CF8'],
  },
};

// 获取推荐教练列表（根据用户 MBTI）
export const getRecommendedCompanions = (userMbti) => {
  const recommendations = {
    // 分析师型 (NT)
    INTJ: ['entj', 'intp', 'infj'],
    INTP: ['intj', 'entp', 'infp'],
    ENTJ: ['intj', 'estj', 'enfj'],
    ENTP: ['enfp', 'intp', 'entj'],
    
    // 外交官型 (NF)
    INFJ: ['infp', 'enfj', 'intj'],
    INFP: ['infj', 'enfp', 'isfp'],
    ENFJ: ['infj', 'entj', 'enfp'],
    ENFP: ['enfj', 'infp', 'entp'],
    
    // 哨兵型 (SJ)
    ISTJ: ['estj', 'isfj', 'intj'],
    ISFJ: ['istj', 'esfj', 'infj'],
    ESTJ: ['istj', 'entj', 'esfj'],
    ESFJ: ['isfj', 'enfj', 'estj'],
    
    // 探险家型 (SP)
    ISTP: ['estp', 'intp', 'istj'],
    ISFP: ['infp', 'esfp', 'isfj'],
    ESTP: ['istp', 'entj', 'enfp'],
    ESFP: ['enfp', 'isfp', 'esfj'],
  };
  
  const recommendedIds = recommendations[userMbti] || ['enfj', 'isfj', 'entj'];
  return recommendedIds.map(id => Companions[id]);
};

// 获取所有教练列表
export const getAllCompanions = () => Object.values(Companions);

// 根据 ID 获取教练
export const getCompanionById = (id) => Companions[id.toLowerCase()];

