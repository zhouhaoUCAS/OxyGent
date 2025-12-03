/**
 * 下拉刷新 Hook
 * 
 * 提供统一的下拉刷新逻辑
 */

import { useState, useCallback } from 'react';

/**
 * 下拉刷新 Hook
 * @param {Function} onRefresh - 刷新函数
 * @param {Object} options - 配置选项
 * @param {number} options.minDuration - 最小刷新时间（毫秒）
 * @returns {Object} 刷新状态和方法
 */
export const useRefresh = (onRefresh, options = {}) => {
  const { minDuration = 500 } = options;
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  /**
   * 执行刷新
   * 确保刷新动画至少显示 minDuration 毫秒
   */
  const refresh = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    
    const startTime = Date.now();
    
    try {
      await onRefresh();
    } catch (error) {
      console.error('Refresh error:', error);
    }
    
    // 确保最小刷新时间
    const elapsed = Date.now() - startTime;
    if (elapsed < minDuration) {
      await new Promise(resolve => setTimeout(resolve, minDuration - elapsed));
    }
    
    setIsRefreshing(false);
  }, [onRefresh, isRefreshing, minDuration]);
  
  return {
    isRefreshing,
    refresh,
  };
};