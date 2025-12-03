/**
 * 头像组件
 * 
 * 功能：
 * - 支持图片头像
 * - 支持文字头像（首字母）
 * - 支持多种尺寸
 * - 支持在线状态指示器
 */

import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
} from 'react-native';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} AvatarProps
 * @property {string} source - 图片 URL
 * @property {string} name - 名称（用于生成首字母）
 * @property {'xs'|'sm'|'md'|'lg'|'xl'} size - 尺寸
 * @property {boolean} showOnline - 是否显示在线状态
 * @property {boolean} isOnline - 是否在线
 * @property {Object} style - 自定义样式
 */

// 尺寸映射
const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

export const Avatar = ({
  source,
  name,
  size = 'md',
  showOnline = false,
  isOnline = false,
  style,
}) => {
  const dimension = sizeMap[size] || sizeMap.md;
  const fontSize = dimension * 0.4;
  
  // 获取首字母
  const getInitials = () => {
    if (!name) return '?';
    const words = name.trim().split(' ');
    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }
    return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
  };
  
  // 根据名称生成颜色
  const getBackgroundColor = () => {
    if (!name) return Colors.backgroundSecondary;
    const colors = [
      '#6366F1', '#8B5CF6', '#EC4899', '#F59E0B',
      '#10B981', '#3B82F6', '#EF4444', '#14B8A6',
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };
  
  return (
    <View style={[styles.container, style]}>
      {source ? (
        // 图片头像
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
            },
          ]}
        />
      ) : (
        // 文字头像
        <View
          style={[
            styles.initialsContainer,
            {
              width: dimension,
              height: dimension,
              borderRadius: dimension / 2,
              backgroundColor: getBackgroundColor(),
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize }]}>
            {getInitials()}
          </Text>
        </View>
      )}
      
      {/* 在线状态指示器 */}
      {showOnline && (
        <View
          style={[
            styles.onlineIndicator,
            {
              backgroundColor: isOnline ? Colors.success : Colors.textTertiary,
              width: dimension * 0.3,
              height: dimension * 0.3,
              borderRadius: dimension * 0.15,
              borderWidth: dimension * 0.06,
            },
          ]}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  image: {
    backgroundColor: Colors.backgroundSecondary,
  },
  initialsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: Colors.white,
    fontWeight: '600',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderColor: Colors.white,
  },
});