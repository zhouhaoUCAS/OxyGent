/**
 * 登录页面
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
import { isValidEmail } from '../../utils/validation';
import { Alert } from 'react-native';
export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuth();
  
  // 表单状态
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  
  // 表单验证
  const validate = () => {
    const newErrors = {};
    
    if (!email.trim()) {
      newErrors.email = '请输入邮箱';
    } else if (!isValidEmail(email)) {
      newErrors.email = '请输入有效的邮箱地址';
    }
    
    if (!password) {
      newErrors.password = '请输入密码';
    } else if (password.length < 6) {
      newErrors.password = '密码至少6位';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  // 处理登录
  const handleLogin = async () => {
    console.log('[LoginScreen] handleLogin 开始');
    console.log('[LoginScreen] email:', email, 'password:', password ? '***' : '空');
    
    clearError();
    
    if (!validate()) {
      console.log('[LoginScreen] 验证失败');
      return;
    }
    
    console.log('[LoginScreen] 验证通过，准备调用 login...');
    console.log('[LoginScreen] isLoading 当前值:', isLoading);
    
    try {
      const result = await login(email, password);
      console.log('[LoginScreen] login 返回结果:', result);
      
      if (!result.success) {
        setErrors({ form: result.error || '登录失败，请检查邮箱和密码' });
      } else {
        console.log('[LoginScreen] 登录成功，应该跳转了');
      }
    } catch (error) {
      console.error('[LoginScreen] login 抛出异常:', error);
      setErrors({ form: error.message || '登录出错' });
    }
    
    console.log('[LoginScreen] handleLogin 结束');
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
            <Text style={styles.title}>欢迎回来</Text>
            <Text style={styles.subtitle}>登录继续你的目标之旅</Text>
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
              placeholder="请输入密码"
              secureTextEntry
              error={errors.password}
              leftIcon={
                <Ionicons name="lock-closed-outline" size={20} color={Colors.textSecondary} />
              }
            />
            
            {/* 忘记密码 */}
            <TouchableOpacity
              onPress={() => router.push('/forgot-password')}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>忘记密码？</Text>
            </TouchableOpacity>
            
            {/* 登录按钮 */}
            <Button
              title="登录"
              onPress={handleLogin}
              loading={isLoading}
              size="large"
              fullWidth
              gradient
              style={styles.loginButton}
            />
          </View>
          
          {/* 注册链接 */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>还没有账号？</Text>
            <TouchableOpacity onPress={() => router.replace('/register')}>
              <Text style={styles.footerLink}>立即注册</Text>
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
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  loginButton: {
    marginTop: 8,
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