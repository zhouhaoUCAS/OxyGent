/**
 * 引导介绍页面
 * 
 * 展示应用特性的轮播介绍
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaContainer } from '../../components/';
import { Button } from '../../components/';
import { Colors } from '../../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 介绍页内容
const INTRO_SLIDES = [
  {
    id: '1',
    emoji: '🎯',
    title: '设定你的目标',
    description: '无论是健身、学习还是培养新习惯，我们帮你把大目标拆解成可执行的小步骤。',
  },
  {
    id: '2',
    emoji: '🤖',
    title: 'AI 个性化教练',
    description: '基于 MBTI 性格测试，为你匹配最适合的 AI 教练，提供个性化的指导和鼓励。',
  },
  {
    id: '3',
    emoji: '📊',
    title: '追踪你的进步',
    description: '可视化的数据统计，让你清晰看到自己的成长轨迹和成就。',
  },
  {
    id: '4',
    emoji: '🔥',
    title: '建立持久习惯',
    description: '通过连续打卡和奖励机制，帮助你坚持下去，直到目标成为习惯。',
  },
];

export default function IntroScreen() {
  const router = useRouter();
  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // 处理滚动
  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    setCurrentIndex(index);
  };
  
  // 下一页
const handleNext = () => {
  console.log('[Intro] handleNext 被调用');
  console.log('[Intro] currentIndex:', currentIndex);
  
  if (currentIndex < INTRO_SLIDES.length - 1) {
    const nextIndex = currentIndex + 1;
    console.log('[Intro] 滚动到下一页:', nextIndex);
    
    // 先更新状态
    setCurrentIndex(nextIndex);
    
    // 再滚动
    flatListRef.current?.scrollToIndex({
      index: nextIndex,
      animated: true,
    });
  } else {
    console.log('[Intro] 最后一页，跳转到 mbti-test');
    router.push('/(onboarding)/mbti-test');
  }
};
  
  // 跳过
  const handleSkip = () => {
    router.push('/(onboarding)/mbti-test');
  };
  
  // 渲染单页
  const renderSlide = ({ item }) => (
    <View style={styles.slide}>
      <View style={styles.emojiContainer}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.slideTitle}>{item.title}</Text>
      <Text style={styles.slideDescription}>{item.description}</Text>
    </View>
  );
  
  return (
    <LinearGradient
      colors={['#6366F1', '#8B5CF6', '#A855F7']}
      style={styles.gradient}
    >
      <SafeAreaContainer
        backgroundColor="transparent"
        statusBarStyle="light"
        style={styles.container}
      >
        {/* 跳过按钮 */}
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>跳过</Text>
        </TouchableOpacity>
        
        {/* 轮播内容 */}
        <FlatList
          ref={flatListRef}
          data={INTRO_SLIDES}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />
        
        {/* 底部区域 */}
        <View style={styles.footer}>
          {/* 分页指示器 */}
          <View style={styles.pagination}>
            {INTRO_SLIDES.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  currentIndex === index && styles.paginationDotActive,
                ]}
              />
            ))}
          </View>
          
          {/* 下一步按钮 */}
          <Button
            title={currentIndex === INTRO_SLIDES.length - 1 ? '开始' : '下一步'}
            onPress={handleNext}
            size="large"
            fullWidth
            style={styles.nextButton}
            textStyle={styles.nextButtonText}
          />
        </View>
      </SafeAreaContainer>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  skipText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emojiContainer: {
    width: 120,
    height: 120,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 60,
  },
  slideTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  slideDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 24,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: Colors.white,
  },
  nextButton: {
    backgroundColor: Colors.white,
  },
  nextButtonText: {
    color: Colors.primary,
    fontWeight: '700',
  },
});