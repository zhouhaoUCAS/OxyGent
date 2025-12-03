// app/settings/about.jsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Constants from 'expo-constants';

import { Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';

const APP_VERSION = Constants.expoConfig?.version || '1.0.0';
const BUILD_NUMBER = Constants.expoConfig?.ios?.buildNumber || '1';

const MENU_ITEMS = [
  {
    id: 'rate',
    icon: 'star-outline',
    title: '给我们评分',
    subtitle: '如果喜欢这个应用，请给我们五星好评',
    action: 'rate',
  },
  {
    id: 'share',
    icon: 'share-social-outline',
    title: '分享给朋友',
    subtitle: '把 SoulGoal 推荐给需要的人',
    action: 'share',
  },
  {
    id: 'feedback',
    icon: 'chatbubble-ellipses-outline',
    title: '意见反馈',
    subtitle: '告诉我们如何做得更好',
    action: 'feedback',
  },
  {
    id: 'privacy',
    icon: 'shield-checkmark-outline',
    title: '隐私政策',
    subtitle: '了解我们如何保护您的数据',
    action: 'privacy',
  },
  {
    id: 'terms',
    icon: 'document-text-outline',
    title: '服务条款',
    subtitle: '使用本应用的条款和条件',
    action: 'terms',
  },
  {
    id: 'licenses',
    icon: 'code-slash-outline',
    title: '开源许可',
    subtitle: '查看使用的开源库',
    action: 'licenses',
  },
];

const SOCIAL_LINKS = [
  { id: 'website', icon: 'globe-outline', label: '官网', url: 'https://soulgoal.app' },
  { id: 'twitter', icon: 'logo-twitter', label: 'Twitter', url: 'https://twitter.com/soulgoalapp' },
  { id: 'github', icon: 'logo-github', label: 'GitHub', url: 'https://github.com/soulgoal' },
  { id: 'email', icon: 'mail-outline', label: '邮箱', url: 'mailto:support@soulgoal.app' },
];

export default function AboutScreen() {
  // 处理菜单点击
  const handleMenuPress = async (action) => {
    switch (action) {
      case 'rate':
        // 跳转到应用商店评分
        const storeUrl = Platform.OS === 'ios'
          ? 'https://apps.apple.com/app/soulgoal/id123456789'
          : 'https://play.google.com/store/apps/details?id=com.soulgoal.app';
        Linking.openURL(storeUrl);
        break;

      case 'share':
        try {
          await Share.share({
            message: '我正在使用 SoulGoal 来管理我的目标和习惯，推荐给你！下载链接: https://soulgoal.app/download',
            title: '分享 SoulGoal',
          });
        } catch (error) {
          console.error('Share error:', error);
        }
        break;

      case 'feedback':
        Linking.openURL('mailto:feedback@soulgoal.app?subject=SoulGoal 意见反馈');
        break;

      case 'privacy':
        Linking.openURL('https://soulgoal.app/privacy');
        break;

      case 'terms':
        Linking.openURL('https://soulgoal.app/terms');
        break;

      case 'licenses':
        // 可以导航到开源许可页面
        // router.push('/settings/licenses');
        break;

      default:
        break;
    }
  };

  // 处理社交链接点击
  const handleSocialPress = (url) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="关于我们" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 应用信息 */}
        <View style={styles.appInfo}>
          <LinearGradient
            colors={colors.gradients.primary}
            style={styles.logoContainer}
          >
            <Ionicons name="flag" size={48} color={colors.white} />
          </LinearGradient>
          <Text style={styles.appName}>SoulGoal</Text>
          <Text style={styles.appSlogan}>你的专属目标管理伙伴</Text>
          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>
              版本 {APP_VERSION} ({BUILD_NUMBER})
            </Text>
          </View>
        </View>

        {/* 菜单列表 */}
        <Card style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index < MENU_ITEMS.length - 1 && styles.menuItemBorder,
              ]}
              onPress={() => handleMenuPress(item.action)}
            >
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={22} color={colors.primary} />
              </View>
              <View style={styles.menuText}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.text.light}
              />
            </TouchableOpacity>
          ))}
        </Card>

        {/* 社交链接 */}
        <Card style={styles.socialCard}>
          <Text style={styles.socialTitle}>关注我们</Text>
          <View style={styles.socialLinks}>
            {SOCIAL_LINKS.map((link) => (
              <TouchableOpacity
                key={link.id}
                style={styles.socialItem}
                onPress={() => handleSocialPress(link.url)}
              >
                <View style={styles.socialIcon}>
                  <Ionicons name={link.icon} size={20} color={colors.text.secondary} />
                </View>
                <Text style={styles.socialLabel}>{link.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* 团队信息 */}
        <Card style={styles.teamCard}>
          <Text style={styles.teamTitle}>关于团队</Text>
          <Text style={styles.teamDescription}>
            SoulGoal 由一群热爱产品、关注用户成长的设计师和工程师打造。
            我们相信，好的习惯和明确的目标是实现个人成长的关键。
            希望 SoulGoal 能成为你成长路上的好伙伴。
          </Text>
          <View style={styles.madeWith}>
            <Text style={styles.madeWithText}>Made with</Text>
            <Ionicons name="heart" size={16} color={colors.error} />
            <Text style={styles.madeWithText}>in China</Text>
          </View>
        </Card>

        {/* 版权信息 */}
        <View style={styles.copyright}>
          <Text style={styles.copyrightText}>
            © 2024 SoulGoal Team. All rights reserved.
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
  appInfo: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
    marginBottom: 8,
  },
  appSlogan: {
    fontSize: 15,
    color: colors.text.secondary,
    marginBottom: 16,
  },
  versionContainer: {
    backgroundColor: colors.gray[100],
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  versionText: {
    fontSize: 13,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  menuCard: {
    padding: 0,
    marginBottom: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  socialCard: {
    padding: 20,
    marginBottom: 16,
  },
  socialTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  socialLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  socialItem: {
    alignItems: 'center',
  },
  socialIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  socialLabel: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  teamCard: {
    padding: 20,
    marginBottom: 16,
  },
  teamTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 12,
  },
  teamDescription: {
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  madeWith: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  madeWithText: {
    fontSize: 13,
    color: colors.text.light,
  },
  copyright: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  copyrightText: {
    fontSize: 12,
    color: colors.text.light,
  },
  bottomSpacer: {
    height: 20,
  },
});