/**
 * 进度条组件
 * 
 * 功能：
 * - 显示进度百分比
 * - 支持动画效果
 * - 支持渐变颜色
 * - 支持显示文字
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} ProgressBarProps
 * @property {number} progress - 进度值 (0-1)
 * @property {number} height - 高度
 * @property {string} backgroundColor - 背景颜色
 * @property {string} progressColor - 进度颜色
 * @property {boolean} gradient - 是否使用渐变
 * @property {boolean} showPercentage - 是否显示百分比
 * @property {boolean} animated - 是否动画
 * @property {Object} style - 自定义样式
 */

export const ProgressBar = ({
  progress = 0,
  height = 8,
  backgroundColor = Colors.backgroundSecondary,
  progressColor = Colors.primary,
  gradient = false,
  showPercentage = false,
  animated = true,
  style,
}) => {
  // 确保进度在 0-1 之间
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  
  // 动画值
  const animatedWidth = useRef(new Animated.Value(0)).current;
  
  // 进度变化时更新动画
  useEffect(() => {
    if (animated) {
      Animated.spring(animatedWidth, {
        toValue: clampedProgress,
        tension: 60,
        friction: 10,
        useNativeDriver: false,
      }).start();
    } else {
      animatedWidth.setValue(clampedProgress);
    }
  }, [clampedProgress, animated, animatedWidth]);
  
  // 计算百分比文字
  const percentageText = `${Math.round(clampedProgress * 100)}%`;
  
  return (
    <View style={style}>
      {/* 进度条 */}
      <View
        style={[
          styles.container,
          {
            height,
            borderRadius: height / 2,
            backgroundColor,
          },
        ]}
      >
        {/* 进度填充 */}
        <Animated.View
          style={[
            styles.progress,
            {
              borderRadius: height / 2,
              width: animatedWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        >
          {gradient ? (
            <LinearGradient
              colors={Colors.gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.gradient, { borderRadius: height / 2 }]}
            />
          ) : (
            <View
              style={[
                styles.fill,
                {
                  backgroundColor: progressColor,
                  borderRadius: height / 2,
                },
              ]}
            />
          )}
        </Animated.View>
      </View>
      
      {/* 百分比文字 */}
      {showPercentage && (
        <Text style={styles.percentage}>{percentageText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  fill: {
    flex: 1,
  },
  percentage: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'right',
  },
});