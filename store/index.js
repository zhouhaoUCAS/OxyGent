/**
 * 状态管理导出文件
 * 
 * 使用 Zustand 进行状态管理，相比 Redux 更轻量、更简洁
 * 每个功能模块独立一个 store，通过此文件统一导出
 */

export { useAuthStore } from './authStore';
export { useGoalStore } from './goalStore';
export { useChatStore } from './chatStore';
export { useCompanionStore } from './companionStore';
export { useSettingsStore } from './settingsStore';