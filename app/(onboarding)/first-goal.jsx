/**
 * 创建第一个目标页面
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
import { SafeAreaContainer } from '../../components/';
import { Input } from '../../components/';
import { Button } from '../../components/';
import { Card } from '../../components/';
import { useGoals } from '../../hooks/useGoals';
import { Colors } from '../../constants/colors';
import { GOAL_CATEGORIES } from '../../constants/goals.js';

// 快速模板
const QUICK_TEMPLATES = [
  { name: '每天运动30分钟', category: 'fitness', icon: 'fitness', dailyTarget: 1 },
  { name: '每天阅读', category: 'learning', icon: 'book', dailyTarget: 1 },
  { name: '早起打卡', category: 'lifestyle', icon: 'sunny', dailyTarget: 1 },
  { name: '每天喝8杯水', category: 'health', icon: 'water', dailyTarget: 8 },
  { name: '冥想练习', category: 'mindfulness', icon: 'leaf', dailyTarget: 1 },
  { name: '学习新技能', category: 'learning', icon: 'school', dailyTarget: 1 },
];

export default function FirstGoalScreen() {
  const router = useRouter();
  const { create: createGoal, isLoading: isCreating } = useGoals();
  
  // 表单状态
  const [goalName, setGoalName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('flag');
  
  // 使用模板
  const handleUseTemplate = (template) => {
    setGoalName(template.name);
    setSelectedCategory(template.category);
    setSelectedIcon(template.icon);
  };
  
  // 创建目标
  const handleCreate = async () => {
    if (!goalName.trim()) return;
    
    const category = GOAL_CATEGORIES.find(c => c.id === selectedCategory);
    
    const result = await createGoal({
      name: goalName.trim(),
      category: selectedCategory || 'other',
      icon: selectedIcon,
      color: category?.color || Colors.primary,
      dailyTarget: 1,
      frequency: 'daily',
    });
    
    if (result.success) {
      router.push('/(onboarding)/complete');
    }
  };
  
  // 跳过
  const handleSkip = () => {
    router.push('/(onboarding)/complete');
  };
  
  return (
    <SafeAreaContainer style={styles.container}>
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
          {/* 标题 */}
          <View style={styles.header}>
            <Text style={styles.title}>创建你的第一个目标</Text>
            <Text style={styles.subtitle}>
              从一个小目标开始，养成坚持的习惯
            </Text>
          </View>
          
          {/* 快速模板 */}
          <View style={styles.templatesSection}>
            <Text style={styles.sectionTitle}>快速开始</Text>
            <View style={styles.templatesGrid}>
              {QUICK_TEMPLATES.map((template, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => handleUseTemplate(template)}
                  style={[
                    styles.templateCard,
                    goalName === template.name && styles.templateCardActive,
                  ]}
                >
                  <Ionicons
                    name={template.icon}
                    size={24}
                    color={goalName === template.name ? Colors.primary : Colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.templateText,
                      goalName === template.name && styles.templateTextActive,
                    ]}
                    numberOfLines={2}
                  >
                    {template.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          {/* 自定义输入 */}
          <View style={styles.customSection}>
            <Text style={styles.sectionTitle}>或自定义</Text>
            <Input
              label="目标名称"
              value={goalName}
              onChangeText={setGoalName}
              placeholder="例如：每天学习英语30分钟"
              leftIcon={
                <Ionicons name="flag-outline" size={20} color={Colors.textSecondary} />
              }
            />
          </View>
          
          {/* 分类选择 */}
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>选择分类</Text>
            <View style={styles.categoriesGrid}>
              {GOAL_CATEGORIES.slice(0, 6).map((category) => (
                <TouchableOpacity
                  key={category.id}
                  onPress={() => {
                    setSelectedCategory(category.id);
                    setSelectedIcon(category.icon);
                  }}
                  style={[
                    styles.categoryChip,
                    selectedCategory === category.id && {
                      backgroundColor: category.color,
                    },
                  ]}
                >
                  <Ionicons
                    name={category.icon}
                    size={16}
                    color={selectedCategory === category.id ? Colors.white : category.color}
                  />
                  <Text
                    style={[
                      styles.categoryChipText,
                      selectedCategory === category.id && { color: Colors.white },
                    ]}
                  >
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
        
        {/* 底部按钮 */}
        <View style={styles.footer}>
          <Button
            title="创建目标"
            onPress={handleCreate}
            loading={isCreating}
            size="large"
            fullWidth
            gradient
            disabled={!goalName.trim()}
          />
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>稍后再说</Text>
          </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  templatesSection: {
    marginBottom: 24,
  },
  templatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  templateCard: {
    width: '31%',
    marginHorizontal: '1%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  templateCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  templateText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
  },
  templateTextActive: {
    color: Colors.primary,
    fontWeight: '500',
  },
  customSection: {
    marginBottom: 24,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryChipText: {
    fontSize: 13,
    color: Colors.text,
    marginLeft: 6,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  skipText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});