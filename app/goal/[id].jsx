/**
 * 目标详情页面
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaContainer } from '../../components/';
import { Header } from '../../components/';
import { Card } from '../../components/';
import { Button } from '../../components/';
import { ProgressBar } from '../../components/';
import { CheckInButton } from '../../components/goals/CheckInButton';
import { StreakBadge } from '../../components/goals/StreakBadge';
import { Loading } from '../../components/';
import { useGoals } from '../../hooks/useGoals';
import { Colors } from '../../constants/colors';
import { formatDate } from '../../utils/date';

export default function GoalDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  
  const {
    goals,
    todayProgress,
    isLoading,
    checkIn,
    remove: deleteGoal,
  } = useGoals();
  
  // 获取当前目标
  const goal = goals.find(g => g.id === id);
  const progress = todayProgress.byGoal?.[id] || {
    current: 0,
    target: goal?.dailyTarget || 1,
    percentage: 0,
  };
  const isCompleted = progress.current >= progress.target;
  
  // 处理打卡
  const handleCheckIn = async () => {
    await checkIn(id);
  };
  
  // 执行删除的实际逻辑
  const handleDeleteConfirmed = async () => {
    console.log('[GoalDetail] 用户确认删除，执行删除操作...');
    try {
      const result = await deleteGoal(id);
      console.log('[GoalDetail] 删除结果:', result);

      if (result && result.success) {
        console.log('[GoalDetail] 删除成功，返回主页');
        router.replace('/(tabs)');
      } else {
        const errorMsg = result?.error || '删除失败，请稍后重试';
        console.error('[GoalDetail] 删除失败:', errorMsg);
        Alert.alert('错误', errorMsg);
      }
    } catch (error) {
      console.error('[GoalDetail] 删除异常:', error);
      Alert.alert('错误', error.message || '删除失败，请稍后重试');
    }
  };

  // 处理删除
  const handleDelete = () => {
    console.log('[GoalDetail] handleDelete 被调用，目标 ID:', id);

    // Web 平台使用原生 confirm
    if (Platform.OS === 'web') {
      console.log('[GoalDetail] Web 平台，使用 window.confirm');
      const confirmed = confirm('确定要删除这个目标吗？所有相关的打卡记录也会被删除。');
      console.log('[GoalDetail] confirm 结果:', confirmed);

      if (confirmed) {
        handleDeleteConfirmed();
      } else {
        console.log('[GoalDetail] 用户取消删除');
      }
      return;
    }

    // 移动平台使用 Alert
    Alert.alert(
      '删除目标',
      '确定要删除这个目标吗？所有相关的打卡记录也会被删除。',
      [
        {
          text: '取消',
          style: 'cancel',
          onPress: () => console.log('[GoalDetail] 用户取消删除')
        },
        {
          text: '删除',
          style: 'destructive',
          onPress: handleDeleteConfirmed,
        },
      ]
    );
  };
  
  // 处理编辑
  const handleEdit = () => {
    router.push(`/goal/edit/${id}`);
  };
  
  if (isLoading && !goal) {
    return <Loading type="fullscreen" />;
  }
  
  if (!goal) {
    return (
      <SafeAreaContainer style={styles.container}>
        <Header title="目标详情" showBack />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>目标不存在</Text>
          <Button title="返回" onPress={() => router.back()} />
        </View>
      </SafeAreaContainer>
    );
  }
  
  return (
    <SafeAreaContainer style={styles.container} edges={{ top: true, bottom: false }}>
      <Header
        title=""
        showBack
        transparent
        rightAction={
          <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
            <Ionicons name="create-outline" size={24} color={Colors.white} />
          </TouchableOpacity>
        }
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 顶部渐变区域 */}
        <LinearGradient
          colors={[goal.color || Colors.primary, `${goal.color}CC` || Colors.primaryDark]}
          style={styles.headerGradient}
        >
          <View style={styles.goalHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name={goal.icon || 'flag'} size={32} color={Colors.white} />
            </View>
            <Text style={styles.goalName}>{goal.name}</Text>
            {goal.description && (
              <Text style={styles.goalDescription}>{goal.description}</Text>
            )}
            
            {/* 连续打卡 */}
            {goal.currentStreak > 0 && (
              <StreakBadge streak={goal.currentStreak} size="large" style={styles.streakBadge} />
            )}
          </View>
        </LinearGradient>
        
        {/* 今日进度 */}
        <Card style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>今日进度</Text>
            <Text style={styles.progressValue}>
              {progress.current} / {progress.target}
            </Text>
          </View>
          <ProgressBar
            progress={progress.percentage}
            height={8}
            progressColor={goal.color}
            gradient={false}
          />
          
          {/* 打卡按钮 */}
          <View style={styles.checkInSection}>
            <CheckInButton
              isCompleted={isCompleted}
              onPress={handleCheckIn}
              color={goal.color}
              size="large"
            />
            <Text style={styles.checkInHint}>
              {isCompleted ? '今日目标已完成！' : '点击打卡'}
            </Text>
          </View>
        </Card>
        
        {/* 统计数据 */}
        <Card style={styles.statsCard}>
          <Text style={styles.cardTitle}>统计数据</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{goal.totalCheckIns || 0}</Text>
              <Text style={styles.statLabel}>总打卡</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{goal.currentStreak || 0}</Text>
              <Text style={styles.statLabel}>当前连续</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{goal.longestStreak || 0}</Text>
              <Text style={styles.statLabel}>最长连续</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{goal.completionRate || 0}%</Text>
              <Text style={styles.statLabel}>完成率</Text>
            </View>
          </View>
        </Card>
        
        {/* 目标信息 */}
        <Card style={styles.infoCard}>
          <Text style={styles.cardTitle}>目标信息</Text>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>打卡频率</Text>
            <Text style={styles.infoValue}>
              {goal.frequency === 'daily' ? '每天' : 
               goal.frequency === 'weekly' ? '每周' : '自定义'}
            </Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>每日目标</Text>
            <Text style={styles.infoValue}>{goal.dailyTarget} 次</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>创建时间</Text>
            <Text style={styles.infoValue}>
              {formatDate(new Date(goal.createdAt), 'YYYY年M月D日')}
            </Text>
          </View>
          
          {goal.reminderEnabled && (
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>提醒时间</Text>
              <Text style={styles.infoValue}>
                {new Date(goal.reminderTime).toLocaleTimeString('zh-CN', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
          )}
        </Card>
        
        {/* 删除按钮 */}
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <Ionicons name="trash-outline" size={20} color={Colors.error} />
          <Text style={styles.deleteText}>删除目标</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaContainer>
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
    paddingBottom: 40,
  },
  editButton: {
    padding: 8,
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 24,
    marginBottom: -20,
  },
  goalHeader: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  goalName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 8,
  },
  goalDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 16,
  },
  streakBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  progressCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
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
    color: Colors.text,
  },
  progressValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  checkInSection: {
    alignItems: 'center',
    marginTop: 24,
  },
  checkInHint: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 12,
  },
  statsCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statItem: {
    width: '25%',
    alignItems: 'center',
    paddingVertical: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  infoCard: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginTop: 8,
    paddingVertical: 14,
  },
  deleteText: {
    fontSize: 15,
    color: Colors.error,
    marginLeft: 8,
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
});