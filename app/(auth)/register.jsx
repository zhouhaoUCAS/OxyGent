/**
 * 注册页面
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaContainer } from '../../components/';
import { Input } from '../../components/';
import { Button } from '../../components/';
import { useAuth } from '../../hooks/useAuth';
import { Colors } from '../../constants/colors';
import { isValidEmail, validatePassword } from '../../utils/validation';

export default function RegisterScreen() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuth();
  
  // 表单状态
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  
  // 表单验证
  const validate = () => {
    const newErrors = {};
    
    if (!name.trim()) {
      newErrors.name = '请输入昵称';
    } else if (name.trim().length < 2) {
      newErrors.name = '昵称至少2个字符';
    }
    
    if (!email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!isValidEmail(email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.errors?.[0] || '密码格式不正确';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = '两次密码输入不一致';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // 处理注册
  const handleRegister = async () => {
    clearError();
    
    if (!validate()) return;
    
    const result = await register(email, password, name);
    
    if (!result.success) {
      setErrors({ form: result.error || '注册失败，请稍后重试' });
    }
  };
  
  return (
    <SafeAreaContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* 返回按钮 */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          
          {/* 标题 */}
          <View style={styles.header}>
            <Text style={styles.title}>创建账号</Text>
            <Text style={styles.subtitle}>开始你的目标追踪之旅</Text>
          </View>
          
          {/* 表单 */}
          <View style={styles.form}>
            {/* 全局错误提示 */}
            {(errors.form || error) && (
              <View style={styles.errorBanner}>
                <Ionicons name="alert-circle" size={20} color={Colors.error} />
                <Text style={styles.errorBannerText}>
                  {errors.form || error}
                </Text>
              </View>
            )}
            
            <Input
              label="昵称"
              value={name}
              onChangeText={(text) => {
                setName(text);
                if (errors.name) setErrors({ ...errors, name: null });
              }}
              placeholder="你希望被怎么称呼"
              autoCapitalize="words"
              error={errors.name}
              leftIcon={
                <Ionicons name="person-outline" size={20} color={Colors.textSecondary} />
              }
            />
            
            <Input
              label="邮箱"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              placeholder="请输入邮箱"
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email}
              leftIcon={
                <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} />
              }
            />
            
            <Input
              label="密码"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              placeholder="至少6位，包含字母和数字"
              secureTextEntry
              error={errors.password}
              leftIcon={
                <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} />
              }
            />
            
            <Input
              label="确认密码"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: null });
              }}
              placeholder="再次输入密码"
              secureTextEntry
              error={errors.confirmPassword}
              leftIcon={
                <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} />
              }
            />
            
            {/* 注册按钮 */}
            <Button
              title="注册"
              onPress={handleRegister}
              loading={isLoading}
              size="large"
              fullWidth
              gradient
              style={styles.registerButton}
            />
            
            {/* 用户协议 */}
            <Text style={styles.terms}>
              注册即表示你同意我们的
              <Text style={styles.termsLink}>用户协议</Text>
              和
              <Text style={styles.termsLink}>隐私政策</Text>
            </Text>
          </View>
          
          {/* 登录链接 */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>已有账号？</Text>
            <TouchableOpacity onPress={() => router.replace('/login')}>
              <Text style={styles.footerLink}>立即登录</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  backButton: {
    marginTop: 8,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  header: {
    marginTop: 20,
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  form: {
    flex: 1,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${Colors.error}10`,
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  errorBannerText: {
    fontSize: 14,
    color: Colors.error,
    marginLeft: 8,
    flex: 1,
  },
  registerButton: {
    marginTop: 16,
  },
  terms: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  footerLink: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: 4,
  },
});