/**
 * AI 教练卡片组件
 * 
 * 用于展示和选择 AI 教练
 */

import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} CompanionCardProps
 * @property {Object} companion - 教练信息
 * @property {boolean} isSelected - 是否选中
 * @property {Function} onPress - 点击回调
 * @property {'compact'|'full'} variant - 变体
 */

export const CompanionCard = ({
  companion,
  isSelected = false,
  onPress,
  variant = 'full',
}) => {
  // 处理点击
  const handlePress = () => {
    hapticFeedback('light');
    onPress?.(companion);
  };
  
  // 紧凑模式
  if (variant === 'compact') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.7}
        style={[
          styles.compactContainer,
          isSelected && styles.compactSelected,
        ]}
      >
        <Image
          source={companion.avatar}
          style={styles.compactAvatar}
        />
        <Text style={styles.compactName} numberOfLines={1}>
          {companion.name}
        </Text>
        {isSelected && (
          <View style={styles.checkmark}>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={Colors.success}
            />
          </View>
        )}
      </TouchableOpacity>
    );
  }
  
  // 完整模式
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      style={[styles.container, isSelected && styles.containerSelected]}
    >
      {/* 背景渐变 */}
      <LinearGradient
        colors={companion.gradientColors || Colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* 选中标记 */}
        {isSelected && (
          <View style={styles.selectedBadge}>
            <Ionicons
              name="checkmark"
              size={16}
              color={Colors.white}
            />
          </View>
        )}
        
        {/* 头像 */}
        <Image
          source={companion.avatar}
          style={styles.avatar}
        />
        
        {/* 信息 */}
        <View style={styles.info}>
          <Text style={styles.name}>{companion.name}</Text>
          <Text style={styles.mbti}>{companion.mbtiType}</Text>
          <Text style={styles.title} numberOfLines={1}>
            {companion.title}
          </Text>
        </View>
        
        {/* 特点标签 */}
        <View style={styles.tags}>
          {companion.strengths?.slice(0, 2).map((strength, index) => (
            <View key={index} style={styles.tag}>
              <Text style={styles.tagText}>{strength}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  containerSelected: {
    borderWidth: 3,
    borderColor: Colors.white,
  },
  gradient: {
    padding: 20,
  },
  selectedBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 12,
  },
  info: {
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 2,
  },
  mbti: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '500',
  },
  // 紧凑模式样式
  compactContainer: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: 12,
    width: 90,
  },
  compactSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  compactAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 8,
  },
  compactName: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});