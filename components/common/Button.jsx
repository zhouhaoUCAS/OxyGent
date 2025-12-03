import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
  Alert,  // 添加这个
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  gradient = false,
  style,
  textStyle,
}) => {
  // 处理点击事件 - 添加调试
  const handlePress = async () => {
    console.log(`[Button] "${title}" 被点击`, { loading, disabled });
    
    if (loading || disabled) {
      console.log(`[Button] "${title}" 被阻止: loading=${loading}, disabled=${disabled}`);
      return;
    }
    
    // // 触觉反馈
    // try {
    //   hapticFeedback('light');
    // } catch (e) {
    //   console.warn('[Button] hapticFeedback error:', e);
    // }
    
    if (!onPress) {
      console.warn(`[Button] "${title}" 没有 onPress 回调`);
      return;
    }
    
    try {
      console.log(`[Button] "${title}" 执行 onPress...`);
      await onPress();
      console.log(`[Button] "${title}" onPress 完成`);
    } catch (error) {
      console.error(`[Button] "${title}" onPress 错误:`, error);
      Alert.alert('Button Error', `${title}: ${error.message}`);
    }
  };
  
  // 获取变体样式
  const variantStyles = getVariantStyles(variant, disabled);
  
  // 获取尺寸样式
  const sizeStyles = getSizeStyles(size);
  
  // 按钮内容
  const buttonContent = (
    <View style={styles.content}>
      {leftIcon && !loading && (
        <View style={styles.leftIcon}>{leftIcon}</View>
      )}
      
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variantStyles.textColor}
        />
      ) : (
        <Text
          style={[
            styles.text,
            { color: variantStyles.textColor },
            sizeStyles.text,
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
      
      {rightIcon && !loading && (
        <View style={styles.rightIcon}>{rightIcon}</View>
      )}
    </View>
  );
  
  // 如果使用渐变背景
  if (gradient && variant === 'primary' && !disabled) {
    return (
      <TouchableOpacity
        onPress={handlePress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[fullWidth && styles.fullWidth, style]}
      >
        <LinearGradient
          colors={Colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.button,
            sizeStyles.button,
            styles.gradientButton,
          ]}
        >
          {buttonContent}
        </LinearGradient>
      </TouchableOpacity>
    );
  }
  
  // 普通按钮
  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.button,
        variantStyles.button,
        sizeStyles.button,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {buttonContent}
    </TouchableOpacity>
  );
};

// getVariantStyles 和 getSizeStyles 保持不变...
const getVariantStyles = (variant, disabled) => {
  const opacity = disabled ? 0.5 : 1;
  
  switch (variant) {
    case 'primary':
      return {
        button: {
          backgroundColor: Colors.primary,
          opacity,
        },
        textColor: Colors.white,
      };
    case 'secondary':
      return {
        button: {
          backgroundColor: Colors.primaryLight,
          opacity,
        },
        textColor: Colors.primary,
      };
    case 'outline':
      return {
        button: {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: Colors.primary,
          opacity,
        },
        textColor: Colors.primary,
      };
    case 'ghost':
      return {
        button: {
          backgroundColor: 'transparent',
          opacity,
        },
        textColor: Colors.primary,
      };
    case 'danger':
      return {
        button: {
          backgroundColor: Colors.error,
          opacity,
        },
        textColor: Colors.white,
      };
    default:
      return {
        button: {
          backgroundColor: Colors.primary,
          opacity,
        },
        textColor: Colors.white,
      };
  }
};

const getSizeStyles = (size) => {
  switch (size) {
    case 'small':
      return {
        button: {
          paddingVertical: 8,
          paddingHorizontal: 16,
          borderRadius: 8,
        },
        text: {
          fontSize: 14,
        },
      };
    case 'large':
      return {
        button: {
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 16,
        },
        text: {
          fontSize: 18,
        },
      };
    case 'medium':
    default:
      return {
        button: {
          paddingVertical: 12,
          paddingHorizontal: 24,
          borderRadius: 12,
        },
        text: {
          fontSize: 16,
        },
      };
  }
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientButton: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  leftIcon: {
    marginRight: 8,
  },
  rightIcon: {
    marginLeft: 8,
  },
  fullWidth: {
    width: '100%',
  },
});