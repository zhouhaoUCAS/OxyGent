/**
 * 目标卡片组件
 * 
 * 功能：
 * - 显示目标信息
 * - 显示今日进度
 * - 打卡按钮
 * - 连续天数徽章
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { ProgressBar } from '../common/ProgressBar';
import { StreakBadge } from './StreakBadge';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} GoalCardProps
 * @property {Object} goal - 目标对象
 * @property {Object} progress - 今日进度 { current, target, percentage }
 * @property {boolean} isCompleted - 今日是否已完成
 * @property {Function} onPress - 点击卡片回调
 * @property {Function} onCheckIn - 打卡回调
 * @property {Object} style - 自定义样式
 */

export const GoalCard = ({
  goal,
  progress,
  isCompleted,
  onPress,
  onCheckIn,
  style,
}) => {
  // 处理打卡
  const handleCheckIn = () => {
    if (isCompleted) return;
    hapticFeedback('success');
    onCheckIn?.(goal.id);
  };
  
  return (
    <TouchableOpacity
      onPress={() => onPress?.(goal)}
      activeOpacity={0.7}
      style={[styles.container, style]}
    >
      {/* 左侧颜色条 */}
      <View
        style={[
          styles.colorBar,
          { backgroundColor: goal.color || Colors.primary },
        ]}
      />
      
      <View style={styles.content}>
        {/* 顶部信息 */}
        <View style={styles.header}>
          {/* 图标和标题 */}
          <View style={styles.titleRow}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: `${goal.color}20` || Colors.primaryLight },
              ]}
            >
              <Ionicons
                name={goal.icon || 'flag'}
                size={20}
                color={goal.color || Colors.primary}
              />
            </View>
            <View style={styles.titleContent}>
              <Text style={styles.title} numberOfLines={1}>
                {goal.name}
              </Text>
              {goal.description && (
                <Text style={styles.description} numberOfLines={1}>
                  {goal.description}
                </Text>
              )}
            </View>
          </View>
          
          {/* 连续天数徽章 */}
          {goal.currentStreak > 0 && (
            <StreakBadge streak={goal.currentStreak} />
          )}
        </View>
        
        {/* 进度条 */}
        <View style={styles.progressSection}>
          <ProgressBar
            progress={progress?.percentage || 0}
            height={6}
            progressColor={goal.color || Colors.primary}
            gradient={false}
          />
          <Text style={styles.progressText}>
            {progress?.current || 0} / {progress?.target || 1}
          </Text>
        </View>
        
        {/* 底部操作区 */}
        <View style={styles.footer}>
          {/* 提醒时间 */}
          {goal.reminderTime && (
            <View style={styles.reminderInfo}>
              <Ionicons
                name="alarm-outline"
                size={14}
                color={Colors.textTertiary}
              />
              <Text style={styles.reminderText}>{goal.reminderTime}</Text>
            </View>
          )}
          
          {/* 打卡按钮 */}
          <TouchableOpacity
            onPress={handleCheckIn}
            disabled={isCompleted}
            style={styles.checkInButton}
          >
            {isCompleted ? (
              <View style={styles.completedButton}>
                <Ionicons
                  name="checkmark-circle"
                  size={32}
                  color={Colors.success}
                />
              </View>
            ) : (
              <LinearGradient
                colors={[goal.color || Colors.primary, `${goal.color}CC` || Colors.primaryDark]}
                style={styles.checkInGradient}
              >
                <Ionicons
                  name="add"
                  size={24}
                  color={Colors.white}
                />
              </LinearGradient>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 12,
  },
  colorBar: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  titleContent: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 8,
    minWidth: 40,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderText: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginLeft: 4,
  },
  checkInButton: {
    marginLeft: 'auto',
  },
  checkInGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  completedButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});