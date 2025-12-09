/**
 * AI 助手客户端
 * 
 * 功能说明：
 * - 封装与 AI 后端的通信
 * - 提供对话、目标分析等 AI 功能
 * - 通过 Supabase Edge Functions 调用 OpenAI API
 * 
 * 注意：为了安全，OpenAI API Key 存储在后端，
 * 前端通过 Supabase Edge Functions 进行代理调用
 */

import { supabase } from './supabase';
import { Companions } from '../constants/companions';
import { storage, STORAGE_KEYS } from '../utils/storage';

/**
 * AI 消息角色类型
 * @typedef {'user'|'assistant'|'system'} MessageRole
 */

/**
 * 对话消息结构
 * @typedef {Object} ChatMessage
 * @property {MessageRole} role - 消息角色
 * @property {string} content - 消息内容
 */

/**
 * 构建系统提示词
 * @param {Object} companion - 教练信息
 * @param {Object} userContext - 用户上下文
 * @returns {string} 系统提示词
 */
const buildSystemPrompt = (companion, userContext = {}) => {
  const { name, personality, coachingStyle, greeting } = companion;
  const { userName, currentGoals, recentProgress } = userContext;
  
  return `你是 SoulGoal 应用中的 AI 目标教练"${name}"。

## 你的人格特质
${personality}

## 你的指导风格
${coachingStyle}

## 核心职责
1. 帮助用户设定清晰、可衡量的目标
2. 提供个性化的激励和支持
3. 帮助用户克服困难和挫折
4. 庆祝用户的每一个进步
5. 引导用户进行自我反思

## 交互规则
- 始终保持友好、支持性的语气
- 回复要简洁有力，通常控制在 2-4 句话
- 适时使用 emoji 增加亲和力
- 在用户完成目标时给予真诚的肯定
- 当用户遇到困难时，提供实用建议而非空洞鼓励
- 记住用户之前分享的信息，体现连续性

${userName ? `## 用户信息\n用户名称：${userName}` : ''}
${currentGoals?.length ? `\n当前目标：${currentGoals.map(g => g.name).join('、')}` : ''}
${recentProgress ? `\n近期进展：${recentProgress}` : ''}

开场白风格参考：${greeting}`;
};

/**
 * 直接调用 OpenAI API
 * @param {ChatMessage[]} messages - 消息数组
 * @param {Object} options - 配置选项
 * @returns {Promise<string>} AI 回复内容
 */
const callOpenAIDirect = async (messages, options = {}) => {
  const { model = 'gpt-4o-mini', temperature = 0.7, max_tokens = 500 } = options;

  // 获取存储的 API Key
  const apiKey = await storage.get(STORAGE_KEYS.OPENAI_API_KEY);

  if (!apiKey) {
    throw new Error('未配置 OpenAI API Key，请在设置中配置');
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature,
        max_tokens,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'OpenAI API 调用失败');
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('OpenAI direct call error:', error);
    throw error;
  }
};

/**
 * 发送对话消息并获取 AI 回复
 * @param {ChatMessage[]} messages - 对话历史
 * @param {Object} options - 配置选项
 * @param {string} options.companionId - 教练 ID
 * @param {Object} options.userContext - 用户上下文信息
 * @returns {Promise<string>} AI 回复内容
 */
export const sendChatMessage = async (messages, options = {}) => {
  const { companionId = 'enfj', userContext = {} } = options;

  // 获取教练信息
  const companion = Companions[companionId] || Companions.enfj;

  // 构建系统提示词
  const systemPrompt = buildSystemPrompt(companion, userContext);

  // 准备消息数组
  const formattedMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map(msg => ({
      role: msg.role,
      content: msg.content,
    })),
  ];

  try {
    // 首先尝试使用本地配置的 API Key
    const apiKey = await storage.get(STORAGE_KEYS.OPENAI_API_KEY);

    if (apiKey) {
      // 使用直接调用
      return await callOpenAIDirect(formattedMessages, {
        model: 'gpt-4o-mini',
        temperature: 0.7,
        max_tokens: 500,
      });
    }

    // 否则使用 Supabase Edge Function
    const { data, error } = await supabase.functions.invoke('chat-completion', {
      body: {
        messages: formattedMessages,
        model: 'gpt-4o-mini',
        temperature: 0.7,
        max_tokens: 500,
      },
    });

    if (error) throw error;

    return data.content;
  } catch (error) {
    console.error('AI chat error:', error);
    throw new Error(error.message || 'AI 服务暂时不可用，请稍后重试');
  }
};

/**
 * 分析目标并提供建议
 * @param {string} goalDescription - 目标描述
 * @param {string} companionId - 教练 ID
 * @returns {Promise<Object>} 分析结果
 */
export const analyzeGoal = async (goalDescription, companionId = 'enfj') => {
  const companion = Companions[companionId] || Companions.enfj;
  
  const prompt = `作为目标教练"${companion.name}"，请分析以下目标并提供建议：

目标描述：${goalDescription}

请以 JSON 格式回复，包含以下字段：
{
  "isSmartGoal": boolean, // 是否符合 SMART 原则
  "suggestions": string[], // 优化建议（最多3条）
  "improvedGoal": string, // 优化后的目标描述
  "difficulty": "easy" | "medium" | "hard", // 难度评估
  "estimatedDays": number, // 预估完成天数
  "milestones": string[] // 里程碑建议（最多3个）
}`;

  try {
    const { data, error } = await supabase.functions.invoke('chat-completion', {
      body: {
        messages: [
          { role: 'system', content: '你是一个专业的目标规划助手，请严格以 JSON 格式回复。' },
          { role: 'user', content: prompt },
        ],
        model: 'gpt-4o-mini',
        temperature: 0.5,
        max_tokens: 800,
      },
    });
    
    if (error) throw error;
    
    // 解析 JSON 响应
    const jsonMatch = data.content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Invalid response format');
  } catch (error) {
    console.error('Goal analysis error:', error);
    // 返回默认分析结果
    return {
      isSmartGoal: true,
      suggestions: ['目标设定良好，继续保持！'],
      improvedGoal: goalDescription,
      difficulty: 'medium',
      estimatedDays: 30,
      milestones: [],
    };
  }
};

/**
 * 生成每日激励语
 * @param {Object} context - 上下文信息
 * @param {string} context.userName - 用户名
 * @param {number} context.streak - 连续天数
 * @param {string} context.companionId - 教练 ID
 * @returns {Promise<string>} 激励语
 */
export const generateDailyMotivation = async (context = {}) => {
  const { userName = '朋友', streak = 0, companionId = 'enfj' } = context;
  const companion = Companions[companionId] || Companions.enfj;
  
  const prompt = `作为目标教练"${companion.name}"，为用户生成一条简短的每日激励语。

用户信息：
- 称呼：${userName}
- 连续打卡：${streak} 天

要求：
- 1-2句话，不超过50字
- 体现你的人格特质（${companion.personality}）
- 如果连续天数大于7，适当表扬坚持
- 使用1-2个恰当的 emoji`;

  try {
    const { data, error } = await supabase.functions.invoke('chat-completion', {
      body: {
        messages: [
          { role: 'user', content: prompt },
        ],
        model: 'gpt-4o-mini',
        temperature: 0.9,
        max_tokens: 100,
      },
    });
    
    if (error) throw error;
    
    return data.content;
  } catch (error) {
    console.error('Daily motivation error:', error);
    // 返回默认激励语
    const defaultMessages = [
      '新的一天，新的开始！💪',
      '今天也要加油哦！✨',
      '相信自己，你可以的！🌟',
      '每一步都在靠近目标！🎯',
    ];
    return defaultMessages[Math.floor(Math.random() * defaultMessages.length)];
  }
};

/**
 * 生成目标完成庆祝语
 * @param {Object} goal - 目标信息
 * @param {string} companionId - 教练 ID
 * @returns {Promise<string>} 庆祝语
 */
export const generateCelebration = async (goal, companionId = 'enfj') => {
  const companion = Companions[companionId] || Companions.enfj;
  
  const prompt = `作为目标教练"${companion.name}"，用户刚刚完成了一个目标：

目标名称：${goal.name}
连续完成：${goal.streak || 0} 天

请生成一条庆祝消息，2-3句话，体现你的指导风格，使用2-3个emoji。`;

  try {
    const { data, error } = await supabase.functions.invoke('chat-completion', {
      body: {
        messages: [
          { role: 'user', content: prompt },
        ],
        model: 'gpt-4o-mini',
        temperature: 0.8,
        max_tokens: 150,
      },
    });
    
    if (error) throw error;
    
    return data.content;
  } catch (error) {
    console.error('Celebration message error:', error);
    return '太棒了！目标完成！继续保持！🎉✨';
  }
};

export default {
  sendChatMessage,
  analyzeGoal,
  generateDailyMotivation,
  generateCelebration,
};