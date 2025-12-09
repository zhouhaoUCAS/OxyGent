// app/settings/privacy.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';

export default function PrivacySettingsScreen() {
  const [dataCollection, setDataCollection] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [crashReports, setCrashReports] = useState(true);
  const [personalization, setPersonalization] = useState(true);

  // 渲染设置项
  const renderSettingItem = ({
    icon,
    title,
    description,
    value,
    onValueChange,
  }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {description && (
            <Text style={styles.settingDescription}>{description}</Text>
          )}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.gray[300], true: colors.primary + '50' }}
        thumbColor={value ? colors.primary : colors.gray[100]}
        ios_backgroundColor={colors.gray[300]}
      />
    </View>
  );

  const handleExportData = () => {
    Alert.alert('导出数据', '此功能即将推出');
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      '删除账号',
      '删除账号将永久删除所有数据，此操作无法撤销。确定要继续吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '删除',
          style: 'destructive',
          onPress: () => {
            Alert.alert('确认', '请联系客服删除账号');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="隐私设置" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 数据收集 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>数据收集</Text>
          <Text style={styles.sectionDescription}>
            控制我们收集和使用您的数据的方式
          </Text>

          {renderSettingItem({
            icon: 'analytics',
            title: '使用分析',
            description: '帮助我们改进应用体验',
            value: analytics,
            onValueChange: setAnalytics,
          })}

          {renderSettingItem({
            icon: 'bug',
            title: '崩溃报告',
            description: '自动发送崩溃报告以改进稳定性',
            value: crashReports,
            onValueChange: setCrashReports,
          })}

          {renderSettingItem({
            icon: 'person',
            title: '个性化推荐',
            description: '使用您的数据提供个性化内容',
            value: personalization,
            onValueChange: setPersonalization,
          })}

          {renderSettingItem({
            icon: 'cloud-upload',
            title: '数据同步',
            description: '在多个设备间同步您的数据',
            value: dataCollection,
            onValueChange: setDataCollection,
          })}
        </Card>

        {/* 数据管理 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>数据管理</Text>

          <TouchableOpacity style={styles.actionItem} onPress={handleExportData}>
            <View style={styles.actionLeft}>
              <View style={[styles.settingIcon, styles.actionIcon]}>
                <Ionicons name="download" size={20} color={colors.primary} />
              </View>
              <View style={styles.settingText}>
                <Text style={styles.settingTitle}>导出数据</Text>
                <Text style={styles.settingDescription}>
                  下载您的所有个人数据
                </Text>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textTertiary}
            />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity
            style={styles.actionItem}
            onPress={handleDeleteAccount}
          >
            <View style={styles.actionLeft}>
              <View style={[styles.settingIcon, styles.dangerIcon]}>
                <Ionicons name="trash" size={20} color={colors.error} />
              </View>
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, styles.dangerText]}>
                  删除账号
                </Text>
                <Text style={styles.settingDescription}>
                  永久删除您的账号和所有数据
                </Text>
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={20}
              color={colors.textTertiary}
            />
          </TouchableOpacity>
        </Card>

        {/* 隐私说明 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>隐私说明</Text>

          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.linkText}>隐私政策</Text>
            <Ionicons
              name="open-outline"
              size={16}
              color={colors.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.linkText}>服务条款</Text>
            <Ionicons
              name="open-outline"
              size={16}
              color={colors.primary}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkItem}>
            <Text style={styles.linkText}>数据使用说明</Text>
            <Ionicons
              name="open-outline"
              size={16}
              color={colors.primary}
            />
          </TouchableOpacity>
        </Card>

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
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionIcon: {
    backgroundColor: colors.primary + '15',
  },
  dangerIcon: {
    backgroundColor: colors.error + '15',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  dangerText: {
    color: colors.error,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray[100],
    marginVertical: 8,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  linkText: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '500',
  },
  bottomSpacer: {
    height: 40,
  },
});
