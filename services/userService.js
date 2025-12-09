/**
 * 用户服务
 * 
 * 处理用户资料相关的 API 调用
 */

import { supabase } from '../lib/supabase';

export const userService = {
  /**
   * 获取用户资料
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 用户资料
   */
  getProfile: async (userId) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 创建用户资料
   * @param {Object} profileData - 资料数据
   * @returns {Promise<Object>} 创建的资料
   */
  createProfile: async (profileData) => {
    const { data, error } = await supabase
      .from('profiles')
      .insert(profileData)
      .select()
      .single();
    
    if (error) throw error;
    
    return data;
  },
  
  /**
   * 更新用户资料
   * @param {string} userId - 用户 ID
   * @param {Object} updates - 更新数据
   * @returns {Promise<Object>} 更新后的资料
   */
  updateProfile: async (userId, updates) => {
    // 先检查用户是否存在
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', userId)
      .maybeSingle();

    if (!existingProfile) {
      throw new Error('用户资料不存在，请重新登录');
    }

    const { data, error } = await supabase
      .from('profiles')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .maybeSingle();

    if (error) throw error;

    if (!data) {
      throw new Error('更新失败，请稍后重试');
    }

    return data;
  },
  
  /**
   * 上传用户头像
   * @param {string} userId - 用户 ID
   * @param {Object} file - 文件对象
   * @returns {Promise<string>} 头像 URL
   */
  uploadAvatar: async (userId, file) => {
    const fileExt = file.uri.split('.').pop();
    const fileName = `${userId}/avatar.${fileExt}`;
    
    // 读取文件
    const response = await fetch(file.uri);
    const blob = await response.blob();
    
    // 上传到 Supabase Storage
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, blob, {
        contentType: file.type || 'image/jpeg',
        upsert: true,
      });
    
    if (uploadError) throw uploadError;
    
    // 获取公开 URL
    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);
    
    const avatarUrl = data.publicUrl;
    
    // 更新用户资料
    await userService.updateProfile(userId, { avatar_url: avatarUrl });
    
    return avatarUrl;
  },
  
  /**
   * 删除用户头像
   * @param {string} userId - 用户 ID
   * @returns {Promise<void>}
   */
  deleteAvatar: async (userId) => {
    const { error } = await supabase.storage
      .from('avatars')
      .remove([`${userId}/avatar`]);
    
    if (error) throw error;
    
    // 更新用户资料
    await userService.updateProfile(userId, { avatar_url: null });
  },
  
  /**
   * 更新用户 MBTI 类型
   * @param {string} userId - 用户 ID
   * @param {string} mbtiType - MBTI 类型
   * @returns {Promise<Object>} 更新后的资料
   */
  updateMbtiType: async (userId, mbtiType) => {
    return userService.updateProfile(userId, { mbti_type: mbtiType });
  },
  
  /**
   * 增加用户积分
   * @param {string} userId - 用户 ID
   * @param {number} points - 积分数量
   * @returns {Promise<Object>} 更新后的资料
   */
  addPoints: async (userId, points) => {
    // 先获取当前积分
    const profile = await userService.getProfile(userId);
    const currentPoints = profile.total_points || 0;
    const newPoints = currentPoints + points;
    
    // 计算新等级
    const newLevel = calculateLevel(newPoints);
    
    return userService.updateProfile(userId, {
      total_points: newPoints,
      level: newLevel,
    });
  },
  
  /**
   * 完成引导流程
   * @param {string} userId - 用户 ID
   * @returns {Promise<Object>} 更新后的资料
   */
  completeOnboarding: async (userId) => {
    return userService.updateProfile(userId, { onboarding_completed: true });
  },
};

/**
 * 根据积分计算等级
 * @param {number} points - 积分
 * @returns {number} 等级
 */
const calculateLevel = (points) => {
  const levelThresholds = [0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500];
  let level = 1;
  
  for (let i = levelThresholds.length - 1; i >= 0; i--) {
    if (points >= levelThresholds[i]) {
      level = i + 1;
      break;
    }
  }
  
  return Math.min(level, 10);
};