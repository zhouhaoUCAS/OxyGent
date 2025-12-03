// app/(auth)/forgot-password.jsx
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
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Input } from '../../components/';
import { Button } from '../../components/';
import { Card } from '../../components/';
import { Colors as colors} from '../../constants/colors';
import { authService } from '../../services';
import { isValidEmail } from '../../utils/validation';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: 输入邮箱, 2: 输入验证码, 3: 重置密码, 4: 完成
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [countdown, setCountdown] = useState(0);

  // 发送验证码
  const handleSendCode = async () => {
    const emailError = isValidEmail(email);
    if (emailError) {
      setErrors({ email: emailError });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await authService.sendResetCode(email);
      setStep(2);
      startCountdown();
    } catch (error) {
      setErrors({ email: error.message || '发送验证码失败，请稍后重试' });
    } finally {
      setLoading(false);
    }
  };

  // 验证验证码
  const handleVerifyCode = async () => {
    if (code.length !== 6) {
      setErrors({ code: '请输入6位验证码' });
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await authService.verifyResetCode(email, code);
      setStep(3);
    } catch (error) {
      setErrors({ code: error.message || '验证码错误或已过期' });
    } finally {
      setLoading(false);
    }
  };

  // 重置密码
  const handleResetPassword = async () => {
    const newErrors = {};

    if (newPassword.length < 8) {
      newErrors.newPassword = '密码至少需要8位';
    }

    if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = '两次输入的密码不一致';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await authService.resetPassword(email, code, newPassword);
      setStep(4);
    } catch (error) {
      setErrors({ newPassword: error.message || '重置密码失败，请稍后重试' });
    } finally {
      setLoading(false);
    }
  };

  // 倒计时
  const startCountdown = () => {
    setCountdown(60);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 重新发送验证码
  const handleResendCode = () => {
    if (countdown === 0) {
      handleSendCode();
    }
  };

  // 渲染步骤指示器
  const renderStepIndicator = () => (
    <View style={styles.stepContainer}>
      {[1, 2, 3].map((s) => (
        <View key={s} style={styles.stepItem}>
          <View
            style={[
              styles.stepCircle,
              step >= s && styles.stepCircleActive,
              step > s && styles.stepCircleCompleted,
            ]}
          >
            {step > s ? (
              <Ionicons name="checkmark" size={16} color={colors.white} />
            ) : (
              <Text
                style={[
                  styles.stepNumber,
                  step >= s && styles.stepNumberActive,
                ]}
              >
                {s}
              </Text>
            )}
          </View>
          {s < 3 && (
            <View
              style={[styles.stepLine, step > s && styles.stepLineActive]}
            />
          )}
        </View>
      ))}
    </View>
  );

  // 渲染步骤1：输入邮箱
  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <View style={styles.iconContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={styles.iconGradient}
        >
          <Ionicons name="mail-outline" size={40} color={colors.white} />
        </LinearGradient>
      </View>

      <Text style={styles.stepTitle}>找回密码</Text>
      <Text style={styles.stepDescription}>
        请输入您注册时使用的邮箱地址，我们将发送验证码帮助您重置密码
      </Text>

      <Input
        placeholder="请输入邮箱地址"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        leftIcon="mail-outline"
        error={errors.email}
      />

      <Button
        title="发送验证码"
        onPress={handleSendCode}
        loading={loading}
        style={styles.button}
      />
    </View>
  );

  // 渲染步骤2：输入验证码
  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <View style={styles.iconContainer}>
        <LinearGradient
          colors={colors.gradients.secondary}
          style={styles.iconGradient}
        >
          <Ionicons name="keypad-outline" size={40} color={colors.white} />
        </LinearGradient>
      </View>

      <Text style={styles.stepTitle}>输入验证码</Text>
      <Text style={styles.stepDescription}>
        验证码已发送至 {email}，请在 10 分钟内完成验证
      </Text>

      <Input
        placeholder="请输入6位验证码"
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        maxLength={6}
        leftIcon="keypad-outline"
        error={errors.code}
      />

      <View style={styles.resendContainer}>
        <Text style={styles.resendText}>没有收到验证码？</Text>
        <TouchableOpacity
          onPress={handleResendCode}
          disabled={countdown > 0}
        >
          <Text
            style={[
              styles.resendButton,
              countdown > 0 && styles.resendButtonDisabled,
            ]}
          >
            {countdown > 0 ? `${countdown}秒后重发` : '重新发送'}
          </Text>
        </TouchableOpacity>
      </View>

      <Button
        title="验证"
        onPress={handleVerifyCode}
        loading={loading}
        style={styles.button}
      />

      <TouchableOpacity onPress={() => setStep(1)} style={styles.backButton}>
        <Text style={styles.backButtonText}>返回上一步</Text>
      </TouchableOpacity>
    </View>
  );

  // 渲染步骤3：重置密码
  const renderStep3 = () => (
    <View style={styles.stepContent}>
      <View style={styles.iconContainer}>
        <LinearGradient
          colors={colors.gradients.success}
          style={styles.iconGradient}
        >
          <Ionicons name="lock-closed-outline" size={40} color={colors.white} />
        </LinearGradient>
      </View>

      <Text style={styles.stepTitle}>设置新密码</Text>
      <Text style={styles.stepDescription}>
        请设置您的新密码，密码长度至少为8位
      </Text>

      <Input
        placeholder="请输入新密码"
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
        leftIcon="lock-closed-outline"
        error={errors.newPassword}
      />

      <Input
        placeholder="请再次输入新密码"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        leftIcon="lock-closed-outline"
        error={errors.confirmPassword}
        containerStyle={styles.inputSpacing}
      />

      <Button
        title="重置密码"
        onPress={handleResetPassword}
        loading={loading}
        style={styles.button}
      />
    </View>
  );

  // 渲染步骤4：完成
  const renderStep4 = () => (
    <View style={styles.stepContent}>
      <View style={styles.iconContainer}>
        <LinearGradient
          colors={colors.gradients.success}
          style={styles.iconGradient}
        >
          <Ionicons name="checkmark-circle-outline" size={48} color={colors.white} />
        </LinearGradient>
      </View>

      <Text style={styles.stepTitle}>密码重置成功！</Text>
      <Text style={styles.stepDescription}>
        您的密码已成功重置，请使用新密码登录
      </Text>

      <Button
        title="返回登录"
        onPress={() => router.replace('/login')}
        style={styles.button}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 头部 */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backIcon}
            >
              <Ionicons name="arrow-back" size={24} color={colors.text.primary} />
            </TouchableOpacity>
          </View>

          {/* 步骤指示器 */}
          {step < 4 && renderStepIndicator()}

          {/* 内容卡片 */}
          <Card style={styles.card}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
          </Card>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  backIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: colors.primary,
  },
  stepCircleCompleted: {
    backgroundColor: colors.success,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  stepNumberActive: {
    color: colors.white,
  },
  stepLine: {
    width: 60,
    height: 2,
    backgroundColor: colors.gray[200],
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: colors.success,
  },
  card: {
    padding: 24,
  },
  stepContent: {
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  stepDescription: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  button: {
    width: '100%',
    marginTop: 16,
  },
  inputSpacing: {
    marginTop: 16,
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  resendText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  resendButton: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  resendButtonDisabled: {
    color: colors.text.light,
  },
  backButton: {
    marginTop: 20,
    padding: 10,
  },
  backButtonText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});