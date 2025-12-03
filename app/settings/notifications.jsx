// app/settings/notifications.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

import { Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { useSettings } from '../../hooks';

const REMINDER_TIMES = [
  { id: 'morning', label: '早上 8:00', time: '08:00' },
  { id: 'noon', label: '中午 12:00', time: '12:00' },
  { id: 'evening', label: '傍晚 18:00', time: '18:00' },
  { id: 'night', label: '晚上 21:00', time: '21:00' },
];

export default function NotificationsSettingsScreen() {
  const router = useRouter();
  const { settings, updateSettings } = useSettings();

  const [hasPermission, setHasPermission] = useState(false);
  const [loading, setLoading] = useState(true);

  // 通知设置状态
  const [pushEnabled, setPushEnabled] = useState(settings?.pushEnabled ?? true);
  const [goalReminder, setGoalReminder] = useState(settings?.goalReminder ?? true);
  const [streakReminder, setStreakReminder] = useState(settings?.streakReminder ?? true);
  const [weeklyReport, setWeeklyReport] = useState(settings?.weeklyReport ?? true);
  const [encouragement, setEncouragement] = useState(settings?.encouragement ?? true);
  const [reminderTime, setReminderTime] = useState(settings?.reminderTime ?? 'morning');
  const [quietHours, setQuietHours] = useState(settings?.quietHours ?? false);
  const [quietStart, setQuietStart] = useState(settings?.quietStart ?? '22:00');
  const [quietEnd, setQuietEnd] = useState(settings?.quietEnd ?? '08:00');

  // 检查通知权限
  useEffect(() => {
    checkPermission();
  }, []);

  const checkPermission = async () => {
    const { status } = await Notifications.getPermissionsAsync();
    setHasPermission(status === 'granted');
    setLoading(false);
  };

  // 请求通知权限
  const requestPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status === 'granted') {
      setHasPermission(true);
    } else {
      Alert.alert(
        '需要通知权限',
        '请在系统设置中开启通知权限，以便接收目标提醒',
        [
          { text: '取消', style: 'cancel' },
          { text: '去设置', onPress: () => Linking.openSettings() },
        ]
      );
    }
  };

  // 保存设置
  const handleSave = async (key, value) => {
    try {
      await updateSettings({ [key]: value });
    } catch (error) {
      Alert.alert('错误', '保存设置失败');
    }
  };

  // 切换通知开关
  const handleTogglePush = async (value) => {
    if (value && !hasPermission) {
      await requestPermission();
      return;
    }
    setPushEnabled(value);
    handleSave('pushEnabled', value);
  };

  // 渲染设置项
  const renderSettingItem = ({
    icon,
    title,
    description,
    value,
    onValueChange,
    disabled = false,
  }) => (
    <View style={[styles.settingItem, disabled && styles.settingItemDisabled]}>
      <View style={styles.settingLeft}>
        <View style={[styles.settingIcon, disabled && styles.settingIconDisabled]}>
          <Ionicons
            name={icon}
            size={20}
            color={disabled ? colors.text.light : colors.primary}
          />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, disabled && styles.settingTitleDisabled]}>
            {title}
          </Text>
          {description && (
            <Text style={styles.settingDescription}>{description}</Text>
          )}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        trackColor={{ false: colors.gray[300], true: colors.primary + '50' }}
        thumbColor={value ? colors.primary : colors.gray[100]}
        ios_backgroundColor={colors.gray[300]}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="通知设置" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 权限提示 */}
        {!hasPermission && !loading && (
          <TouchableOpacity style={styles.permissionBanner} onPress={requestPermission}>
            <View style={styles.permissionIcon}>
              <Ionicons name="notifications-off" size={24} color={colors.warning} />
            </View>
            <View style={styles.permissionText}>
              <Text style={styles.permissionTitle}>通知权限未开启</Text>
              <Text style={styles.permissionDescription}>
                开启通知权限后，才能接收目标提醒
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.text.light} />
          </TouchableOpacity>
        )}

        {/* 总开关 */}
        <Card style={styles.section}>
          {renderSettingItem({
            icon: 'notifications',
            title: '推送通知',
            description: '接收应用的推送通知',
            value: pushEnabled,
            onValueChange: handleTogglePush,
          })}
        </Card>

        {/* 通知类型 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>通知类型</Text>

          {renderSettingItem({
            icon: 'flag',
            title: '目标提醒',
            description: '在设定的时间提醒你完成目标',
            value: goalReminder,
            onValueChange: (value) => {
              setGoalReminder(value);
              handleSave('goalReminder', value);
            },
            disabled: !pushEnabled,
          })}

          {renderSettingItem({
            icon: 'flame',
            title: '连续打卡提醒',
            description: '提醒你保持连续打卡记录',
            value: streakReminder,
            onValueChange: (value) => {
              setStreakReminder(value);
              handleSave('streakReminder', value);
            },
            disabled: !pushEnabled,
          })}

          {renderSettingItem({
            icon: 'bar-chart',
            title: '每周报告',
            description: '每周日发送一周目标完成报告',
            value: weeklyReport,
            onValueChange: (value) => {
              setWeeklyReport(value);
              handleSave('weeklyReport', value);
            },
            disabled: !pushEnabled,
          })}

          {renderSettingItem({
            icon: 'heart',
            title: '鼓励消息',
            description: '教练发送的鼓励和建议',
            value: encouragement,
            onValueChange: (value) => {
              setEncouragement(value);
              handleSave('encouragement', value);
            },
            disabled: !pushEnabled,
          })}
        </Card>

        {/* 提醒时间 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>默认提醒时间</Text>
          <Text style={styles.sectionDescription}>
            为新创建的目标设置默认提醒时间
          </Text>

          <View style={styles.timeOptions}>
            {REMINDER_TIMES.map((time) => (
              <TouchableOpacity
                key={time.id}
                style={[
                  styles.timeOption,
                  reminderTime === time.id && styles.timeOptionActive,
                  !pushEnabled && styles.timeOptionDisabled,
                ]}
                onPress={() => {
                  if (pushEnabled) {
                    setReminderTime(time.id);
                    handleSave('reminderTime', time.id);
                  }
                }}
                disabled={!pushEnabled}
              >
                <Text
                  style={[
                    styles.timeLabel,
                    reminderTime === time.id && styles.timeLabelActive,
                    !pushEnabled && styles.timeLabelDisabled,
                  ]}
                >
                  {time.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* 勿扰模式 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>勿扰模式</Text>

          {renderSettingItem({
            icon: 'moon',
            title: '开启勿扰',
            description: `${quietStart} - ${quietEnd} 不发送通知`,
            value: quietHours,
            onValueChange: (value) => {
              setQuietHours(value);
              handleSave('quietHours', value);
            },
            disabled: !pushEnabled,
          })}

          {quietHours && pushEnabled && (
            <View style={styles.quietTimeRow}>
              <View style={styles.quietTimeItem}>
                <Text style={styles.quietTimeLabel}>开始时间</Text>
                <TouchableOpacity style={styles.quietTimeValue}>
                  <Text style={styles.quietTimeText}>{quietStart}</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.quietTimeSeparator}>
                <Ionicons name="arrow-forward" size={16} color={colors.text.light} />
              </View>
              <View style={styles.quietTimeItem}>
                <Text style={styles.quietTimeLabel}>结束时间</Text>
                <TouchableOpacity style={styles.quietTimeValue}>
                  <Text style={styles.quietTimeText}>{quietEnd}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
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
  permissionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.warning + '15',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.warning + '30',
  },
  permissionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.warning + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  permissionText: {
    flex: 1,
  },
  permissionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 2,
  },
  permissionDescription: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  section: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 13,
    color: colors.text.secondary,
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
  settingItemDisabled: {
    opacity: 0.5,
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
  settingIconDisabled: {
    backgroundColor: colors.gray[100],
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text.primary,
    marginBottom: 2,
  },
  settingTitleDisabled: {
    color: colors.text.light,
  },
  settingDescription: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  timeOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  timeOption: {
    width: '50%',
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  timeOptionActive: {},
  timeOptionDisabled: {
    opacity: 0.5,
  },
  timeLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
    paddingVertical: 12,
    backgroundColor: colors.gray[50],
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray[200],
    overflow: 'hidden',
  },
  timeLabelActive: {
    color: colors.primary,
    fontWeight: '600',
    backgroundColor: colors.primary + '10',
    borderColor: colors.primary,
  },
  timeLabelDisabled: {
    color: colors.text.light,
  },
  quietTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  quietTimeItem: {
    flex: 1,
  },
  quietTimeLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    marginBottom: 8,
  },
  quietTimeValue: {
    backgroundColor: colors.gray[50],
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  quietTimeText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
    textAlign: 'center',
  },
  quietTimeSeparator: {
    paddingHorizontal: 12,
    paddingTop: 20,
  },
  bottomSpacer: {
    height: 40,
  },
});