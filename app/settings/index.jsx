// app/settings/index.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { useAuth } from '../../hooks';

const SETTING_SECTIONS = [
  {
    title: '账号',
    items: [
      {
        id: 'profile',
        icon: 'person-outline',
        label: '个人资料',
        route: '/settings/profile',
        color: colors.primary,
      },
      {
        id: 'companion',
        icon: 'sparkles-outline',
        label: '我的教练',
        route: '/settings/companion',
        color: colors.secondary,
      },
    ],
  },
  {
    title: '偏好设置',
    items: [
      {
        id: 'notifications',
        icon: 'notifications-outline',
        label: '通知设置',
        route: '/settings/notifications',
        color: colors.warning,
      },
      {
        id: 'theme',
        icon: 'color-palette-outline',
        label: '主题设置',
        route: '/settings/theme',
        color: colors.info,
      },
    ],
  },
  {
    title: '其他',
    items: [
      {
        id: 'help',
        icon: 'help-circle-outline',
        label: '帮助与反馈',
        route: null,
        action: 'help',
        color: colors.success,
      },
      {
        id: 'about',
        icon: 'information-circle-outline',
        label: '关于我们',
        route: '/settings/about',
        color: colors.gray[500],
      },
    ],
  },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { logout, user } = useAuth();

  // 处理菜单点击
  const handleItemPress = (item) => {
    if (item.route) {
      router.push(item.route);
    } else if (item.action === 'help') {
      // 打开帮助中心或发送反馈邮件
      Alert.alert(
        '帮助与反馈',
        '请选择一个选项',
        [
          { text: '查看帮助', onPress: () => {} },
          { text: '发送反馈', onPress: () => {} },
          { text: '取消', style: 'cancel' },
        ]
      );
    }
  };

  // 处理退出登录
  const handleLogout = () => {
    Alert.alert(
      '退出登录',
      '确定要退出登录吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/welcome');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="设置" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 设置分组 */}
        {SETTING_SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card style={styles.sectionCard}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    index < section.items.length - 1 && styles.settingItemBorder,
                  ]}
                  onPress={() => handleItemPress(item)}
                >
                  <View
                    style={[styles.settingIcon, { backgroundColor: item.color + '15' }]}
                  >
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={colors.text.light}
                  />
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}

        {/* 退出登录按钮 */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>

        {/* 账号信息 */}
        <View style={styles.accountInfo}>
          <Text style={styles.accountText}>
            当前账号：{user?.email || '未登录'}
          </Text>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  settingLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.text.primary,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.error + '10',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.error,
    marginLeft: 8,
  },
  accountInfo: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  accountText: {
    fontSize: 12,
    color: colors.text.light,
  },
  bottomSpacer: {
    height: 40,
  },
});