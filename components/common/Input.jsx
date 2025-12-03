/**
 * 通用输入框组件
 * 
 * 功能：
 * - 支持标签和错误提示
 * - 支持左右图标
 * - 支持密码显示切换
 * - 支持多行文本
 * - 聚焦高亮效果
 */

import React, { useState, forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

/**
 * @typedef {Object} InputProps
 * @property {string} label - 标签文字
 * @property {string} value - 输入值
 * @property {Function} onChangeText - 值变化回调
 * @property {string} placeholder - 占位文字
 * @property {string} error - 错误信息
 * @property {boolean} secureTextEntry - 是否密码输入
 * @property {React.ReactNode} leftIcon - 左侧图标
 * @property {React.ReactNode} rightIcon - 右侧图标
 * @property {boolean} multiline - 是否多行
 * @property {number} numberOfLines - 行数
 * @property {boolean} disabled - 是否禁用
 * @property {Object} style - 容器样式
 * @property {Object} inputStyle - 输入框样式
 */

export const Input = forwardRef(({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  leftIcon,
  rightIcon,
  multiline = false,
  numberOfLines = 1,
  disabled = false,
  style,
  inputStyle,
  ...props
}, ref) => {
  // 聚焦状态
  const [isFocused, setIsFocused] = useState(false);
  
  // 密码显示状态
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  
  // 处理聚焦
  const handleFocus = (e) => {
    setIsFocused(true);
    props.onFocus?.(e);
  };
  
  // 处理失焦
  const handleBlur = (e) => {
    setIsFocused(false);
    props.onBlur?.(e);
  };
  
  // 切换密码显示
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  
  // 获取边框颜色
  const getBorderColor = () => {
    if (error) return Colors.error;
    if (isFocused) return Colors.primary;
    return Colors.border;
  };
  
  return (
    <View style={[styles.container, style]}>
      {/* 标签 */}
      {label && (
        <Text style={styles.label}>{label}</Text>
      )}
      
      {/* 输入框容器 */}
      <View
        style={[
          styles.inputContainer,
          { borderColor: getBorderColor() },
          isFocused && styles.inputContainerFocused,
          multiline && styles.multilineContainer,
          disabled && styles.disabledContainer,
        ]}
      >
        {/* 左侧图标 */}
        {leftIcon && (
          <View style={styles.leftIcon}>{leftIcon}</View>
        )}
        
        {/* 文本输入 */}
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textTertiary}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={!disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[
            styles.input,
            multiline && styles.multilineInput,
            inputStyle,
          ]}
          {...props}
        />
        
        {/* 密码显示切换按钮 */}
        {secureTextEntry && (
          <TouchableOpacity
            onPress={togglePasswordVisibility}
            style={styles.rightIcon}
          >
            <Ionicons
              name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        )}
        
        {/* 右侧图标 */}
        {!secureTextEntry && rightIcon && (
          <View style={styles.rightIcon}>{rightIcon}</View>
        )}
      </View>
      
      {/* 错误信息 */}
      {error && (
        <View style={styles.errorContainer}>
          <Ionicons
            name="alert-circle"
            size={14}
            color={Colors.error}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
});

// 设置显示名称（用于调试）
Input.displayName = 'Input';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    backgroundColor: Colors.background,
    paddingHorizontal: 12,
  },
  inputContainerFocused: {
    backgroundColor: Colors.white,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  multilineContainer: {
    alignItems: 'flex-start',
    paddingVertical: 12,
  },
  disabledContainer: {
    backgroundColor: Colors.backgroundSecondary,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 12,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 80,
  },
  leftIcon: {
    marginRight: 10,
  },
  rightIcon: {
    marginLeft: 10,
    padding: 4,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  errorText: {
    fontSize: 12,
    color: Colors.error,
    marginLeft: 4,
  },
});