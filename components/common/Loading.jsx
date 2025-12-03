/**
 * 加载状态组件
 * 
 * 功能：
 * - 支持全屏加载
 * - 支持内联加载
 * - 支持自定义提示文字
 */

import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} LoadingProps
 * @property {'fullscreen'|'inline'|'overlay'} type - 加载类型
 * @property {string} message - 提示文字
 * @property {'small'|'large'} size - 指示器尺寸
 * @property {string} color - 指示器颜色
 */

export const Loading = ({
  type = 'inline',
  message,
  size = 'large',
  color = Colors.primary,
}) => {
  // 内联加载
  if (type === 'inline') {
    return (
      <View style={styles.inlineContainer}>
        <ActivityIndicator size={size} color={color} />
        {message && (
          <Text style={styles.message}>{message}</Text>
        )}
      </View>
    );
  }
  
  // 全屏加载
  if (type === 'fullscreen') {
    return (
      <View style={styles.fullscreenContainer}>
        <View style={styles.loadingBox}>
          <ActivityIndicator size={size} color={color} />
          {message && (
            <Text style={styles.message}>{message}</Text>
          )}
        </View>
      </View>
    );
  }
  
  // 覆盖层加载
  if (type === 'overlay') {
    return (
      <View style={styles.overlayContainer}>
        <View style={styles.overlay} />
        <View style={styles.loadingBox}>
          <ActivityIndicator size={size} color={color} />
          {message && (
            <Text style={styles.message}>{message}</Text>
          )}
        </View>
      </View>
    );
  }
  
  return null;
};

const styles = StyleSheet.create({
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  fullscreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  loadingBox: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
