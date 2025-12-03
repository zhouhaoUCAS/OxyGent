/**
 * 目标服务
 * 
 * 处理目标相关的 API 调用
 */

import { supabase } from '../lib/supabase';

export const goalService = {
  /**
   * 获取用户的所有目标
   * @param {string} userId - 用户 ID
   * @param {Object} options - 查询选项
   * @returns {Promise<Array>} 目标列表
   */
  getGoals: async (userId, options = {}) => {
    const { includeInactive = false } = options;
    
    let query = supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (!includeInactive) {
      query = query.eq('is_active', true);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 获取单个目标详情
   * @param {string} goalId - 目标 ID
   * @returns {Promise<Object>} 目标详情
   */
  getGoalById: async (goalId) => {
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('id', goalId)
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 创建目标
   * @param {Object} goalData - 目标数据
   * @returns {Promise<Object>} 创建的目标
   */
  createGoal: async (goalData) => {
    const { data, error } = await supabase
      .from('goals')
      .insert(goalData)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 更新目标
   * @param {string} goalId - 目标 ID
   * @param {Object} updates - 更新数据
   * @returns {Promise<Object>} 更新后的目标
   */
  updateGoal: async (goalId, updates) => {
    const { data, error } = await supabase
      .from('goals')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', goalId)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 删除目标（软删除）
   * @param {string} goalId - 目标 ID
   * @returns {Promise<void>}
   */
  deleteGoal: async (goalId) => {
    const { error } = await supabase
      .from('goals')
      .update({ is_active: false })
      .eq('id', goalId);
    
    if (error) throw error;
  },
  
  /**
   * 永久删除目标
   * @param {string} goalId - 目标 ID
   * @returns {Promise<void>}
   */
  hardDeleteGoal: async (goalId) => {
    // 先删除相关的打卡记录
    await supabase
      .from('check_ins')
      .delete()
      .eq('goal_id', goalId);
    
    // 再删除目标
    const { error } = await supabase
      .from('goals')
      .delete()
      .eq('id', goalId);
    
    if (error) throw error;
  },
  
  /**
   * 打卡
   * @param {Object} checkInData - 打卡数据
   * @returns {Promise<Object>} 打卡记录
   */
  checkIn: async (checkInData) => {
    const { data, error } = await supabase
      .from('check_ins')
      .insert(checkInData)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 获取打卡记录
   * @param {string} goalId - 目标 ID
   * @param {Object} options - 查询选项
   * @returns {Promise<Array>} 打卡记录列表
   */
  getCheckIns: async (goalId, options = {}) => {
    const { startDate, endDate, limit = 30 } = options;
    
    let query = supabase
      .from('check_ins')
      .select('*')
      .eq('goal_id', goalId)
      .order('date', { ascending: false })
      .limit(limit);
    
    if (startDate) {
      query = query.gte('date', startDate);
    }
    
    if (endDate) {
      query = query.lte('date', endDate);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 获取今日打卡记录
   * @param {string} userId - 用户 ID
   * @param {string} date - 日期 (YYYY-MM-DD)
   * @returns {Promise<Array>} 今日打卡列表
   */
  getTodayCheckIns: async (userId, date) => {
    const { data, error } = await supabase
      .from('check_ins')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date);
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 更新打卡记录
   * @param {string} checkInId - 打卡 ID
   * @param {Object} updates - 更新数据
   * @returns {Promise<Object>} 更新后的打卡记录
   */
  updateCheckIn: async (checkInId, updates) => {
    const { data, error } = await supabase
      .from('check_ins')
      .update(updates)
      .eq('id', checkInId)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
};