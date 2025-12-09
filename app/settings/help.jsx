// app/settings/help.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Button, Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as colors } from '../../constants/colors';

const FAQ_ITEMS = [
  {
    id: 1,
    question: '如何创建目标？',
    answer: '在首页点击"+"按钮，填写目标信息，选择目标类型和提醒时间，即可创建新目标。',
  },
  {
    id: 2,
    question: '如何更换 AI 教练？',
    answer: '进入"设置 > 我的教练"，选择你喜欢的教练类型，点击确认即可切换。',
  },
  {
    id: 3,
    question: '如何配置 OpenAI API Key？',
    answer: '进入"设置 > API 配置"，输入你的 OpenAI API Key 并保存，即可使用自己的 API 进行对话。',
  },
  {
    id: 4,
    question: '目标的连续天数如何计算？',
    answer: '连续天数从你第一次打卡开始计算，如果中断一天，连续天数会重置为 0。',
  },
  {
    id: 5,
    question: '如何导出我的数据？',
    answer: '进入"设置 > 隐私设置 > 导出数据"，系统会生成你的所有数据的备份文件。',
  },
];

const CONTACT_ITEMS = [
  {
    id: 'email',
    label: '邮箱反馈',
    icon: 'mail',
    value: 'support@soulgoal.com',
    action: () => Linking.openURL('mailto:support@soulgoal.com'),
  },
  {
    id: 'github',
    label: 'GitHub Issues',
    icon: 'logo-github',
    value: 'github.com/soulgoal/issues',
    action: () => Linking.openURL('https://github.com/soulgoal/issues'),
  },
  {
    id: 'twitter',
    label: 'Twitter',
    icon: 'logo-twitter',
    value: '@soulgoal_app',
    action: () => Linking.openURL('https://twitter.com/soulgoal_app'),
  },
];

export default function HelpAndFeedbackScreen() {
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const handleSubmitFeedback = async () => {
    if (!feedbackText.trim()) {
      Alert.alert('提示', '请输入反馈内容');
      return;
    }

    setSubmitting(true);

    // 模拟提交
    setTimeout(() => {
      setSubmitting(false);
      Alert.alert('感谢反馈', '您的反馈已提交，我们会尽快处理！');
      setFeedbackText('');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="帮助与反馈" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 常见问题 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>常见问题</Text>

          {FAQ_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.faqItem}
              onPress={() => toggleFaq(item.id)}
              activeOpacity={0.7}
            >
              <View style={styles.faqHeader}>
                <View style={styles.faqIcon}>
                  <Ionicons
                    name="help-circle"
                    size={20}
                    color={colors.primary}
                  />
                </View>
                <Text style={styles.faqQuestion}>{item.question}</Text>
                <Ionicons
                  name={expandedFaq === item.id ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={colors.textSecondary}
                />
              </View>
              {expandedFaq === item.id && (
                <Text style={styles.faqAnswer}>{item.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </Card>

        {/* 联系我们 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>联系我们</Text>

          {CONTACT_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.contactItem}
              onPress={item.action}
            >
              <View style={styles.contactLeft}>
                <View style={styles.contactIcon}>
                  <Ionicons name={item.icon} size={20} color={colors.primary} />
                </View>
                <View style={styles.contactText}>
                  <Text style={styles.contactLabel}>{item.label}</Text>
                  <Text style={styles.contactValue}>{item.value}</Text>
                </View>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.textTertiary}
              />
            </TouchableOpacity>
          ))}
        </Card>

        {/* 意见反馈 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>意见反馈</Text>
          <Text style={styles.sectionDescription}>
            告诉我们您的想法，帮助我们改进 SoulGoal
          </Text>

          <TextInput
            style={styles.feedbackInput}
            value={feedbackText}
            onChangeText={setFeedbackText}
            placeholder="请描述您遇到的问题或建议..."
            placeholderTextColor={colors.textTertiary}
            multiline
            textAlignVertical="top"
            maxLength={500}
          />
          <Text style={styles.charCount}>{feedbackText.length}/500</Text>

          <Button
            title="提交反馈"
            onPress={handleSubmitFeedback}
            loading={submitting}
            style={styles.submitButton}
          />
        </Card>

        {/* 应用信息 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>应用信息</Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>版本号</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>构建号</Text>
            <Text style={styles.infoValue}>2024.01</Text>
          </View>

          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => Linking.openURL('https://soulgoal.com/terms')}
          >
            <Text style={styles.linkText}>服务条款</Text>
            <Ionicons name="open-outline" size={16} color={colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => Linking.openURL('https://soulgoal.com/privacy')}
          >
            <Text style={styles.linkText}>隐私政策</Text>
            <Ionicons name="open-outline" size={16} color={colors.primary} />
          </TouchableOpacity>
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
    lineHeight: 18,
  },
  faqItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  faqIcon: {
    marginRight: 12,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
  faqAnswer: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginTop: 12,
    marginLeft: 32,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactText: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  feedbackInput: {
    fontSize: 14,
    color: colors.text,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 12,
    backgroundColor: colors.gray[50],
    minHeight: 120,
    marginBottom: 8,
  },
  charCount: {
    fontSize: 12,
    color: colors.textTertiary,
    textAlign: 'right',
    marginBottom: 16,
  },
  submitButton: {
    marginTop: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  infoLabel: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 15,
    color: colors.text,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  linkText: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '500',
  },
  bottomSpacer: {
    height: 40,
  },
});
