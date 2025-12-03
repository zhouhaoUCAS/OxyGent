/**
 * AI 教练 Hook
 * 
 * 提供教练选择和管理功能
 */

import { useCallback, useEffect } from 'react';
import { useCompanionStore } from '../store/companionStore';
import { useAuthStore } from '../store/authStore';
import { hapticFeedback } from '../utils/helpers';

/**
 * 教练管理 Hook
 * @returns {Object} 教练状态和方法
 */
export const useCompanion = () => {
  const { user } = useAuthStore();
  
  const {
    currentCompanion,
    recommendedCompanions,
    isInitialized,
    initialize,
    selectCompanion,
    updateRecommendations,
    getAllCompanions,
    getCompanionById,
    getGreeting,
    getCompanionsByMbtiGroup,
  } = useCompanionStore();
  
  // 初始化
  useEffect(() => {
    if (!isInitialized) {
      initialize();
    }
  }, [isInitialized, initialize]);
  
  // 根据用户 MBTI 更新推荐
  useEffect(() => {
    if (user?.mbtiType) {
      updateRecommendations(user.mbtiType);
    }
  }, [user?.mbtiType, updateRecommendations]);
  
  /**
   * 选择新教练
   */
  const select = useCallback(async (companionId) => {
    const result = await selectCompanion(companionId);
    
    if (result.success) {
      hapticFeedback('success');
    }
    
    return result;
  }, [selectCompanion]);
  
  /**
   * 获取所有教练列表
   */
  const allCompanions = getAllCompanions();
  
  /**
   * 获取按 MBTI 分组的教练
   */
  const companionGroups = getCompanionsByMbtiGroup();
  
  return {
    // 状态
    currentCompanion,
    recommendedCompanions,
    allCompanions,
    companionGroups,
    isInitialized,
    
    // 方法
    select,
    getCompanionById,
    getGreeting,
  };
};