/**
 * 欢迎页面
 * 
 * 应用启动后未登录用户看到的第一个页面
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaContainer } from '../../components/';
import { Button } from '../../components/';
import { Colors } from '../../constants/colors';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  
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
        {/* Logo 和标题区域 */}
        <View style={styles.headerSection}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoEmoji}>🎯</Text>
          </View>
          <Text style={styles.appName}>SoulGoal</Text>
          <Text style={styles.tagline}>你的专属 AI 目标教练</Text>
        </View>
        
        {/* 特性介绍 */}
        <View style={styles.featuresSection}>
          <FeatureItem
            emoji="🤖"
            title="AI 个性化指导"
            description="基于 MBTI 匹配最适合你的教练"
          />
          <FeatureItem
            emoji="📊"
            title="可视化追踪"
            description="直观展示你的成长轨迹"
          />
          <FeatureItem
            emoji="🔥"
            title="习惯养成"
            description="连续打卡，建立持久的好习惯"
          />
        </View>
        
        {/* 操作按钮 */}
        <View style={styles.actionSection}>
          <Button
            title="开始使用"
            onPress={() => router.push('/register')}
            size="large"
            fullWidth
            style={styles.primaryButton}
            textStyle={styles.primaryButtonText}
          />
          
          <Button
            title="已有账号？登录"
            onPress={() => router.push('/login')}
            variant="ghost"
            size="large"
            fullWidth
            style={styles.secondaryButton}
            textStyle={styles.secondaryButtonText}
          />
        </View>
      </SafeAreaContainer>
    </LinearGradient>
  );
}

// 特性项组件
const FeatureItem = ({ emoji, title, description }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureEmoji}>{emoji}</Text>
    <View style={styles.featureContent}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  headerSection: {
    alignItems: 'center',
    marginTop: height * 0.08,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoEmoji: {
    fontSize: 48,
  },
  appName: {
    fontSize: 36,
    fontWeight: '800',
    color: Colors.white,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  featuresSection: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 40,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
  },
  featureEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  actionSection: {
    paddingBottom: 20,
  },
  primaryButton: {
    backgroundColor: Colors.white,
    marginBottom: 12,
  },
  primaryButtonText: {
    color: Colors.primary,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: Colors.white,
  },
});