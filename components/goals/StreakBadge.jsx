/**
 * 连续打卡徽章组件
 * 
 * 显示用户的连续打卡天数
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} StreakBadgeProps
 * @property {number} streak - 连续天数
 * @property {'small'|'medium'|'large'} size - 尺寸
 * @property {Object} style - 自定义样式
 */

export const StreakBadge = ({
  streak,
  size = 'small',
  style,
}) => {
  // 获取颜色（根据连续天数）
  const getColor = () => {
    if (streak >= 30) return '#F59E0B'; // 金色
    if (streak >= 14) return '#8B5CF6'; // 紫色
    if (streak >= 7) return Colors.primary; // 主色
    return Colors.textSecondary;
  };
  
  // 获取尺寸样式
  const sizeStyles = getSizeStyles(size);
  const color = getColor();
  
  return (
    <View
      style={[
        styles.container,
        sizeStyles.container,
        { backgroundColor: `${color}15` },
        style,
      ]}
    >
      <Ionicons
        name="flame"
        size={sizeStyles.iconSize}
        color={color}
      />
      <Text style={[styles.text, sizeStyles.text, { color }]}>
        {streak}
      </Text>
    </View>
  );
};

const getSizeStyles = (size) => {
  switch (size) {
    case 'large':
      return {
        container: {
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 12,
        },
        iconSize: 20,
        text: {
          fontSize: 16,
        },
      };
    case 'medium':
      return {
        container: {
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: 10,
        },
        iconSize: 16,
        text: {
          fontSize: 14,
        },
      };
    case 'small':
    default:
      return {
        container: {
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 8,
        },
        iconSize: 12,
        text: {
          fontSize: 12,
        },
      };
  }
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    marginLeft: 4,
  },
});