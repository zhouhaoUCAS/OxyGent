// app/settings/api.jsx
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Button, Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { storage, STORAGE_KEYS } from '../../utils/storage';

export default function APISettingsScreen() {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [testing, setTesting] = useState(false);

  // 加载保存的 API Key
  useEffect(() => {
    loadAPIKey();
  }, []);

  const loadAPIKey = async () => {
    try {
      const savedKey = await storage.get(STORAGE_KEYS.OPENAI_API_KEY);
      if (savedKey) {
        setApiKey(savedKey);
      }
    } catch (error) {
      console.error('Load API key error:', error);
    }
  };

  const handleSave = async () => {
    if (!apiKey.trim()) {
      Alert.alert('提示', '请输入 OpenAI API Key');
      return;
    }

    if (!apiKey.startsWith('sk-')) {
      Alert.alert('错误', 'API Key 格式不正确，应该以 sk- 开头');
      return;
    }

    setLoading(true);
    try {
      await storage.set(STORAGE_KEYS.OPENAI_API_KEY, apiKey.trim());
      Alert.alert('成功', 'API Key 已保存');
    } catch (error) {
      Alert.alert('错误', '保存失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleTest = async () => {
    if (!apiKey.trim()) {
      Alert.alert('提示', '请先输入 API Key');
      return;
    }

    setTesting(true);
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: 'Hi' }],
          max_tokens: 10,
        }),
      });

      if (response.ok) {
        Alert.alert('成功', 'API Key 验证通过！');
      } else {
        const error = await response.json();
        Alert.alert('错误', error.error?.message || 'API Key 验证失败');
      }
    } catch (error) {
      Alert.alert('错误', '网络错误，请检查网络连接');
    } finally {
      setTesting(false);
    }
  };

  const handleClear = () => {
    Alert.alert(
      '确认',
      '确定要清除 API Key 吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '清除',
          style: 'destructive',
          onPress: async () => {
            try {
              await storage.remove(STORAGE_KEYS.OPENAI_API_KEY);
              setApiKey('');
              Alert.alert('成功', 'API Key 已清除');
            } catch (error) {
              Alert.alert('错误', '清除失败');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="API 配置" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 说明 */}
        <Card style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={24} color={colors.primary} />
            <Text style={styles.infoTitle}>关于 OpenAI API Key</Text>
          </View>
          <Text style={styles.infoText}>
            配置您自己的 OpenAI API Key 可以直接使用 OpenAI 服务进行对话。
          </Text>
          <Text style={styles.infoText}>
            API Key 将安全地存储在您的设备本地，不会上传到服务器。
          </Text>
        </Card>

        {/* API Key 输入 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>OpenAI API Key</Text>
          <Text style={styles.sectionDescription}>
            从 OpenAI 平台获取您的 API Key
          </Text>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={apiKey}
              onChangeText={setApiKey}
              placeholder="sk-..."
              placeholderTextColor={colors.textTertiary}
              secureTextEntry={!showKey}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowKey(!showKey)}
            >
              <Ionicons
                name={showKey ? 'eye-off' : 'eye'}
                size={20}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <View style={styles.buttonRow}>
            <Button
              title="测试连接"
              variant="outline"
              size="small"
              onPress={handleTest}
              loading={testing}
              style={styles.button}
            />
            <Button
              title="保存"
              size="small"
              onPress={handleSave}
              loading={loading}
              style={styles.button}
            />
          </View>

          {apiKey && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClear}
            >
              <Ionicons name="trash-outline" size={16} color={colors.error} />
              <Text style={styles.clearButtonText}>清除 API Key</Text>
            </TouchableOpacity>
          )}
        </Card>

        {/* 获取 API Key 指南 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>如何获取 API Key？</Text>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>
              访问 <Text style={styles.link}>platform.openai.com</Text>
            </Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>注册或登录账号</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>进入 API Keys 页面创建新的密钥</Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>4</Text>
            </View>
            <Text style={styles.stepText}>复制密钥并粘贴到上方输入框</Text>
          </View>
        </Card>

        {/* 安全提示 */}
        <Card style={[styles.section, styles.warningCard]}>
          <View style={styles.warningHeader}>
            <Ionicons name="warning" size={20} color={colors.warning} />
            <Text style={styles.warningTitle}>安全提示</Text>
          </View>
          <Text style={styles.warningText}>
            • 请勿与他人分享您的 API Key
          </Text>
          <Text style={styles.warningText}>
            • API Key 仅存储在本地设备
          </Text>
          <Text style={styles.warningText}>
            • 建议定期轮换您的密钥
          </Text>
          <Text style={styles.warningText}>
            • 使用 API 会产生费用，请查看 OpenAI 定价
          </Text>
        </Card>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  infoCard: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: colors.primary + '08',
    borderColor: colors.primary + '20',
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 8,
  },
  section: {
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 12,
  },
  eyeButton: {
    padding: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    paddingVertical: 8,
  },
  clearButtonText: {
    fontSize: 14,
    color: colors.error,
    marginLeft: 6,
    fontWeight: '500',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.white,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 24,
  },
  link: {
    color: colors.primary,
    fontWeight: '500',
  },
  warningCard: {
    backgroundColor: colors.warning + '08',
    borderColor: colors.warning + '30',
    borderWidth: 1,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.warning,
    marginLeft: 8,
  },
  warningText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 4,
  },
  bottomSpacer: {
    height: 40,
  },
});
