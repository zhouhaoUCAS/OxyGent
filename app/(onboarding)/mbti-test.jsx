/**
 * MBTI 简化测试页面
 * 
 * 通过几个关键问题快速判断用户的大致性格类型
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../../components/';
import { Button } from '../../components/';
import { ProgressBar } from '../../components/';
import { useAuthStore } from '../../store/authStore';
import { Colors } from '../../constants/colors';

// MBTI 测试问题（简化版，每个维度 2-3 个问题）
const MBTI_QUESTIONS = [
  // E vs I
  {
    id: 1,
    dimension: 'EI',
    question: '在社交活动后，你通常会感到...',
    options: [
      { text: '精力充沛，想认识更多人', value: 'E', score: 2 },
      { text: '需要一些独处时间来恢复', value: 'I', score: 2 },
    ],
  },
  {
    id: 2,
    dimension: 'EI',
    question: '当遇到问题时，你更倾向于...',
    options: [
      { text: '和别人讨论，集思广益', value: 'E', score: 1 },
      { text: '先自己思考，再听取意见', value: 'I', score: 1 },
    ],
  },
  // S vs N
  {
    id: 3,
    dimension: 'SN',
    question: '你更关注的是...',
    options: [
      { text: '眼前具体可见的事实', value: 'S', score: 2 },
      { text: '未来的可能性和趋势', value: 'N', score: 2 },
    ],
  },
  {
    id: 4,
    dimension: 'SN',
    question: '学习新事物时，你更喜欢...',
    options: [
      { text: '按照步骤，循序渐进', value: 'S', score: 1 },
      { text: '先理解整体概念，再深入', value: 'N', score: 1 },
    ],
  },
  // T vs F
  {
    id: 5,
    dimension: 'TF',
    question: '做决定时，你更看重...',
    options: [
      { text: '逻辑分析和客观标准', value: 'T', score: 2 },
      { text: '对他人的影响和感受', value: 'F', score: 2 },
    ],
  },
  {
    id: 6,
    dimension: 'TF',
    question: '当朋友向你倾诉烦恼时，你通常...',
    options: [
      { text: '分析问题，提供解决方案', value: 'T', score: 1 },
      { text: '倾听陪伴，给予情感支持', value: 'F', score: 1 },
    ],
  },
  // J vs P
  {
    id: 7,
    dimension: 'JP',
    question: '你更喜欢的工作方式是...',
    options: [
      { text: '提前计划，按时完成', value: 'J', score: 2 },
      { text: '灵活应变，保持开放', value: 'P', score: 2 },
    ],
  },
  {
    id: 8,
    dimension: 'JP',
    question: '对于日程安排，你通常...',
    options: [
      { text: '详细规划每一天', value: 'J', score: 1 },
      { text: '看心情和实际情况决定', value: 'P', score: 1 },
    ],
  },
];

export default function MbtiTestScreen() {
  const router = useRouter();
  const updateUser = useAuthStore(state => state.updateProfile);
  
  // 当前问题索引
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // 答案记录 { dimension: { E: score, I: score, ... } }
  const [answers, setAnswers] = useState({
    EI: { E: 0, I: 0 },
    SN: { S: 0, N: 0 },
    TF: { T: 0, F: 0 },
    JP: { J: 0, P: 0 },
  });
  
  const currentQuestion = MBTI_QUESTIONS[currentIndex];
  const progress = (currentIndex + 1) / MBTI_QUESTIONS.length;
  
  // 选择答案
  const handleSelectOption = (option) => {
    // 更新分数
    const dimension = currentQuestion.dimension;
    setAnswers(prev => ({
      ...prev,
      [dimension]: {
        ...prev[dimension],
        [option.value]: prev[dimension][option.value] + option.score,
      },
    }));
    
    // 下一题或完成
    if (currentIndex < MBTI_QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // 计算结果
      calculateResult();
    }
  };
  
  // 计算 MBTI 结果
  const calculateResult = () => {
    const mbtiType = [
      answers.EI.E >= answers.EI.I ? 'E' : 'I',
      answers.SN.S >= answers.SN.N ? 'S' : 'N',
      answers.TF.T >= answers.TF.F ? 'T' : 'F',
      answers.JP.J >= answers.JP.P ? 'J' : 'P',
    ].join('');
    
    // 保存结果
    updateUser({ mbtiType });
    
    // 跳转到选择教练页面
    router.push('/(onboarding)/select-companion');
  };
  
  // 返回上一题
  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  
  return (
    <SafeAreaContainer style={styles.container}>
      {/* 顶部进度 */}
      <View style={styles.header}>
        {currentIndex > 0 && (
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
        )}
        <View style={styles.progressContainer}>
          <ProgressBar
            progress={progress}
            height={6}
            gradient
          />
          <Text style={styles.progressText}>
            {currentIndex + 1} / {MBTI_QUESTIONS.length}
          </Text>
        </View>
      </View>
      
      {/* 问题内容 */}
      <View style={styles.content}>
        <Text style={styles.questionLabel}>问题 {currentIndex + 1}</Text>
        <Text style={styles.question}>{currentQuestion.question}</Text>
        
        {/* 选项 */}
        <View style={styles.options}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelectOption(option)}
              style={styles.optionButton}
              activeOpacity={0.7}
            >
              <Text style={styles.optionText}>{option.text}</Text>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={Colors.textTertiary}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* 底部说明 */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          💡 没有对错之分，选择最符合你日常表现的选项
        </Text>
      </View>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  progressContainer: {
    flex: 1,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'right',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  questionLabel: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginBottom: 12,
  },
  question: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 32,
    marginBottom: 40,
  },
  options: {
    gap: 16,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  optionText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
    lineHeight: 22,
  },
  footer: {
    padding: 24,
  },
  footerText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});