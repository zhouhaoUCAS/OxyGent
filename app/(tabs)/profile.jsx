/**
 * 个人中心页面
 * 
 * 功能：
 * - 用户信息展示
 * - 设置入口
 * - 退出登录
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// 组件
import { Card } from '../../components/';
import { Avatar } from '../../components/';

// Hooks 和状态
import { useAuthStore } from '../../store/authStore';
import { useCompanionStore } from '../../store/companionStore';
import { useGoalStore } from '../../store/goalStore';
import { useAuth } from '../../hooks/useAuth';

// 工具
import { Colors } from '../../constants/colors';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const user = useAuthStore(state => state.user);
  const currentCompanion = useCompanionStore(state => state.currentCompanion);
  const { goals, stats } = useGoalStore(state => ({ goals: state.goals, stats: state.stats }));
  const { logout } = useAuth();
  
  // 处理退出登录
  const handleLogout = () => {
    Alert.alert(
      '退出登录',
      '确定要退出登录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '退出',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };
  
  // 菜单项
  const menuItems = [
    {
      icon: 'person-outline',
      title: '个人资料',
      onPress: () => router.push('/settings/profile'),
    },
    {
      icon: 'people-outline',
      title: '我的教练',
      subtitle: currentCompanion?.name,
      onPress: () => router.push('/settings/companion'),
    },
    {
      icon: 'notifications-outline',
      title: '提醒设置',
      onPress: () => router.push('/settings/notifications'),
    },
    {
      icon: 'color-palette-outline',
      title: '主题设置',
      onPress: () => router.push('/settings/theme'),
    },
    {
      icon: 'shield-checkmark-outline',
      title: '隐私设置',
      onPress: () => router.push('/settings/privacy'),
    },
    {
      icon: 'help-circle-outline',
      title: '帮助与反馈',
      onPress: () => router.push('/settings/help'),
    },
    {
      icon: 'information-circle-outline',
      title: '关于',
      onPress: () => router.push('/settings/about'),
    },
  ];
  
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 用户信息卡片 */}
        <LinearGradient
          colors={Colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.userCard}
        >
          <View style={styles.userInfo}>
            <Avatar
              source={user?.avatar}
              name={user?.name}
              size="xl"
              style={styles.avatar}
            />
            <View style={styles.userTexts}>
              <Text style={styles.userName}>{user?.name || '未设置昵称'}</Text>
              <Text style={styles.userEmail}>{user?.email}</Text>
            </View>
          </View>
          
          {/* 用户统计 */}
          <View style={styles.userStats}>
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{stats?.activeGoals || 0}</Text>
              <Text style={styles.userStatLabel}>活跃目标</Text>
            </View>
            <View style={styles.userStatDivider} />
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{stats?.todayCompleted || 0}</Text>
              <Text style={styles.userStatLabel}>今日完成</Text>
            </View>
            <View style={styles.userStatDivider} />
            <View style={styles.userStat}>
              <Text style={styles.userStatValue}>{stats?.currentStreak || 0}</Text>
              <Text style={styles.userStatLabel}>连续天数</Text>
            </View>
          </View>
        </LinearGradient>
        
        {/* 当前教练 */}
        {currentCompanion && (
          <Card
            style={styles.companionCard}
            onPress={() => router.push('/settings/companion')}
          >
            <View style={styles.companionContent}>
              <Image
                source={currentCompanion.avatar}
                style={styles.companionAvatar}
              />
              <View style={styles.companionInfo}>
                <Text style={styles.companionLabel}>我的 AI 教练</Text>
                <Text style={styles.companionName}>{currentCompanion.name}</Text>
                <Text style={styles.companionMbti}>{currentCompanion.mbtiType}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textTertiary}
              />
            </View>
          </Card>
        )}
        
        {/* 菜单列表 */}
        <Card style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              onPress={item.onPress}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
              ]}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuItemIcon}>
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={Colors.primary}
                  />
                </View>
                <View>
                  <Text style={styles.menuItemTitle}>{item.title}</Text>
                  {item.subtitle && (
                    <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                  )}
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textTertiary}
              />
            </TouchableOpacity>
          ))}
        </Card>
        
        {/* 退出登录按钮 */}
        <TouchableOpacity
          onPress={handleLogout}
          style={styles.logoutButton}
        >
          <Ionicons name="log-out-outline" size={20} color={Colors.error} />
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>
        
        {/* 版本信息 */}
        <Text style={styles.version}>版本 1.0.0</Text>
      </ScrollView>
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
  userCard: {
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  userTexts: {
    marginLeft: 16,
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 12,
    paddingVertical: 16,
  },
  userStat: {
    alignItems: 'center',
    flex: 1,
  },
  userStatValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  userStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  userStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  companionCard: {
    marginBottom: 16,
  },
  companionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companionAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  companionInfo: {
    flex: 1,
  },
  companionLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginBottom: 2,
  },
  companionName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  companionMbti: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  menuCard: {
    marginBottom: 16,
    paddingVertical: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 4,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuItemTitle: {
    fontSize: 15,
    color: Colors.text,
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 15,
    color: Colors.error,
    fontWeight: '500',
    marginLeft: 8,
  },
  version: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginBottom: 20,
  },
});