// app/settings/companion.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Button, Card, Modal } from '../../components/';
import { Header } from '../../components/';
import { CompanionCard } from '../../components/';
import { Colors as colors } from '../../constants/colors';
import { getAllCompanions } from '../../constants/companions';
import { useCompanion } from '../../hooks';

export default function CompanionSettingsScreen() {
  const { currentCompanion, select } = useCompanion();
  const [loading, setLoading] = useState(false);

  const [selectedCompanion, setSelectedCompanion] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // 获取所有教练
  const COMPANIONS = getAllCompanions() || [];

  // 按类型分组教练
  const companionGroups = [
    {
      type: 'analyst',
      title: '分析家',
      description: 'NT 类型：理性、独立、追求知识',
      companions: COMPANIONS.filter((c) =>
        ['INTJ', 'INTP', 'ENTJ', 'ENTP'].includes(c.mbtiType)
      ),
    },
    {
      type: 'diplomat',
      title: '外交家',
      description: 'NF 类型：理想主义、富有同理心',
      companions: COMPANIONS.filter((c) =>
        ['INFJ', 'INFP', 'ENFJ', 'ENFP'].includes(c.mbtiType)
      ),
    },
    {
      type: 'sentinel',
      title: '守护者',
      description: 'SJ 类型：务实、可靠、注重秩序',
      companions: COMPANIONS.filter((c) =>
        ['ISTJ', 'ISFJ', 'ESTJ', 'ESFJ'].includes(c.mbtiType)
      ),
    },
    {
      type: 'explorer',
      title: '探险家',
      description: 'SP 类型：灵活、大胆、注重体验',
      companions: COMPANIONS.filter((c) =>
        ['ISTP', 'ISFP', 'ESTP', 'ESFP'].includes(c.mbtiType)
      ),
    },
  ];

  // 选择教练
  const handleSelectCompanion = (companion) => {
    if (companion.id === currentCompanion?.id) {
      return;
    }
    setSelectedCompanion(companion);
    setShowConfirmModal(true);
  };

  // 确认切换教练
  const handleConfirmSwitch = async () => {
    if (!selectedCompanion) return;

    setLoading(true);
    try {
      const result = await select(selectedCompanion.id);
      if (result.success) {
        setShowConfirmModal(false);
        Alert.alert('成功', `已切换到教练 ${selectedCompanion.name}`);
      } else {
        Alert.alert('错误', result.error || '切换失败，请稍后重试');
      }
    } catch (error) {
      Alert.alert('错误', error.message || '切换失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  // 查看教练详情
  const handleViewDetail = (companion) => {
    setSelectedCompanion(companion);
    setShowDetailModal(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="我的教练" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 当前教练 */}
        {currentCompanion && (
          <Card style={styles.currentSection}>
            <View style={styles.currentHeader}>
              <Text style={styles.currentTitle}>当前教练</Text>
              <View style={styles.activeBadge}>
                <View style={styles.activeDot} />
                <Text style={styles.activeText}>使用中</Text>
              </View>
            </View>

            <View style={styles.currentCompanion}>
              <Image
                source={currentCompanion.avatar}
                style={styles.currentAvatar}
              />
              <View style={styles.currentInfo}>
                <Text style={styles.currentName}>{currentCompanion.name}</Text>
                <Text style={styles.currentType}>
                  {currentCompanion.mbtiType} · {currentCompanion.title}
                </Text>
                <Text style={styles.currentStyle} numberOfLines={2}>
                  {currentCompanion.coachingStyle}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.detailButton}
              onPress={() => handleViewDetail(currentCompanion)}
            >
              <Text style={styles.detailButtonText}>查看详情</Text>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={colors.primary}
              />
            </TouchableOpacity>
          </Card>
        )}

        {/* 所有教练 */}
        <Text style={styles.sectionTitle}>选择其他教练</Text>
        <Text style={styles.sectionDescription}>
          每位教练都有独特的性格和辅导风格，选择最适合你的教练
        </Text>

        {companionGroups.map((group) => (
          <View key={group.type} style={styles.groupSection}>
            <View style={styles.groupHeader}>
              <Text style={styles.groupTitle}>{group.title}</Text>
              <Text style={styles.groupDescription}>{group.description}</Text>
            </View>

            <View style={styles.companionGrid}>
              {group.companions.map((companion) => (
                <TouchableOpacity
                  key={companion.id}
                  style={[
                    styles.companionItem,
                    companion.id === currentCompanion?.id &&
                      styles.companionItemActive,
                  ]}
                  onPress={() => handleSelectCompanion(companion)}
                  onLongPress={() => handleViewDetail(companion)}
                >
                  <Image
                    source={companion.avatar}
                    style={styles.companionAvatar}
                  />
                  <Text style={styles.companionName} numberOfLines={1}>
                    {companion.name}
                  </Text>
                  <Text style={styles.companionType}>{companion.mbtiType}</Text>
                  {companion.id === currentCompanion?.id && (
                    <View style={styles.checkBadge}>
                      <Ionicons name="checkmark" size={12} color={colors.white} />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* 确认切换弹窗 */}
      <Modal
        visible={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="切换教练"
      >
        {selectedCompanion && (
          <View style={styles.confirmContent}>
            <Image
              source={selectedCompanion.avatar}
              style={styles.confirmAvatar}
            />
            <Text style={styles.confirmName}>{selectedCompanion.name}</Text>
            <Text style={styles.confirmType}>
              {selectedCompanion.mbtiType} · {selectedCompanion.title}
            </Text>
            <Text style={styles.confirmDescription}>
              确定要切换到这位教练吗？切换后，新教练将为你提供个性化的辅导服务。
            </Text>

            <View style={styles.confirmButtons}>
              <Button
                title="取消"
                variant="outline"
                onPress={() => setShowConfirmModal(false)}
                style={styles.confirmButton}
              />
              <Button
                title="确认切换"
                onPress={handleConfirmSwitch}
                loading={loading}
                style={styles.confirmButton}
              />
            </View>
          </View>
        )}
      </Modal>

      {/* 教练详情弹窗 */}
      <Modal
        visible={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        title="教练详情"
      >
        {selectedCompanion && (
          <ScrollView style={styles.detailContent}>
            <View style={styles.detailHeader}>
              <Image
                source={selectedCompanion.avatar}
                style={styles.detailAvatar}
              />
              <Text style={styles.detailName}>{selectedCompanion.name}</Text>
              <Text style={styles.detailType}>
                {selectedCompanion.mbtiType} · {selectedCompanion.title}
              </Text>
            </View>

            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>性格特点</Text>
              <Text style={styles.detailText}>
                {selectedCompanion.personality}
              </Text>
            </View>

            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>辅导风格</Text>
              <Text style={styles.detailText}>
                {selectedCompanion.coachingStyle}
              </Text>
            </View>

            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>擅长领域</Text>
              <View style={styles.tagList}>
                {selectedCompanion.strengths?.map((strength, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{strength}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.detailSection}>
              <Text style={styles.detailLabel}>语录</Text>
              <View style={styles.quoteBox}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={20}
                  color={colors.primary}
                />
                <Text style={styles.quoteText}>
                  "{selectedCompanion.quote}"
                </Text>
              </View>
            </View>

            {selectedCompanion.id !== currentCompanion?.id && (
              <Button
                title="选择这位教练"
                onPress={() => {
                  setShowDetailModal(false);
                  setShowConfirmModal(true);
                }}
                style={styles.selectButton}
              />
            )}
          </ScrollView>
        )}
      </Modal>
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
  currentSection: {
    padding: 20,
    marginBottom: 24,
  },
  currentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  currentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.success,
    marginRight: 6,
  },
  activeText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.success,
  },
  currentCompanion: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currentAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 16,
  },
  currentInfo: {
    flex: 1,
  },
  currentName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  currentType: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
    marginBottom: 6,
  },
  currentStyle: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  detailButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  detailButtonText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
    marginRight: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 20,
    lineHeight: 20,
  },
  groupSection: {
    marginBottom: 24,
  },
  groupHeader: {
    marginBottom: 12,
  },
  groupTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  groupDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  companionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  companionItem: {
    width: '25%',
    paddingHorizontal: 6,
    marginBottom: 16,
    alignItems: 'center',
    position: 'relative',
  },
  companionItemActive: {
    opacity: 0.7,
  },
  companionAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  companionName: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 2,
  },
  companionType: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  checkBadge: {
    position: 'absolute',
    top: 0,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  bottomSpacer: {
    height: 40,
  },
  confirmContent: {
    alignItems: 'center',
    padding: 20,
  },
  confirmAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
  },
  confirmName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  confirmType: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
    marginBottom: 16,
  },
  confirmDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  confirmButtons: {
    flexDirection: 'row',
    width: '100%',
  },
  confirmButton: {
    flex: 1,
    marginHorizontal: 6,
  },
  detailContent: {
    maxHeight: 500,
  },
  detailHeader: {
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
    marginBottom: 20,
  },
  detailAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  detailName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  detailType: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: '500',
  },
  detailSection: {
    marginBottom: 20,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: colors.primary + '15',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },
  quoteBox: {
    flexDirection: 'row',
    backgroundColor: colors.gray[50],
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  quoteText: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 22,
    marginLeft: 12,
  },
  selectButton: {
    marginTop: 20,
  },
});