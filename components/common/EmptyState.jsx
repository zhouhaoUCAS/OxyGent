/**
 * 空状态组件
 * 
 * 功能：
 * - 显示空数据时的占位内容
 * - 支持自定义图标、标题、描述
 * - 支持操作按钮
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { Button } from './Button';

/**
 * @typedef {Object} EmptyStateProps
 * @property {string} icon - 图标名称
 * @property {string} title - 标题
 * @property {string} description - 描述
 * @property {string} actionText - 操作按钮文字
 * @property {Function} onAction - 操作按钮回调
 * @property {Object} style - 自定义样式
 */

export const EmptyState = ({
  icon = 'file-tray-outline',
  title = '暂无数据',
  description,
  actionText,
  onAction,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {/* 图标 */}
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={64}
          color={Colors.textTertiary}
        />
      </View>
      
      {/* 标题 */}
      <Text style={styles.title}>{title}</Text>
      
      {/* 描述 */}
      {description && (
        <Text style={styles.description}>{description}</Text>
      )}
      
      {/* 操作按钮 */}
      {actionText && onAction && (
        <Button
          title={actionText}
          onPress={onAction}
          variant="primary"
          size="medium"
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  button: {
    minWidth: 160,
  },
});