/**
 * 引导完成页面
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import { SafeAreaContainer } from '../../components/';
import { Button } from '../../components/';
import { useAuthStore } from '../../store/authStore';
import { useCompanionStore } from '../../store/companionStore';
import { Colors } from '../../constants/colors';

export default function CompleteScreen() {
  const router = useRouter();
  
  const updateUser = useAuthStore(state => state.updateProfile);
  const currentCompanion = useCompanionStore(state => state.currentCompanion);
  
  // 动画值
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  // 入场动画
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  
  // 完成引导
  const handleComplete = async () => {
    // 标记引导完成
    await updateUser({ onboardingCompleted: true });
    
    // 跳转到主页
    router.replace('/(tabs)');
  };
  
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
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* 庆祝动画 */}
          <View style={styles.celebrationContainer}>
            <Text style={styles.celebrationEmoji}>🎉</Text>
          </View>
          
          {/* 标题 */}
          <Text style={styles.title}>准备就绪！</Text>
          <Text style={styles.subtitle}>
            你的专属 AI 教练已经准备好陪伴你了
          </Text>
          
          {/* 教练信息 */}
          {currentCompanion && (
            <View style={styles.companionSection}>
              <View style={styles.companionAvatarContainer}>
                <Text style={styles.companionEmoji}>
                  {currentCompanion.emoji || '🤖'}
                </Text>
              </View>
              <Text style={styles.companionName}>{currentCompanion.name}</Text>
              <Text style={styles.companionMessage}>
                "{currentCompanion.welcomeMessage || '很高兴认识你！让我们一起实现目标吧！'}"
              </Text>
            </View>
          )}
          
          {/* 提示 */}
          <View style={styles.tips}>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>✨</Text>
              <Text style={styles.tipText}>每天打卡记录你的进步</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>💬</Text>
              <Text style={styles.tipText}>随时与教练聊天获得支持</Text>
            </View>
            <View style={styles.tipItem}>
              <Text style={styles.tipEmoji}>📊</Text>
              <Text style={styles.tipText}>查看统计见证你的成长</Text>
            </View>
          </View>
        </Animated.View>
        
        {/* 开始按钮 */}
        <View style={styles.footer}>
          <Button
            title="开始我的目标之旅"
            onPress={handleComplete}
            size="large"
            fullWidth
            style={styles.startButton}
            textStyle={styles.startButtonText}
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  celebrationContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  celebrationEmoji: {
    fontSize: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 32,
  },
  companionSection: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 32,
    width: '100%',
  },
  companionAvatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  companionEmoji: {
    fontSize: 30,
  },
  companionName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 8,
  },
  companionMessage: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  tips: {
    width: '100%',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  tipEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  tipText: {
    fontSize: 14,
    color: Colors.white,
    flex: 1,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  startButton: {
    backgroundColor: Colors.white,
  },
  startButtonText: {
    color: Colors.primary,
    fontWeight: '700',
  },
});