/**
 * 模态框组件
 * 
 * 功能：
 * - 支持底部弹出和居中弹出
 * - 支持自定义内容
 * - 支持动画效果
 * - 点击背景关闭
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Modal as RNModal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * @typedef {Object} ModalProps
 * @property {boolean} visible - 是否可见
 * @property {Function} onClose - 关闭回调
 * @property {string} title - 标题
 * @property {React.ReactNode} children - 内容
 * @property {'bottom'|'center'} position - 位置
 * @property {boolean} showCloseButton - 是否显示关闭按钮
 * @property {boolean} closeOnBackdrop - 点击背景是否关闭
 */

export const Modal = ({
  visible,
  onClose,
  title,
  children,
  position = 'center',
  showCloseButton = true,
  closeOnBackdrop = true,
}) => {
  // 动画值
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(position === 'bottom' ? SCREEN_HEIGHT : 0)).current;
  
  // 显示/隐藏动画
  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: position === 'bottom' ? SCREEN_HEIGHT : 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, fadeAnim, slideAnim, position]);
  
  // 处理背景点击
  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      onClose?.();
    }
  };
  
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        {/* 背景遮罩 */}
        <TouchableWithoutFeedback onPress={handleBackdropPress}>
          <Animated.View
            style={[
              styles.backdrop,
              { opacity: fadeAnim },
            ]}
          />
        </TouchableWithoutFeedback>
        
        {/* 内容容器 */}
        <Animated.View
          style={[
            styles.contentContainer,
            position === 'bottom' ? styles.bottomPosition : styles.centerPosition,
            {
              opacity: position === 'center' ? fadeAnim : 1,
              transform: [
                {
                  translateY: position === 'bottom'
                    ? slideAnim
                    : fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [20, 0],
                      }),
                },
              ],
            },
          ]}
        >
          <View
            style={[
              styles.content,
              position === 'bottom' && styles.bottomContent,
            ]}
          >
            {/* 顶部拖动条（底部弹出时显示） */}
            {position === 'bottom' && (
              <View style={styles.handle} />
            )}
            
            {/* 标题栏 */}
            {(title || showCloseButton) && (
              <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                {showCloseButton && (
                  <TouchableOpacity
                    onPress={onClose}
                    style={styles.closeButton}
                  >
                    <Ionicons
                      name="close"
                      size={24}
                      color={Colors.textSecondary}
                    />
                  </TouchableOpacity>
                )}
              </View>
            )}
            
            {/* 内容 */}
            <View style={styles.body}>
              {children}
            </View>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerPosition: {
    padding: 24,
  },
  bottomPosition: {
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  content: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    maxHeight: SCREEN_HEIGHT * 0.8,
    width: '100%',
    maxWidth: 400,
  },
  bottomContent: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxWidth: '100%',
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  closeButton: {
    padding: 4,
    marginLeft: 12,
  },
  body: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});