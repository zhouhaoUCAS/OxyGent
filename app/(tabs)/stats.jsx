/**
 * 统计页面
 * 
 * 功能：
 * - 周/月统计数据
 * - 日历热力图
 * - 目标完成趋势
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// 组件
import { StatsCard } from '../../components/stats/StatsCard';
import { Loading } from '../../components/';
import { Card } from '../../components/';

// Hooks
import { useStats } from '../../hooks/useStats';

// 工具
import { Colors } from '../../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - 48 - 12) / 2;

export default function StatsScreen() {
  const insets = useSafeAreaInsets();

  // 时间范围
  const [timeRange, setTimeRange] = useState('week'); // week | month | year

  // 统计数据
  const { stats, isLoading, refresh } = useStats(timeRange);

  useEffect(() => {
    refresh();
  }, [timeRange]);

  if (isLoading && !stats) {
    return <Loading type="fullscreen" message="加载中..." />;
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* 页面标题 */}
      <View style={styles.header}>
        <Text style={styles.title}>统计</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 时间范围切换 */}
        <View style={styles.timeRangeTabs}>
          {[
            { key: 'week', label: '本周' },
            { key: 'month', label: '本月' },
            { key: 'year', label: '今年' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setTimeRange(tab.key)}
              style={[
                styles.timeRangeTab,
                timeRange === tab.key && styles.timeRangeTabActive,
              ]}
            >
              <Text
                style={[
                  styles.timeRangeTabText,
                  timeRange === tab.key && styles.timeRangeTabTextActive,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 核心统计卡片 */}
        <View style={styles.statsGrid}>
          <StatsCard
            title="完成次数"
            value={stats?.totalCheckIns || 0}
            icon="checkmark-circle-outline"
            color={Colors.success}
            style={{ width: CARD_WIDTH }}
          />
          <StatsCard
            title="完成率"
            value={`${stats?.completionRate || 0}%`}
            icon="trending-up-outline"
            color={Colors.primary}
            style={{ width: CARD_WIDTH }}
          />
          <StatsCard
            title="最长连续"
            value={`${stats?.longestStreak || 0}天`}
            icon="flame-outline"
            color="#F59E0B"
            style={{ width: CARD_WIDTH }}
          />
          <StatsCard
            title="活跃目标"
            value={stats?.activeGoals || 0}
            icon="flag-outline"
            color="#8B5CF6"
            style={{ width: CARD_WIDTH }}
          />
        </View>

        {/* 周视图 - 每日完成情况 */}
        <Card style={styles.weekViewCard}>
          <Text style={styles.cardTitle}>
            {timeRange === 'week' ? '本周' : timeRange === 'month' ? '最近7天' : '最近7天'}
          </Text>
          <View style={styles.weekDays}>
            {(stats?.weeklyData || []).map((day, index) => (
              <View key={index} style={styles.dayColumn}>
                <View style={styles.dayBarContainer}>
                  <View
                    style={[
                      styles.dayBar,
                      {
                        height: `${Math.max((day.completed / Math.max(day.total, 1)) * 100, 5)}%`,
                        backgroundColor: day.completed >= day.total
                          ? Colors.success
                          : day.completed > 0
                            ? Colors.primary
                            : Colors.backgroundSecondary,
                      },
                    ]}
                  />
                </View>
                <Text style={[
                  styles.dayLabel,
                  day.isToday && styles.dayLabelToday,
                ]}>
                  {day.label}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        {/* 目标排行 */}
        <Card style={styles.rankingCard}>
          <Text style={styles.cardTitle}>目标完成排行</Text>
          {(stats?.goalRankings || []).map((goal, index) => (
            <View key={goal.id} style={styles.rankingItem}>
              <View style={styles.rankingLeft}>
                <View
                  style={[
                    styles.rankingBadge,
                    { backgroundColor: index < 3 ? Colors.primary : Colors.backgroundSecondary },
                  ]}
                >
                  <Text style={[
                    styles.rankingNumber,
                    { color: index < 3 ? Colors.white : Colors.textSecondary },
                  ]}>
                    {index + 1}
                  </Text>
                </View>
                <Text style={styles.rankingGoalName} numberOfLines={1}>
                  {goal.name}
                </Text>
              </View>
              <Text style={styles.rankingValue}>
                {goal.completedCount} 次
              </Text>
            </View>
          ))}

          {(!stats?.goalRankings || stats.goalRankings.length === 0) && (
            <Text style={styles.emptyText}>暂无数据</Text>
          )}
        </Card>

        {/* 成就徽章 */}
        <Card style={styles.achievementsCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>成就徽章</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>查看全部</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.badgesGrid}>
            {(stats?.recentBadges || []).slice(0, 4).map((badge, index) => (
              <View key={index} style={styles.badgeItem}>
                <View style={[styles.badgeIcon, { backgroundColor: badge.color + '20' }]}>
                  <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                </View>
                <Text style={styles.badgeName} numberOfLines={1}>
                  {badge.name}
                </Text>
              </View>
            ))}

            {(!stats?.recentBadges || stats.recentBadges.length === 0) && (
              <Text style={styles.emptyText}>继续努力，解锁更多成就！</Text>
            )}
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  timeRangeTabs: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  timeRangeTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  timeRangeTabActive: {
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  timeRangeTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  timeRangeTabTextActive: {
    color: Colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
  },
  weekViewCard: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 120,
  },
  dayColumn: {
    flex: 1,
    alignItems: 'center',
  },
  dayBarContainer: {
    flex: 1,
    width: 24,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginBottom: 8,
  },
  dayBar: {
    width: '100%',
    borderRadius: 12,
  },
  dayLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  dayLabelToday: {
    color: Colors.primary,
    fontWeight: '600',
  },
  rankingCard: {
    marginBottom: 16,
  },
  rankingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rankingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankingBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rankingNumber: {
    fontSize: 12,
    fontWeight: '600',
  },
  rankingGoalName: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  rankingValue: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  achievementsCard: {
    marginBottom: 16,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  badgeItem: {
    width: '25%',
    paddingHorizontal: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  badgeEmoji: {
    fontSize: 24,
  },
  badgeName: {
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textTertiary,
    textAlign: 'center',
    paddingVertical: 16,
  },
});