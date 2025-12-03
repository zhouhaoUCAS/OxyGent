/**
 * 认证状态管理
 * 
 * 管理用户登录状态、用户信息、token 等
 */

import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import { storage, secureStorage, STORAGE_KEYS } from '../utils/storage';

/**
 * @typedef {Object} User
 * @property {string} id - 用户 ID
 * @property {string} email - 邮箱
 * @property {string} name - 用户名
 * @property {string|null} avatar - 头像 URL
 * @property {string|null} mbtiType - MBTI 类型
 * @property {boolean} onboardingCompleted - 是否完成引导
 * @property {number} totalPoints - 总积分
 * @property {number} level - 等级
 * @property {string} createdAt - 创建时间
 */

/**
 * @typedef {Object} AuthState
 * @property {User|null} user - 当前用户
 * @property {boolean} isAuthenticated - 是否已登录
 * @property {boolean} isLoading - 是否加载中
 * @property {boolean} isInitialized - 是否已初始化
 * @property {string|null} error - 错误信息
 */

export const useAuthStore = create((set, get) => ({
  // ==================== 状态 ====================
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,
  
  // ==================== Actions ====================
  
  /**
   * 初始化认证状态
   * 应用启动时调用，检查是否有有效会话
   */
  initialize: async () => {
    set({ isLoading: true, error: null });
    
    try {
      // 获取当前会话
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) throw error;
      
      if (session?.user) {
        // 获取用户详细信息
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        const user = {
          id: session.user.id,
          email: session.user.email,
          name: profile?.name || session.user.email?.split('@')[0],
          avatar: profile?.avatar_url,
          mbtiType: profile?.mbti_type,
          onboardingCompleted: profile?.onboarding_completed || false,
          totalPoints: profile?.total_points || 0,
          level: profile?.level || 1,
          createdAt: profile?.created_at,
        };
        
        set({
          user,
          isAuthenticated: true,
          isLoading: false,
          isInitialized: true,
        });
      } else {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
          isInitialized: true,
        });
      }
    } catch (error) {
      console.error('Auth initialize error:', error);
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
        isInitialized: true,
        error: error.message,
      });
    }
  },
  
  /**
   * 邮箱密码登录
   * @param {string} email - 邮箱
   * @param {string} password - 密码
   */
  signInWithEmail: async (email, password) => {
    set({ isLoading: true, error: null });
    
    try {
      console.log('[AuthStore] signInWithEmail 开始...');
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      console.log('[AuthStore] supabase 返回:', { data: !!data, error });
      
      if (error) throw error;
      
      // 获取用户详细信息
      if (data?.user) {
        console.log('[AuthStore] 获取 profile...');
        
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();
        
        console.log('[AuthStore] profile 结果:', { profile: !!profile, profileError });
        
        const user = {
          id: data.user.id,
          email: data.user.email,
          name: profile?.name || data.user.email?.split('@')[0],
          avatar: profile?.avatar_url,
          mbtiType: profile?.mbti_type,
          onboardingCompleted: profile?.onboarding_completed || false,
          totalPoints: profile?.total_points || 0,
          level: profile?.level || 1,
          createdAt: profile?.created_at,
        };
        
        set({
          user,
          isAuthenticated: true,
          isLoading: false,  // 确保设置为 false
          isInitialized: true,
        });
        
        console.log('[AuthStore] 登录成功，状态已更新');
      }
      
      return { success: true };
    } catch (error) {
      console.error('[AuthStore] signInWithEmail error:', error);
      set({ 
        isLoading: false,  // 确保错误时也设置为 false
        error: error.message 
      });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 邮箱密码注册
   * @param {string} email - 邮箱
   * @param {string} password - 密码
   * @param {string} name - 用户名
   */
  signUpWithEmail: async (email, password, name) => {
    set({ isLoading: true, error: null });
    
    try {
      // 注册用户
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });
      
      if (error) throw error;
      
      // 创建用户 profile
      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          name,
          email,
          onboarding_completed: false,
          total_points: 0,
          level: 1,
        });
      }
      
      set({ isLoading: false });
      
      return { success: true, user: data.user };
    } catch (error) {
      console.error('Sign up error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 退出登录
   */
  signOut: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const { error } = await supabase.auth.signOut();
      
      if (error) throw error;
      
      // 清除本地存储
      await storage.remove(STORAGE_KEYS.USER_DATA);
      await storage.remove(STORAGE_KEYS.SELECTED_COMPANION);
      
      set({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
      
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 发送密码重置邮件
   * @param {string} email - 邮箱
   */
  resetPassword: async (email) => {
    set({ isLoading: true, error: null });
    
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'soulgoal://reset-password',
      });
      
      if (error) throw error;
      
      set({ isLoading: false });
      return { success: true };
    } catch (error) {
      console.error('Reset password error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 更新用户信息
   * @param {Partial<User>} updates - 要更新的字段
   */
  updateProfile: async (updates) => {
    const { user } = get();
    if (!user) return { success: false, error: 'Not authenticated' };
    
    set({ isLoading: true, error: null });
    
    try {
      // 准备数据库更新数据
      const dbUpdates = {};
      if (updates.name !== undefined) dbUpdates.name = updates.name;
      if (updates.avatar !== undefined) dbUpdates.avatar_url = updates.avatar;
      if (updates.mbtiType !== undefined) dbUpdates.mbti_type = updates.mbtiType;
      if (updates.onboardingCompleted !== undefined) {
        dbUpdates.onboarding_completed = updates.onboardingCompleted;
      }
      
      // 更新数据库
      const { error } = await supabase
        .from('profiles')
        .update(dbUpdates)
        .eq('id', user.id);
      
      if (error) throw error;
      
      // 更新本地状态
      set({
        user: { ...user, ...updates },
        isLoading: false,
      });
      
      return { success: true };
    } catch (error) {
      console.error('Update profile error:', error);
      set({ isLoading: false, error: error.message });
      return { success: false, error: error.message };
    }
  },
  
  /**
   * 增加用户积分
   * @param {number} points - 要增加的积分
   */
  addPoints: async (points) => {
    const { user } = get();
    if (!user) return;
    
    const newPoints = user.totalPoints + points;
    
    // 计算新等级
    const newLevel = calculateLevel(newPoints);
    
    try {
      await supabase
        .from('profiles')
        .update({
          total_points: newPoints,
          level: newLevel,
        })
        .eq('id', user.id);
      
      set({
        user: {
          ...user,
          totalPoints: newPoints,
          level: newLevel,
        },
      });
    } catch (error) {
      console.error('Add points error:', error);
    }
  },
  
  /**
   * 清除错误信息
   */
  clearError: () => set({ error: null }),
  
  /**
   * 设置用户（用于外部更新）
   * @param {User|null} user - 用户信息
   */
  setUser: (user) => set({ user, isAuthenticated: !!user }),
}));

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