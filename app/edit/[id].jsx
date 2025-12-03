// app/goal/edit/[id].jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Card } from '../../components/';
import { Button } from '../../components/';
import { Loading } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { GOAL_CATEGORIES } from '../../constants/categories';
import { useGoals } from '../../hooks';

const FREQUENCY_OPTIONS = [
  { id: 'daily', label: '每天', description: '每天都需要完成' },
  { id: 'weekly', label: '每周', description: '每周完成指定次数' },
  { id: 'custom', label: '自定义', description: '自定义完成频率' },
];

const WEEKLY_DAYS = [
  { id: 0, label: '日' },
  { id: 1, label: '一' },
  { id: 2, label: '二' },
  { id: 3, label: '三' },
  { id: 4, label: '四' },
  { id: 5, label: '五' },
  { id: 6, label: '六' },
];

const REMINDER_TIMES = [
  { id: 'morning', label: '早上', time: '08:00', icon: 'sunny-outline' },
  { id: 'noon', label: '中午', time: '12:00', icon: 'partly-sunny-outline' },
  { id: 'evening', label: '傍晚', time: '18:00', icon: 'cloudy-night-outline' },
  { id: 'night', label: '晚上', time: '21:00', icon: 'moon-outline' },
  { id: 'custom', label: '自定义', time: null, icon: 'time-outline' },
];

export default function EditGoalScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { goals, updateGoal, loading: goalsLoading } = useGoals();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [goal, setGoal] = useState(null);

  // 表单状态
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(null);
  const [frequency, setFrequency] = useState('daily');
  const [selectedDays, setSelectedDays] = useState([0, 1, 2, 3, 4, 5, 6]);
  const [weeklyTarget, setWeeklyTarget] = useState(3);
  const [reminder, setReminder] = useState(true);
  const [reminderTime, setReminderTime] = useState('morning');
  const [customReminderTime, setCustomReminderTime] = useState('08:00');

  // 加载目标数据
  useEffect(() => {
    const currentGoal = goals.find((g) => g.id === id);
    if (currentGoal) {
      setGoal(currentGoal);
      setName(currentGoal.name);
      setDescription(currentGoal.description || '');
      setCategory(currentGoal.category);
      setFrequency(currentGoal.frequency || 'daily');
      setSelectedDays(currentGoal.selectedDays || [0, 1, 2, 3, 4, 5, 6]);
      setWeeklyTarget(currentGoal.weeklyTarget || 3);
      setReminder(currentGoal.reminder !== false);
      setReminderTime(currentGoal.reminderTime || 'morning');
      setCustomReminderTime(currentGoal.customReminderTime || '08:00');
      setLoading(false);
    } else if (!goalsLoading) {
      Alert.alert('错误', '目标不存在', [
        { text: '确定', onPress: () => router.back() },
      ]);
    }
  }, [id, goals, goalsLoading]);

  // 切换选中的星期
  const toggleDay = (dayId) => {
    if (selectedDays.includes(dayId)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== dayId));
      }
    } else {
      setSelectedDays([...selectedDays, dayId]);
    }
  };

  // 保存更改
  const handleSave = async () => {
    // 验证
    if (!name.trim()) {
      Alert.alert('提示', '请输入目标名称');
      return;
    }

    if (!category) {
      Alert.alert('提示', '请选择目标分类');
      return;
    }

    setSaving(true);

    try {
      const updatedGoal = {
        ...goal,
        name: name.trim(),
        description: description.trim(),
        category,
        frequency,
        selectedDays: frequency === 'daily' ? [0, 1, 2, 3, 4, 5, 6] : selectedDays,
        weeklyTarget: frequency === 'weekly' ? weeklyTarget : null,
        reminder,
        reminderTime: reminder ? reminderTime : null,
        customReminderTime:
          reminder && reminderTime === 'custom' ? customReminderTime : null,
        updatedAt: new Date().toISOString(),
      };

      await updateGoal(id, updatedGoal);
      Alert.alert('成功', '目标已更新', [
        { text: '确定', onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert('错误', error.message || '保存失败，请稍后重试');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header
        title="编辑目标"
        showBack
        rightComponent={
          <TouchableOpacity onPress={handleSave} disabled={saving}>
            <Text style={[styles.saveButton, saving && styles.saveButtonDisabled]}>
              保存
            </Text>
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 目标名称 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>目标名称</Text>
          <TextInput
            style={styles.nameInput}
            value={name}
            onChangeText={setName}
            placeholder="例如：每天跑步30分钟"
            placeholderTextColor={colors.text.light}
            maxLength={50}
          />
          <Text style={styles.charCount}>{name.length}/50</Text>
        </Card>

        {/* 目标描述 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>目标描述（可选）</Text>
          <TextInput
            style={styles.descriptionInput}
            value={description}
            onChangeText={setDescription}
            placeholder="添加一些描述，帮助你更好地理解这个目标"
            placeholderTextColor={colors.text.light}
            multiline
            numberOfLines={3}
            maxLength={200}
          />
          <Text style={styles.charCount}>{description.length}/200</Text>
        </Card>

        {/* 目标分类 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>目标分类</Text>
          <View style={styles.categoryGrid}>
            {GOAL_CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryItem,
                  category === cat.id && styles.categoryItemActive,
                ]}
                onPress={() => setCategory(cat.id)}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: cat.color + '20' },
                    category === cat.id && { backgroundColor: cat.color },
                  ]}
                >
                  <Ionicons
                    name={cat.icon}
                    size={24}
                    color={category === cat.id ? colors.white : cat.color}
                  />
                </View>
                <Text
                  style={[
                    styles.categoryLabel,
                    category === cat.id && styles.categoryLabelActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* 执行频率 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>执行频率</Text>
          <View style={styles.frequencyOptions}>
            {FREQUENCY_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.frequencyItem,
                  frequency === opt.id && styles.frequencyItemActive,
                ]}
                onPress={() => setFrequency(opt.id)}
              >
                <View style={styles.frequencyHeader}>
                  <View
                    style={[
                      styles.radioCircle,
                      frequency === opt.id && styles.radioCircleActive,
                    ]}
                  >
                    {frequency === opt.id && <View style={styles.radioDot} />}
                  </View>
                  <Text
                    style={[
                      styles.frequencyLabel,
                      frequency === opt.id && styles.frequencyLabelActive,
                    ]}
                  >
                    {opt.label}
                  </Text>
                </View>
                <Text style={styles.frequencyDescription}>{opt.description}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 每周目标次数 */}
          {frequency === 'weekly' && (
            <View style={styles.weeklyTargetContainer}>
              <Text style={styles.weeklyTargetLabel}>每周目标次数</Text>
              <View style={styles.weeklyTargetSelector}>
                {[2, 3, 4, 5, 6].map((num) => (
                  <TouchableOpacity
                    key={num}
                    style={[
                      styles.targetNumber,
                      weeklyTarget === num && styles.targetNumberActive,
                    ]}
                    onPress={() => setWeeklyTarget(num)}
                  >
                    <Text
                      style={[
                        styles.targetNumberText,
                        weeklyTarget === num && styles.targetNumberTextActive,
                      ]}
                    >
                      {num}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* 自定义频率：选择星期 */}
          {frequency === 'custom' && (
            <View style={styles.daysContainer}>
              <Text style={styles.daysLabel}>选择执行日期</Text>
              <View style={styles.daysRow}>
                {WEEKLY_DAYS.map((day) => (
                  <TouchableOpacity
                    key={day.id}
                    style={[
                      styles.dayItem,
                      selectedDays.includes(day.id) && styles.dayItemActive,
                    ]}
                    onPress={() => toggleDay(day.id)}
                  >
                    <Text
                      style={[
                        styles.dayLabel,
                        selectedDays.includes(day.id) && styles.dayLabelActive,
                      ]}
                    >
                      {day.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </Card>

        {/* 提醒设置 */}
        <Card style={styles.section}>
          <View style={styles.reminderHeader}>
            <Text style={styles.sectionTitle}>提醒设置</Text>
            <TouchableOpacity
              style={[styles.switch, reminder && styles.switchActive]}
              onPress={() => setReminder(!reminder)}
            >
              <View
                style={[styles.switchThumb, reminder && styles.switchThumbActive]}
              />
            </TouchableOpacity>
          </View>

          {reminder && (
            <View style={styles.reminderTimeGrid}>
              {REMINDER_TIMES.map((time) => (
                <TouchableOpacity
                  key={time.id}
                  style={[
                    styles.reminderTimeItem,
                    reminderTime === time.id && styles.reminderTimeItemActive,
                  ]}
                  onPress={() => setReminderTime(time.id)}
                >
                  <Ionicons
                    name={time.icon}
                    size={24}
                    color={
                      reminderTime === time.id
                        ? colors.primary
                        : colors.text.secondary
                    }
                  />
                  <Text
                    style={[
                      styles.reminderTimeLabel,
                      reminderTime === time.id && styles.reminderTimeLabelActive,
                    ]}
                  >
                    {time.label}
                  </Text>
                  {time.time && (
                    <Text style={styles.reminderTimeValue}>{time.time}</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Card>

        {/* 保存按钮 */}
        <Button
          title="保存更改"
          onPress={handleSave}
          loading={saving}
          style={styles.submitButton}
        />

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
  saveButton: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  saveButtonDisabled: {
    color: colors.text.light,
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
    color: colors.text.primary,
    marginBottom: 16,
  },
  nameInput: {
    fontSize: 18,
    color: colors.text.primary,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: colors.gray[200],
  },
  charCount: {
    fontSize: 12,
    color: colors.text.light,
    textAlign: 'right',
    marginTop: 8,
  },
  descriptionInput: {
    fontSize: 15,
    color: colors.text.primary,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  categoryItem: {
    width: '25%',
    paddingHorizontal: 6,
    marginBottom: 16,
    alignItems: 'center',
  },
  categoryItemActive: {},
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  frequencyOptions: {
    marginBottom: 8,
  },
  frequencyItem: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray[200],
    marginBottom: 12,
  },
  frequencyItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + '08',
  },
  frequencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioCircleActive: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  frequencyLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  frequencyLabelActive: {
    color: colors.primary,
  },
  frequencyDescription: {
    fontSize: 13,
    color: colors.text.secondary,
    marginLeft: 32,
  },
  weeklyTargetContainer: {
    marginTop: 8,
    padding: 16,
    backgroundColor: colors.gray[50],
    borderRadius: 12,
  },
  weeklyTargetLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 12,
  },
  weeklyTargetSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  targetNumber: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  targetNumberActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  targetNumberText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text.primary,
  },
  targetNumberTextActive: {
    color: colors.white,
  },
  daysContainer: {
    marginTop: 8,
    padding: 16,
    backgroundColor: colors.gray[50],
    borderRadius: 12,
  },
  daysLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 12,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayItem: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayItemActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dayLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.text.primary,
  },
  dayLabelActive: {
    color: colors.white,
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  switch: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.gray[300],
    padding: 2,
  },
  switchActive: {
    backgroundColor: colors.primary,
  },
  switchThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  switchThumbActive: {
    transform: [{ translateX: 22 }],
  },
  reminderTimeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  reminderTimeItem: {
    width: '33.33%',
    paddingHorizontal: 6,
    marginBottom: 12,
    alignItems: 'center',
  },
  reminderTimeItemActive: {},
  reminderTimeLabel: {
    fontSize: 14,
    color: colors.text.secondary,
    marginTop: 8,
  },
  reminderTimeLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  reminderTimeValue: {
    fontSize: 12,
    color: colors.text.light,
    marginTop: 2,
  },
  submitButton: {
    marginTop: 8,
  },
  bottomSpacer: {
    height: 40,
  },
});