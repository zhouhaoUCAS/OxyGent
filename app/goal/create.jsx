/**
 * 创建目标页面
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { SafeAreaContainer } from '../../components/';
import { Header } from '../../components/';
import { Input } from '../../components/';
import { Button } from '../../components/';
import { Card } from '../../components/';
import { useGoals } from '../../hooks/useGoals';
import { Colors } from '../../constants/colors';
import { GOAL_CATEGORIES, GOAL_FREQUENCIES} from '../../constants/goals.js';

export default function CreateGoalScreen() {
  const router = useRouter();
  const { createGoal, isCreating } = useGoals();
  
  // 表单状态
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [icon, setIcon] = useState('flag');
  const [color, setColor] = useState(Colors.primary);
  const [frequency, setFrequency] = useState('daily');
  const [dailyTarget, setDailyTarget] = useState('1');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderTime, setReminderTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  
  // 表单验证
  const [errors, setErrors] = useState({});
  
  // 验证表单
  const validate = () => {
    const newErrors = {};
    
    if (!name.trim()) {
      newErrors.name = '请输入目标名称';
    }
    
    if (!category) {
      newErrors.category = '请选择目标分类';
    }
    
    if (!dailyTarget || parseInt(dailyTarget) < 1) {
      newErrors.dailyTarget = '请输入有效的目标次数';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // 创建目标
  const handleCreate = async () => {
    if (!validate()) return;
    
    const result = await createGoal({
      name: name.trim(),
      description: description.trim(),
      category,
      icon,
      color,
      frequency,
      dailyTarget: parseInt(dailyTarget),
      reminderEnabled,
      reminderTime: reminderEnabled ? reminderTime.toISOString() : null,
    });
    
    if (result.success) {
      router.back();
    } else {
      setErrors({ form: result.error });
    }
  };
  
  // 选择分类
  const handleSelectCategory = (cat) => {
    setCategory(cat.id);
    setColor(cat.color);
    setIcon(cat.icon);
    if (errors.category) {
      setErrors({ ...errors, category: null });
    }
  };
  
  return (
    <SafeAreaContainer style={styles.container} edges={{ top: true, bottom: false }}>
      <Header title="创建目标" showBack />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* 基本信息 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>基本信息</Text>
            
            <Input
              label="目标名称"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors({ ...errors, name: null });
              }}
              placeholder="例如：每天运动30分钟"
              error={errors.name}
              leftIcon={<Ionicons name="flag-outline" size={20} color={Colors.textSecondary} />}
            />
            
            <Input
              label="目标描述（可选）"
              value={description}
              onChangeText={setDescription}
              placeholder="描述一下这个目标的具体内容..."
              multiline
              numberOfLines={3}
            />
          </View>
          
          {/* 分类选择 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>选择分类</Text>
            {errors.category && (
              <Text style={styles.errorText}>{errors.category}</Text>
            )}
            <View style={styles.categoriesGrid}>
              {GOAL_CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => handleSelectCategory(cat)}
                  style={[
                    styles.categoryCard,
                    category === cat.id && { borderColor: cat.color, backgroundColor: `${cat.color}10` },
                  ]}
                >
                  <View style={[styles.categoryIcon, { backgroundColor: `${cat.color}20` }]}>
                    <Ionicons name={cat.icon} size={24} color={cat.color} />
                  </View>
                  <Text style={[
                    styles.categoryName,
                    category === cat.id && { color: cat.color },
                  ]}>
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* 频率设置 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>打卡频率</Text>
            <View style={styles.frequencyOptions}>
              {GOAL_FREQUENCIES.map((freq) => (
                <TouchableOpacity
                  key={freq.id}
                  onPress={() => setFrequency(freq.id)}
                  style={[
                    styles.frequencyOption,
                    frequency === freq.id && styles.frequencyOptionActive,
                  ]}
                >
                  <Text style={[
                    styles.frequencyText,
                    frequency === freq.id && styles.frequencyTextActive,
                  ]}>
                    {freq.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* 每日目标 */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>每日目标次数</Text>
            <View style={styles.targetInput}>
              <TouchableOpacity
                onPress={() => {
                  const val = parseInt(dailyTarget) - 1;
                  if (val >= 1) setDailyTarget(val.toString());
                }}
                style={styles.targetButton}
              >
                <Ionicons name="remove" size={24} color={Colors.text} />
              </TouchableOpacity>
              <Text style={styles.targetValue}>{dailyTarget}</Text>
              <TouchableOpacity
                onPress={() => {
                  const val = parseInt(dailyTarget) + 1;
                  if (val <= 100) setDailyTarget(val.toString());
                }}
                style={styles.targetButton}
              >
                <Ionicons name="add" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>
          </View>
          
          {/* 提醒设置 */}
          <View style={styles.section}>
            <View style={styles.reminderHeader}>
              <Text style={styles.sectionTitle}>每日提醒</Text>
              <TouchableOpacity
                onPress={() => setReminderEnabled(!reminderEnabled)}
                style={[
                  styles.toggle,
                  reminderEnabled && styles.toggleActive,
                ]}
              >
                <View style={[
                  styles.toggleThumb,
                  reminderEnabled && styles.toggleThumbActive,
                ]} />
              </TouchableOpacity>
            </View>
            
            {reminderEnabled && (
              <TouchableOpacity
                onPress={() => setShowTimePicker(true)}
                style={styles.timeButton}
              >
                <Ionicons name="time-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.timeText}>
                  {reminderTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </Text>
                <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
              </TouchableOpacity>
            )}
          </View>
          
          {showTimePicker && (
            <DateTimePicker
              value={reminderTime}
              mode="time"
              is24Hour={true}
              onChange={(event, date) => {
                setShowTimePicker(false);
                if (date) setReminderTime(date);
              }}
            />
          )}
        </ScrollView>
        
        {/* 创建按钮 */}
        <View style={styles.footer}>
          <Button
            title="创建目标"
            onPress={handleCreate}
            loading={isCreating}
            size="large"
            fullWidth
            gradient
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  errorText: {
    fontSize: 12,
    color: Colors.error,
    marginBottom: 8,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  categoryCard: {
    width: '31%',
    marginHorizontal: '1%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 12,
    color: Colors.text,
    textAlign: 'center',
  },
  frequencyOptions: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 12,
    padding: 4,
  },
  frequencyOption: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  frequencyOptionActive: {
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  frequencyText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  frequencyTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  targetInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 16,
  },
  targetButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  targetValue: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text,
    marginHorizontal: 32,
    minWidth: 60,
    textAlign: 'center',
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.backgroundSecondary,
    padding: 2,
  },
  toggleActive: {
    backgroundColor: Colors.primary,
  },
  toggleThumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  timeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timeText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});