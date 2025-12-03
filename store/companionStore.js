/**
 * AI 教练状态管理
 * 
 * 管理当前选中的教练、教练列表、推荐等
 */

import { create } from 'zustand';
import { storage, STORAGE_KEYS } from '../utils/storage';
import { Companions, getRecommendedCompanions } from '../constants/companions';

/**
 * @typedef {Object} Companion
 * @property {string} id - 教练 ID
 * @property {string} name - 教练名称
 * @property {string} mbtiType - MBTI 类型
 * @property {any} avatar - 头像资源
 * @property {string} title - 标题
 * @property {string} description - 描述
 * @property {string} personality - 人格特质
 * @property {string} coachingStyle - 指导风格
 * @property {string[]} strengths - 优势
 * @property {string[]} bestFor - 适合场景
 * @property {string} greeting - 问候语
 * @property {string} color - 主题色
 * @property {string[]} gradientColors - 渐变色
 */

export const useCompanionStore = create((set, get) => ({
  // ==================== 状态 ====================
  
  /** @type {Companion|null} 当前选中的教练 */
  currentCompanion: null,
  
  /** @type {Companion[]} 推荐的教练列表 */
  recommendedCompanions: [],
  
  /** @type {boolean} 是否已初始化 */
  isInitialized: false,
  
  // ==================== Actions ====================
  
  /**
   * 初始化教练状态
   * 从本地存储加载已选择的教练
   */
  initialize: async () => {
    try {
      const savedCompanionId = await storage.get(STORAGE_KEYS.SELECTED_COMPANION);
      
      if (savedCompanionId && Companions[savedCompanionId]) {
        set({
          currentCompanion: Companions[savedCompanionId],
          isInitialized: true,
        });
      } else {
        // 默认使用 ENFJ 教练
        set({
          currentCompanion: Companions.enfj,
          isInitialized: true,
        });
      }
    } catch (error) {
      console.error('Initialize companion error:', error);
      set({
        currentCompanion: Companions.enfj,
        isInitialized: true,
      });
    }
  },
  
  /**
   * 选择教练
   * @param {string} companionId - 教练 ID
   */
  selectCompanion: async (companionId) => {
    const companion = Companions[companionId];
    
    if (!companion) {
      console.error('Companion not found:', companionId);
      return { success: false, error: 'Companion not found' };
    }
    
    try {
      // 保存到本地存储
      await storage.set(STORAGE_KEYS.SELECTED_COMPANION, companionId);
      
      // 更新状态
      set({ currentCompanion: companion });
      
      return { success: true };
    } catch (error) {
      console.error('Select companion error:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 根据用户 MBTI 更新推荐教练
   * @param {string} userMbti - 用户 MBTI 类型
   */
  updateRecommendations: (userMbti) => {
    const recommendations = getRecommendedCompanions(userMbti);
    set({ recommendedCompanions: recommendations });
  },
  
  /**
   * 获取所有教练列表
   * @returns {Companion[]} 教练列表
   */
  getAllCompanions: () => {
    return Object.values(Companions);
  },
  
  /**
   * 根据 ID 获取教练
   * @param {string} companionId - 教练 ID
   * @returns {Companion|null} 教练信息
   */
  getCompanionById: (companionId) => {
    return Companions[companionId] || null;
  },
  
  /**
   * 获取当前教练的问候语
   * @returns {string} 问候语
   */
  getGreeting: () => {
    const { currentCompanion } = get();
    return currentCompanion?.greeting || '你好！有什么我可以帮助你的吗？';
  },
  
  /**
   * 按 MBTI 类型分组获取教练
   * @returns {Object} 分组后的教练
   */
  getCompanionsByMbtiGroup: () => {
    const companions = Object.values(Companions);
    
    return {
      analysts: companions.filter(c => 
        ['INTJ', 'INTP', 'ENTJ', 'ENTP'].includes(c.mbtiType)
      ),
      diplomats: companions.filter(c => 
        ['INFJ', 'INFP', 'ENFJ', 'ENFP'].includes(c.mbtiType)
      ),
      sentinels: companions.filter(c => 
        ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'].includes(c.mbtiType)
      ),
      explorers: companions.filter(c => 
        ['ISTP', 'ISFP', 'ESTP', 'ESFP'].includes(c.mbtiType)
      ),
    };
  },
}));