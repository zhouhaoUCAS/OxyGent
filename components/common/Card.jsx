/**
 * 通用卡片组件
 * 
 * 功能：
 * - 支持阴影效果
 * - 支持可点击状态
 * - 支持不同变体
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - 子元素
 * @property {Function} onPress - 点击回调
 * @property {'default'|'elevated'|'outlined'} variant - 变体
 * @property {Object} style - 自定义样式
 * @property {boolean} disabled - 是否禁用点击
 */

export const Card = ({
  children,
  onPress,
  variant = 'default',
  style,
  disabled = false,
}) => {
  // 获取变体样式
  const variantStyle = getVariantStyle(variant);
  
  // 处理点击
  const handlePress = () => {
    if (disabled) return;
    hapticFeedback('light');
    onPress?.();
  };
  
  // 如果可点击，使用 TouchableOpacity
  if (onPress) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled}
        activeOpacity={0.7}
        style={[styles.card, variantStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }
  
  // 不可点击，使用普通 View
  return (
    <View style={[styles.card, variantStyle, style]}>
      {children}
    </View>
  );
};

/**
 * 获取变体样式
 * @param {string} variant - 变体类型
 * @returns {Object} 样式对象
 */
const getVariantStyle = (variant) => {
  switch (variant) {
    case 'elevated':
      return {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 4,
      };
    case 'outlined':
      return {
        borderWidth: 1,
        borderColor: Colors.border,
        shadowOpacity: 0,
        elevation: 0,
      };
    case 'default':
    default:
      return {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
      };
  }
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
  },
});