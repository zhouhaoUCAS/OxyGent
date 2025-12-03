/**
 * 页面头部组件
 * 
 * 功能：
 * - 返回按钮
 * - 标题
 * - 右侧操作按钮
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} HeaderProps
 * @property {string} title - 标题
 * @property {boolean} showBack - 是否显示返回按钮
 * @property {Function} onBack - 自定义返回回调
 * @property {React.ReactNode} rightAction - 右侧操作组件
 * @property {boolean} transparent - 是否透明背景
 * @property {Object} style - 自定义样式
 */

export const Header = ({
  title,
  showBack = true,
  onBack,
  rightAction,
  transparent = false,
  style,
}) => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // 处理返回
  const handleBack = () => {
    hapticFeedback('light');
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };
  
  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
        transparent && styles.transparent,
        style,
      ]}
    >
      <View style={styles.content}>
        {/* 左侧区域 */}
        <View style={styles.leftSection}>
          {showBack && (
            <TouchableOpacity
              onPress={handleBack}
              style={styles.backButton}
            >
              <Ionicons
                name="chevron-back"
                size={24}
                color={transparent ? Colors.white : Colors.text}
              />
            </TouchableOpacity>
          )}
        </View>
        
        {/* 标题 */}
        <View style={styles.titleSection}>
          {title && (
            <Text
              style={[
                styles.title,
                transparent && styles.titleTransparent,
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          )}
        </View>
        
        {/* 右侧区域 */}
        <View style={styles.rightSection}>
          {rightAction}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  },
  content: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  leftSection: {
    width: 56,
    alignItems: 'flex-start',
  },
  titleSection: {
    flex: 1,
    alignItems: 'center',
  },
  rightSection: {
    width: 56,
    alignItems: 'flex-end',
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
  },
  titleTransparent: {
    color: Colors.white,
  },
});