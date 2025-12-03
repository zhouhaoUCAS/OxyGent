// MBTI 测试问题
export const MBTIQuestions = [
  // E vs I (外向 vs 内向)
  {
    id: 1,
    dimension: 'EI',
    question: '在社交活动后，你通常会感到：',
    options: [
      { text: '精力充沛，想要更多互动', value: 'E' },
      { text: '需要独处时间来恢复精力', value: 'I' },
    ],
  },
  {
    id: 2,
    dimension: 'EI',
    question: '当遇到新环境时，你更倾向于：',
    options: [
      { text: '主动认识新朋友', value: 'E' },
      { text: '先观察环境再慢慢适应', value: 'I' },
    ],
  },
  {
    id: 3,
    dimension: 'EI',
    question: '你更喜欢的工作方式是：',
    options: [
      { text: '团队合作，多人讨论', value: 'E' },
      { text: '独立工作，专注思考', value: 'I' },
    ],
  },
  
  // S vs N (感觉 vs 直觉)
  {
    id: 4,
    dimension: 'SN',
    question: '当学习新事物时，你更关注：',
    options: [
      { text: '具体的事实和细节', value: 'S' },
      { text: '整体的概念和可能性', value: 'N' },
    ],
  },
  {
    id: 5,
    dimension: 'SN',
    question: '你更相信：',
    options: [
      { text: '亲身经历和实践验证', value: 'S' },
      { text: '直觉和第六感', value: 'N' },
    ],
  },
  {
    id: 6,
    dimension: 'SN',
    question: '当描述一件事时，你更倾向于：',
    options: [
      { text: '详细描述实际发生的事情', value: 'S' },
      { text: '概括要点，分享自己的理解', value: 'N' },
    ],
  },
  
  // T vs F (思考 vs 情感)
  {
    id: 7,
    dimension: 'TF',
    question: '做决定时，你更看重：',
    options: [
      { text: '逻辑分析和客观标准', value: 'T' },
      { text: '对他人的影响和个人价值观', value: 'F' },
    ],
  },
  {
    id: 8,
    dimension: 'TF',
    question: '当朋友遇到困难时，你更倾向于：',
    options: [
      { text: '帮助分析问题，提供解决方案', value: 'T' },
      { text: '先倾听和安慰，给予情感支持', value: 'F' },
    ],
  },
  {
    id: 9,
    dimension: 'TF',
    question: '在讨论中，你更重视：',
    options: [
      { text: '论点是否合理有据', value: 'T' },
      { text: '讨论氛围是否和谐', value: 'F' },
    ],
  },
  
  // J vs P (判断 vs 知觉)
  {
    id: 10,
    dimension: 'JP',
    question: '对于日程安排，你更喜欢：',
    options: [
      { text: '提前计划，按计划执行', value: 'J' },
      { text: '保持灵活，随机应变', value: 'P' },
    ],
  },
  {
    id: 11,
    dimension: 'JP',
    question: '面对截止日期，你通常会：',
    options: [
      { text: '提前完成，避免最后时刻的压力', value: 'J' },
      { text: '在压力下效率更高，常在最后完成', value: 'P' },
    ],
  },
  {
    id: 12,
    dimension: 'JP',
    question: '你更喜欢的生活状态是：',
    options: [
      { text: '有序、有规律、可预测', value: 'J' },
      { text: '自由、多变、充满可能', value: 'P' },
    ],
  },
];

// MBTI 类型描述
export const MBTITypeDescriptions = {
  INTJ: {
    name: '建筑师',
    title: '想象力丰富的战略家',
    description: '独立、有主见、注重效率。善于制定长期计划并坚定执行。',
  },
  INTP: {
    name: '逻辑学家',
    title: '创新的思考者',
    description: '逻辑性强、好奇心旺盛。喜欢探索理论和发现问题的本质。',
  },
  ENTJ: {
    name: '指挥官',
    title: '果断的领导者',
    description: '果断、高效、富有远见。善于组织资源达成目标。',
  },
  ENTP: {
    name: '辩论家',
    title: '聪明的探索者',
    description: '机智、有创造力。喜欢智力挑战和探索新的可能性。',
  },
  INFJ: {
    name: '提倡者',
    title: '有远见的理想主义者',
    description: '洞察力强、有原则。追求有意义的生活和深层连接。',
  },
  INFP: {
    name: '调停者',
    title: '充满想象的理想主义者',
    description: '理想主义、富有同情心。追求内心的和谐与真实。',
  },
  ENFJ: {
    name: '主人公',
    title: '有魅力的领袖',
    description: '热情、有感染力。善于激励他人，追求积极的改变。',
  },
  ENFP: {
    name: '竞选者',
    title: '热情的创意者',
    description: '热情洋溢、富有创造力。善于发现可能性和激励他人。',
  },
  ISTJ: {
    name: '物流师',
    title: '可靠的实干家',
    description: '务实、可靠、注重细节。善于建立并维护稳定的系统。',
  },
  ISFJ: {
    name: '守卫者',
    title: '温暖的守护者',
    description: '细心、负责、关怀他人。默默付出，重视稳定和谐。',
  },
  ESTJ: {
    name: '总经理',
    title: '高效的组织者',
    description: '组织能力强、讲究效率。善于管理和执行既定计划。',
  },
  ESFJ: {
    name: '执政官',
    title: '热心的照顾者',
    description: '热情、负责任。关心他人，重视和谐的人际关系。',
  },
  ISTP: {
    name: '鉴赏家',
    title: '灵活的问题解决者',
    description: '务实、灵活。善于分析问题和动手解决实际问题。',
  },
  ISFP: {
    name: '探险家',
    title: '灵活的艺术家',
    description: '温和、感性。追求自由和美感，重视当下体验。',
  },
  ESTP: {
    name: '企业家',
    title: '精力充沛的冒险者',
    description: '精力充沛、实际。善于抓住机会，喜欢行动和冒险。',
  },
  ESFP: {
    name: '表演者',
    title: '快乐的娱乐者',
    description: '活泼、乐观。享受当下，善于营造快乐的氛围。',
  },
};

// 计算 MBTI 结果
export const calculateMBTI = (answers) => {
  const counts = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  
  answers.forEach(answer => {
    counts[answer]++;
  });
  
  const mbti = 
    (counts.E >= counts.I ? 'E' : 'I') +
    (counts.S >= counts.N ? 'S' : 'N') +
    (counts.T >= counts.F ? 'T' : 'F') +
    (counts.J >= counts.P ? 'J' : 'P');
  
  return {
    type: mbti,
    description: MBTITypeDescriptions[mbti],
    scores: {
      EI: { E: counts.E, I: counts.I },
      SN: { S: counts.S, N: counts.N },
      TF: { T: counts.T, F: counts.F },
      JP: { J: counts.J, P: counts.P },
    },
  };
};