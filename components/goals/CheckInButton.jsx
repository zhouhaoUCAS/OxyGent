/**
 * 打卡按钮组件
 * 
 * 功能：
 * - 显示打卡状态
 * - 打卡动画效果
 * - 长按可添加备注
 */

import React, { useRef } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} CheckInButtonProps
 * @property {boolean} isCompleted - 是否已完成
 * @property {Function} onPress - 点击回调
 * @property {Function} onLongPress - 长按回调
 * @property {boolean} disabled - 是否禁用
 * @property {string} color - 主题颜色
 * @property {'small'|'medium'|'large'} size - 尺寸
 */

export const CheckInButton = ({
  isCompleted = false,
  onPress,
  onLongPress,
  disabled = false,
  color = Colors.primary,
  size = 'medium',
}) => {
  // 动画值
  const scaleAnim = useRef(new Animated.Value(1)).current;
  
  // 获取尺寸
  const dimension = size === 'large' ? 72 : size === 'small' ? 44 : 56;
  const iconSize = size === 'large' ? 36 : size === 'small' ? 22 : 28;
  
  // 按下动画
  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };
  
  // 释放动画
  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };
  
  // 处理点击
  const handlePress = () => {
    if (disabled || isCompleted) return;
    
    // 触觉反馈
    hapticFeedback('success');
    
    // 弹跳动画
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 1.2,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
    
    onPress?.();
  };
  
  // 处理长按
  const handleLongPress = () => {
    if (disabled) return;
    hapticFeedback('medium');
    onLongPress?.();
  };
  
  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: dimension,
          height: dimension,
          borderRadius: dimension / 2,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={handlePress}
        onLongPress={handleLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        activeOpacity={1}
        style={styles.touchable}
      >
        {isCompleted ? (
          // 已完成状态
          <LinearGradient
            colors={[Colors.success, '#34D399']}
            style={[
              styles.button,
              {
                width: dimension,
                height: dimension,
                borderRadius: dimension / 2,
              },
            ]}
          >
            <Ionicons
              name="checkmark"
              size={iconSize}
              color={Colors.white}
            />
          </LinearGradient>
        ) : (
          // 未完成状态
          <LinearGradient
            colors={[color, `${color}CC`]}
            style={[
              styles.button,
              styles.shadow,
              {
                width: dimension,
                height: dimension,
                borderRadius: dimension / 2,
                shadowColor: color,
              },
            ]}
          >
            <Ionicons
              name="add"
              size={iconSize}
              color={Colors.white}
            />
          </LinearGradient>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'visible',
  },
  touchable: {
    flex: 1,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  shadow: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
});