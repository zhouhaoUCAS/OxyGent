/**
 * 统计卡片组件
 * 
 * 用于展示单个统计数据
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} StatsCardProps
 * @property {string} title - 标题
 * @property {string|number} value - 数值
 * @property {string} subtitle - 副标题
 * @property {string} icon - 图标名称
 * @property {string} color - 主题颜色
 * @property {boolean} gradient - 是否使用渐变背景
 * @property {Object} style - 自定义样式
 */

export const StatsCard = ({
  title,
  value,
  subtitle,
  icon,
  color = Colors.primary,
  gradient = false,
  style,
}) => {
  const content = (
    <>
      {/* 图标 */}
      {icon && (
        <View
          style={[
            styles.iconContainer,
            gradient
              ? { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
              : { backgroundColor: `${color}15` },
          ]}
        >
          <Ionicons
            name={icon}
            size={24}
            color={gradient ? Colors.white : color}
          />
        </View>
      )}
      
      {/* 数值 */}
      <Text
        style={[
          styles.value,
          gradient && { color: Colors.white },
        ]}
      >
        {value}
      </Text>
      
      {/* 标题 */}
      <Text
        style={[
          styles.title,
          gradient && { color: 'rgba(255, 255, 255, 0.9)' },
        ]}
      >
        {title}
      </Text>
      
      {/* 副标题 */}
      {subtitle && (
        <Text
          style={[
            styles.subtitle,
            gradient && { color: 'rgba(255, 255, 255, 0.7)' },
          ]}
        >
          {subtitle}
        </Text>
      )}
    </>
  );
  
  if (gradient) {
    return (
      <LinearGradient
        colors={[color, `${color}CC`]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.container, styles.gradientContainer, style]}
      >
        {content}
      </LinearGradient>
    );
  }
  
  return (
    <View style={[styles.container, style]}>
      {content}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  gradientContainer: {
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
    textAlign: 'center',
  },
});