/**
 * 聊天功能 Hook
 * 
 * 提供与 AI 教练对话的功能
 */

import { useCallback, useEffect, useRef } from 'react';
import { useChatStore } from '../store/chatStore';
import { useAuthStore } from '../store/authStore';
import { useCompanionStore } from '../store/companionStore';
import { hapticFeedback } from '../utils/helpers';

/**
 * 聊天 Hook
 * @returns {Object} 聊天状态和方法
 */
export const useChat = () => {
  const { user } = useAuthStore();
  const { currentCompanion } = useCompanionStore();
  
  const {
    currentConversation,
    conversations,
    isLoading,
    isTyping,
    error,
    fetchConversations,
    loadConversation,
    createConversation,
    sendMessage,
    retryMessage,
    deleteConversation,
    clearCurrentConversation,
    clearError,
  } = useChatStore();
  
  // 用于滚动到底部的引用
  const scrollRef = useRef(null);
  
  // 加载对话历史
  useEffect(() => {
    if (user?.id) {
      fetchConversations(user.id);
    }
  }, [user?.id, fetchConversations]);
  
  /**
   * 开始新对话
   */
  const startNewConversation = useCallback(async () => {
    if (!user?.id || !currentCompanion?.id) {
      return { success: false, error: 'Not ready' };
    }
    
    try {
      const conversation = await createConversation(user.id, currentCompanion.id);
      hapticFeedback('light');
      return { success: true, conversation };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [user?.id, currentCompanion?.id, createConversation]);
  
  /**
   * 加载已有对话
   */
  const openConversation = useCallback(async (conversationId) => {
    await loadConversation(conversationId);
  }, [loadConversation]);
  
  /**
   * 发送消息
   */
  const send = useCallback(async (content) => {
    if (!content.trim()) return { success: false, error: 'Empty message' };
    
    // 如果没有当前对话，先创建一个
    if (!currentConversation) {
      const result = await startNewConversation();
      if (!result.success) return result;
    }
    
    try {
      // 构建上下文
      const context = {
        userName: user?.name,
        currentGoals: [], // 可以从 goalStore 获取
      };
      
      await sendMessage(content.trim(), context);
      
      // 轻微触觉反馈
      hapticFeedback('light');
      
      return { success: true };
    } catch (error) {
      hapticFeedback('error');
      return { success: false, error: error.message };
    }
  }, [currentConversation, user, startNewConversation, sendMessage]);
  
  /**
   * 重发失败的消息
   */
  const retry = useCallback(async (messageId) => {
    try {
      await retryMessage(messageId);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [retryMessage]);
  
  /**
   * 删除对话
   */
  const remove = useCallback(async (conversationId) => {
    const result = await deleteConversation(conversationId);
    
    if (result.success) {
      hapticFeedback('medium');
    }
    
    return result;
  }, [deleteConversation]);
  
  /**
   * 获取当前对话的消息
   */
  const messages = currentConversation?.messages || [];
  
  /**
   * 滚动到最新消息
   */
  const scrollToBottom = useCallback((animated = true) => {
    if (scrollRef.current) {
      scrollRef.current.scrollToEnd({ animated });
    }
  }, []);
  
  return {
    // 状态
    currentConversation,
    conversations,
    messages,
    isLoading,
    isTyping,
    error,
    
    // 引用
    scrollRef,
    
    // 方法
    startNewConversation,
    openConversation,
    send,
    retry,
    remove,
    clearCurrentConversation,
    scrollToBottom,
    clearError,
  };
};