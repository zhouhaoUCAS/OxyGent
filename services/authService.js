/**
 * 认证服务
 * 
 * 处理用户认证相关的 API 调用
 */

import { supabase } from '../lib/supabase';

export const authService = {
  /**
   * 邮箱密码登录
   * @param {string} email - 邮箱
   * @param {string} password - 密码
   * @returns {Promise<Object>} 登录结果
   */
  signInWithEmail: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.toLowerCase().trim(),
      password,
    });
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 邮箱密码注册
   * @param {string} email - 邮箱
   * @param {string} password - 密码
   * @param {Object} metadata - 用户元数据
   * @returns {Promise<Object>} 注册结果
   */
  signUpWithEmail: async (email, password, metadata = {}) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.toLowerCase().trim(),
      password,
      options: {
        data: metadata,
      },
    });
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 退出登录
   * @returns {Promise<void>}
   */
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
  
  /**
   * 发送密码重置邮件
   * @param {string} email - 邮箱
   * @returns {Promise<void>}
   */
  resetPassword: async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.toLowerCase().trim(),
      {
        redirectTo: 'soulgoal://reset-password',
      }
    );
    
    if (error) throw error;
  },
  
  /**
   * 更新密码
   * @param {string} newPassword - 新密码
   * @returns {Promise<void>}
   */
  updatePassword: async (newPassword) => {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    
    if (error) throw error;
  },
  
  /**
   * 获取当前会话
   * @returns {Promise<Object|null>} 会话信息
   */
  getSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) throw error;
    return session;
  },
  
  /**
   * 获取当前用户
   * @returns {Promise<Object|null>} 用户信息
   */
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  },
  
  /**
   * 刷新会话
   * @returns {Promise<Object>} 新会话信息
   */
  refreshSession: async () => {
    const { data, error } = await supabase.auth.refreshSession();
    if (error) throw error;
    return data;
  },
};