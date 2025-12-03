/**
 * 安全区域容器组件
 * 
 * 处理 iOS 刘海屏和 Android 状态栏
 */

import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} SafeAreaContainerProps
 * @property {React.ReactNode} children - 子元素
 * @property {Object} style - 自定义样式
 * @property {string} backgroundColor - 背景颜色
 * @property {boolean} edges - 需要处理的边缘 { top, bottom, left, right }
 * @property {'light'|'dark'} statusBarStyle - 状态栏样式
 */

export const SafeAreaContainer = ({
  children,
  style,
  backgroundColor = Colors.background,
  edges = { top: true, bottom: true },
  statusBarStyle = 'dark',
}) => {
  const insets = useSafeAreaInsets();
  
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
          paddingTop: edges.top ? insets.top : 0,
          paddingBottom: edges.bottom ? insets.bottom : 0,
          paddingLeft: edges.left ? insets.left : 0,
          paddingRight: edges.right ? insets.right : 0,
        },
        style,
      ]}
    >
      <StatusBar
        barStyle={statusBarStyle === 'light' ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});