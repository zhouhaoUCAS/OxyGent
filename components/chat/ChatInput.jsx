/**
 * 聊天输入框组件
 * 
 * 功能：
 * - 文本输入
 * - 发送按钮
 * - 自适应高度
 * - 键盘避让
 */

import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/colors';
import { hapticFeedback } from '../../utils/helpers';

/**
 * @typedef {Object} ChatInputProps
 * @property {Function} onSend - 发送回调
 * @property {boolean} disabled - 是否禁用
 * @property {string} placeholder - 占位文字
 */

export const ChatInput = ({
  onSend,
  disabled = false,
  placeholder = '输入消息...',
}) => {
  console.log('[ChatInput] 组件渲染, disabled:', disabled, 'placeholder:', placeholder);

  const [text, setText] = useState('');
  const [inputHeight, setInputHeight] = useState(40);
  const inputRef = useRef(null);

  // 是否可发送
  const canSend = text.trim().length > 0 && !disabled;
  
  // 处理发送
  const handleSend = () => {
    if (!canSend) return;
    
    hapticFeedback('light');
    onSend?.(text.trim());
    setText('');
    setInputHeight(40);
  };
  
  // 处理内容变化（自适应高度）
  const handleContentSizeChange = (event) => {
    const height = event.nativeEvent.contentSize.height;
    setInputHeight(Math.min(Math.max(height, 40), 120));
  };
  
  return (
    <View style={styles.container}>
      {console.log('[ChatInput] 返回组件 JSX')}
      {/* 输入框 */}
      <View style={[styles.inputWrapper, { minHeight: inputHeight + 16 }]}>
        <TextInput
          ref={inputRef}
          value={text}
          onChangeText={setText}
          placeholder={placeholder}
          placeholderTextColor={Colors.textTertiary}
          multiline
          onContentSizeChange={handleContentSizeChange}
          style={[styles.input, { height: inputHeight }]}
          editable={!disabled}
        />
      </View>

      {/* 发送按钮 */}
      <TouchableOpacity
        onPress={handleSend}
        disabled={!canSend}
        activeOpacity={0.7}
        style={styles.sendButton}
      >
        {canSend ? (
          <LinearGradient
            colors={Colors.gradients.primary}
            style={styles.sendButtonGradient}
          >
            <Ionicons
              name="arrow-up"
              size={20}
              color={Colors.white}
            />
          </LinearGradient>
        ) : (
          <View style={styles.sendButtonDisabled}>
            <Ionicons
              name="arrow-up"
              size={20}
              color={Colors.textTertiary}
            />
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    minHeight: 64,
    position: 'relative',
    zIndex: 1000,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  input: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 22,
    padding: 0,
    margin: 0,
  },
  sendButton: {
    marginBottom: 4,
  },
  sendButtonGradient: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});