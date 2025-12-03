/**
 * 聊天服务
 * 
 * 处理 AI 对话相关的 API 调用
 */

import { supabase } from '../lib/supabase';

export const chatService = {
  /**
   * 获取用户的对话列表
   * @param {string} userId - 用户 ID
   * @param {Object} options - 查询选项
   * @returns {Promise<Array>} 对话列表
   */
  getConversations: async (userId, options = {}) => {
    const { limit = 20 } = options;
    
    const { data, error } = await supabase
      .from('conversations')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 获取对话详情及消息
   * @param {string} conversationId - 对话 ID
   * @returns {Promise<Object>} 对话详情
   */
  getConversationWithMessages: async (conversationId) => {
    // 获取对话信息
    const { data: conversation, error: convError } = await supabase
      .from('conversations')
      .select('*')
      .eq('id', conversationId)
      .single();
    
    if (convError) throw convError;
    
    // 获取消息列表
    const { data: messages, error: msgError } = await supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });
    
    if (msgError) throw msgError;
    
    return {
      ...conversation,
      messages,
    };
  },
  
  /**
   * 创建新对话
   * @param {Object} data - 对话数据
   * @returns {Promise<Object>} 创建的对话
   */
  createConversation: async (data) => {
    const { data: conversation, error } = await supabase
      .from('conversations')
      .insert(data)
      .select()
      .single();
    
    if (error) throw error;
    
    return conversation;
  },
  
  /**
   * 更新对话
   * @param {string} conversationId - 对话 ID
   * @param {Object} updates - 更新数据
   * @returns {Promise<Object>} 更新后的对话
   */
  updateConversation: async (conversationId, updates) => {
    const { data, error } = await supabase
      .from('conversations')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', conversationId)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 删除对话
   * @param {string} conversationId - 对话 ID
   * @returns {Promise<void>}
   */
  deleteConversation: async (conversationId) => {
    // 先删除消息
    await supabase
      .from('messages')
      .delete()
      .eq('conversation_id', conversationId);
    
    // 再删除对话
    const { error } = await supabase
      .from('conversations')
      .delete()
      .eq('id', conversationId);
    
    if (error) throw error;
  },
  
  /**
   * 添加消息
   * @param {Object} messageData - 消息数据
   * @returns {Promise<Object>} 创建的消息
   */
  addMessage: async (messageData) => {
    const { data, error } = await supabase
      .from('messages')
      .insert(messageData)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 获取对话的消息列表
   * @param {string} conversationId - 对话 ID
   * @param {Object} options - 查询选项
   * @returns {Promise<Array>} 消息列表
   */
  getMessages: async (conversationId, options = {}) => {
    const { limit = 50, before } = options;
    
    let query = supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .limit(limit);
    
    if (before) {
      query = query.lt('created_at', before);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    return data;
  },
};