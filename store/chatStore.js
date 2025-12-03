/**
 * 聊天状态管理
 * 
 * 管理与 AI 教练的对话历史、消息发送等
 */

import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { sendChatMessage } from '../lib/ai';
import { generateId } from '../utils/helpers';

/**
 * @typedef {Object} Message
 * @property {string} id - 消息 ID
 * @property {string} conversationId - 对话 ID
 * @property {'user'|'assistant'} role - 消息角色
 * @property {string} content - 消息内容
 * @property {string} createdAt - 创建时间
 * @property {'sending'|'sent'|'error'} status - 发送状态
 */

/**
 * @typedef {Object} Conversation
 * @property {string} id - 对话 ID
 * @property {string} userId - 用户 ID
 * @property {string} companionId - 教练 ID
 * @property {string} title - 对话标题
 * @property {Message[]} messages - 消息列表
 * @property {string} createdAt - 创建时间
 * @property {string} updatedAt - 更新时间
 */

export const useChatStore = create((set, get) => ({
  // ==================== 状态 ====================
  
  /** @type {Conversation|null} 当前对话 */
  currentConversation: null,
  
  /** @type {Conversation[]} 对话历史列表 */
  conversations: [],
  
  /** @type {boolean} 是否正在加载 */
  isLoading: false,
  
  /** @type {boolean} AI 是否正在输入 */
  isTyping: false,
  
  /** @type {string|null} 错误信息 */
  error: null,
  
  // ==================== Actions ====================
  
  /**
   * 获取用户的对话历史
   * @param {string} userId - 用户 ID
   */
  fetchConversations: async (userId) => {
    set({ isLoading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('conversations')
        .select(`
          id,
          user_id,
          companion_id,
          title,
          created_at,
          updated_at
        `)
        .eq('user_id', userId)
        .order('updated_at', { ascending: false })
        .limit(20);
      
      if (error) throw error;
      
      const conversations = data.map(formatConversationFromDB);
      
      set({ conversations, isLoading: false });
    } catch (error) {
      console.error('Fetch conversations error:', error);
      set({ isLoading: false, error: error.message });
    }
  },
  
  /**
   * 加载指定对话的消息
   * @param {string} conversationId - 对话 ID
   */
  loadConversation: async (conversationId) => {
    set({ isLoading: true, error: null });
    
    try {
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
      
      const currentConversation = {
        ...formatConversationFromDB(conversation),
        messages: messages.map(formatMessageFromDB),
      };
      
      set({ currentConversation, isLoading: false });
    } catch (error) {
      console.error('Load conversation error:', error);
      set({ isLoading: false, error: error.message });
    }
  },
  
  /**
   * 创建新对话
   * @param {string} userId - 用户 ID
   * @param {string} companionId - 教练 ID
   * @returns {Promise<Conversation>} 新创建的对话
   */
  createConversation: async (userId, companionId) => {
    set({ isLoading: true, error: null });
    
    try {
      const { data, error } = await supabase
        .from('conversations')
        .insert({
          user_id: userId,
          companion_id: companionId,
          title: '新对话',
        })
        .select()
        .single();
      
      if (error) throw error;
      
      const newConversation = {
        ...formatConversationFromDB(data),
        messages: [],
      };
      
      set(state => ({
        currentConversation: newConversation,
        conversations: [newConversation, ...state.conversations],
        isLoading: false,
      }));
      
      return newConversation;
    } catch (error) {
      console.error('Create conversation error:', error);
      set({ isLoading: false, error: error.message });
      throw error;
    }
  },
  
  /**
   * 发送消息
   * @param {string} content - 消息内容
   * @param {Object} context - 上下文信息
   */
  sendMessage: async (content, context = {}) => {
    const { currentConversation } = get();
    
    if (!currentConversation) {
      throw new Error('No active conversation');
    }
    
    // 创建用户消息（本地先显示）
    const userMessage = {
      id: generateId(),
      conversationId: currentConversation.id,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
      status: 'sending',
    };
    
    // 更新本地状态，添加用户消息
    set(state => ({
      currentConversation: {
        ...state.currentConversation,
        messages: [...state.currentConversation.messages, userMessage],
      },
    }));
    
    try {
      // 保存用户消息到数据库
      const { data: savedUserMsg, error: userMsgError } = await supabase
        .from('messages')
        .insert({
          conversation_id: currentConversation.id,
          role: 'user',
          content,
        })
        .select()
        .single();
      
      if (userMsgError) throw userMsgError;
      
      // 更新消息状态为已发送
      set(state => ({
        currentConversation: {
          ...state.currentConversation,
          messages: state.currentConversation.messages.map(m =>
            m.id === userMessage.id
              ? { ...formatMessageFromDB(savedUserMsg), status: 'sent' }
              : m
          ),
        },
      }));
      
      // 显示 AI 正在输入
      set({ isTyping: true });
      
      // 准备消息历史（最近10条）
      const messageHistory = get()
        .currentConversation.messages.slice(-10)
        .map(m => ({ role: m.role, content: m.content }));
      
      // 调用 AI 获取回复
      const aiResponse = await sendChatMessage(messageHistory, {
        companionId: currentConversation.companionId,
        userContext: context,
      });
      
      // 保存 AI 回复到数据库
      const { data: savedAiMsg, error: aiMsgError } = await supabase
        .from('messages')
        .insert({
          conversation_id: currentConversation.id,
          role: 'assistant',
          content: aiResponse,
        })
        .select()
        .single();
      
      if (aiMsgError) throw aiMsgError;
      
      // 更新对话的更新时间和标题（如果是第一条消息）
      const isFirstMessage = get().currentConversation.messages.length <= 2;
      if (isFirstMessage) {
        // 用第一条消息作为标题
        const title = content.length > 20 
          ? content.substring(0, 20) + '...' 
          : content;
        
        await supabase
          .from('conversations')
          .update({ title, updated_at: new Date().toISOString() })
          .eq('id', currentConversation.id);
      } else {
        await supabase
          .from('conversations')
          .update({ updated_at: new Date().toISOString() })
          .eq('id', currentConversation.id);
      }
      
      // 添加 AI 回复到本地状态
      set(state => ({
        currentConversation: {
          ...state.currentConversation,
          messages: [
            ...state.currentConversation.messages,
            formatMessageFromDB(savedAiMsg),
          ],
        },
        isTyping: false,
      }));
      
    } catch (error) {
      console.error('Send message error:', error);
      
      // 标记消息发送失败
      set(state => ({
        currentConversation: {
          ...state.currentConversation,
          messages: state.currentConversation.messages.map(m =>
            m.id === userMessage.id ? { ...m, status: 'error' } : m
          ),
        },
        isTyping: false,
        error: error.message,
      }));
      
      throw error;
    }
  },
  
  /**
   * 重试发送失败的消息
   * @param {string} messageId - 消息 ID
   */
  retryMessage: async (messageId) => {
    const { currentConversation } = get();
    const message = currentConversation?.messages.find(m => m.id === messageId);
    
    if (!message || message.status !== 'error') return;
    
    // 移除失败的消息
    set(state => ({
      currentConversation: {
        ...state.currentConversation,
        messages: state.currentConversation.messages.filter(
          m => m.id !== messageId
        ),
      },
    }));
    
    // 重新发送
    await get().sendMessage(message.content);
  },
  
  /**
   * 删除对话
   * @param {string} conversationId - 对话 ID
   */
  deleteConversation: async (conversationId) => {
    try {
      // 先删除消息
      await supabase
        .from('messages')
        .delete()
        .eq('conversation_id', conversationId);
      
      // 再删除对话
      await supabase
        .from('conversations')
        .delete()
        .eq('id', conversationId);
      
      // 更新本地状态
      set(state => ({
        conversations: state.conversations.filter(c => c.id !== conversationId),
        currentConversation:
          state.currentConversation?.id === conversationId
            ? null
            : state.currentConversation,
      }));
      
      return { success: true };
    } catch (error) {
      console.error('Delete conversation error:', error);
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 清除当前对话
   */
  clearCurrentConversation: () => {
    set({ currentConversation: null });
  },
  
  /**
   * 清除错误
   */
  clearError: () => set({ error: null }),
}));

// ==================== 辅助函数 ====================

/**
 * 数据库对话格式转前端格式
 */
const formatConversationFromDB = (dbConv) => ({
  id: dbConv.id,
  userId: dbConv.user_id,
  companionId: dbConv.companion_id,
  title: dbConv.title,
  createdAt: dbConv.created_at,
  updatedAt: dbConv.updated_at,
});

/**
 * 数据库消息格式转前端格式
 */
const formatMessageFromDB = (dbMsg) => ({
  id: dbMsg.id,
  conversationId: dbMsg.conversation_id,
  role: dbMsg.role,
  content: dbMsg.content,
  createdAt: dbMsg.created_at,
  status: 'sent',
});