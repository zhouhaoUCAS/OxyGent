/**
 * 首页 - 目标列表
 * 
 * 功能：
 * - 显示今日目标和进度
 * - 快速打卡
 * - 添加新目标入口
 * - 今日激励语
 */

import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// 组件
import { GoalCard } from '../../components/goals/GoalCard';
import { EmptyState } from '../../components/';
import { Loading } from '../../components/';

// Hooks 和状态
import { useGoals } from '../../hooks/useGoals';
import { useAuthStore } from '../../store/authStore';
import { useCompanionStore } from '../../store/companionStore';

// 工具
import { Colors } from '../../constants/colors';
import { formatDate } from '../../utils/date';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // 用户信息
  const user = useAuthStore(state => state.user);
  
  // 当前教练
  const currentCompanion = useCompanionStore(state => state.currentCompanion);
  
  // 目标数据
  const {
    goals,
    todayProgress,
    isLoading,
    isRefreshing,
    refresh,
    checkIn,
  } = useGoals();
  
  // 初始加载
  useEffect(() => {
    refresh();
  }, []);
  
  // 处理打卡
  const handleCheckIn = useCallback(async (goalId) => {
    await checkIn(goalId);
  }, [checkIn]);
  
  // 处理目标点击
  const handleGoalPress = useCallback((goal) => {
    router.push(`/goal/${goal.id}`);
  }, [router]);
  
  // 获取问候语
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 12) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };
  
  // 计算今日完成率
  const completionRate = todayProgress.total > 0
    ? Math.round((todayProgress.completed / todayProgress.total) * 100)
    : 0;
  
  if (isLoading && goals.length === 0) {
    return <Loading type="fullscreen" message="加载中..." />;
  }
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={Colors.primary}
          />
        }
      >
        {/* 头部问候区域 */}
        <View style={styles.header}>
          <View style={styles.greetingSection}>
            <Text style={styles.greeting}>
              {getGreeting()}，{user?.name || '朋友'}
            </Text>
            <Text style={styles.date}>{formatDate(new Date(), 'YYYY年M月D日 dddd')}</Text>
          </View>
          
          {/* 设置按钮 */}
          <TouchableOpacity
            onPress={() => router.push('/settings')}
            style={styles.settingsButton}
          >
            <Ionicons name="settings-outline" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
        
        {/* 今日进度卡片 */}
        <LinearGradient
          colors={Colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.progressCard}
        >
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>今日进度</Text>
            <Text style={styles.progressPercent}>{completionRate}%</Text>
          </View>
          
          {/* 进度条 */}
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${completionRate}%` },
              ]}
            />
          </View>
          
          <View style={styles.progressStats}>
            <View style={styles.progressStat}>
              <Text style={styles.progressStatValue}>{todayProgress.completed}</Text>
              <Text style={styles.progressStatLabel}>已完成</Text>
            </View>
            <View style={styles.progressStatDivider} />
            <View style={styles.progressStat}>
              <Text style={styles.progressStatValue}>{todayProgress.total - todayProgress.completed}</Text>
              <Text style={styles.progressStatLabel}>待完成</Text>
            </View>
            <View style={styles.progressStatDivider} />
            <View style={styles.progressStat}>
              <Text style={styles.progressStatValue}>{todayProgress.streak || 0}</Text>
              <Text style={styles.progressStatLabel}>连续天数</Text>
            </View>
          </View>
          
          {/* 教练激励语 */}
          {currentCompanion && (
            <View style={styles.motivationSection}>
              <Text style={styles.motivationText}>
                "{currentCompanion.encouragements?.[0] || '今天也要加油哦！'}"
              </Text>
              <Text style={styles.motivationAuthor}>—— {currentCompanion.name}</Text>
            </View>
          )}
        </LinearGradient>
        
        {/* 目标列表标题 */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>我的目标</Text>
          <TouchableOpacity
            onPress={() => router.push('/goal/create')}
            style={styles.addButton}
          >
            <Ionicons name="add-circle" size={28} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        
        {/* 目标列表 */}
        {goals.length === 0 ? (
          <EmptyState
            icon="flag-outline"
            title="还没有目标"
            description="设定你的第一个目标，开始追踪你的进步吧"
            actionText="创建目标"
            onAction={() => router.push('/goal/create')}
          />
        ) : (
          <View style={styles.goalsList}>
            {goals.map((goal) => {
              const progress = todayProgress.byGoal?.[goal.id] || {
                current: 0,
                target: goal.dailyTarget || 1,
                percentage: 0,
              };
              const isCompleted = progress.current >= progress.target;
              
              return (
                <GoalCard
                  key={goal.id}
                  goal={goal}
                  progress={progress}
                  isCompleted={isCompleted}
                  onPress={handleGoalPress}
                  onCheckIn={handleCheckIn}
                />
              );
            })}
          </View>
        )}
      </ScrollView>
      
      {/* 浮动添加按钮 */}
      {goals.length > 0 && (
        <TouchableOpacity
          onPress={() => router.push('/goal/create')}
          style={styles.fab}
        >
          <LinearGradient
            colors={Colors.gradients.primary}
            style={styles.fabGradient}
          >
            <Ionicons name="add" size={28} color={Colors.white} />
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  settingsButton: {
    padding: 8,
  },
  progressCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  progressPercent: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.white,
    borderRadius: 4,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressStat: {
    alignItems: 'center',
  },
  progressStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  progressStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  motivationSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    padding: 12,
  },
  motivationText: {
    fontSize: 14,
    color: Colors.white,
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: 4,
  },
  motivationAuthor: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'right',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  addButton: {
    padding: 4,
  },
  goalsList: {
    // 目标卡片列表容器
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  fabGradient: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
});