/**
 * 选择 AI 教练页面
 * 
 * 根据用户 MBTI 推荐合适的教练
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaContainer } from '../../components/';
import { CompanionCard } from '../../components/';
import { Button } from '../../components/';
import { useAuthStore } from '../../store/authStore';
import { useCompanionStore } from '../../store/companionStore';
import { Colors } from '../../constants/colors';
import { getAllCompanions } from '../../constants/companions';

export default function SelectCompanionScreen() {
  const router = useRouter();
  
  const user = useAuthStore(state => state.user);
  const selectCompanion = useCompanionStore(state => state.selectCompanion);
  
  // 选中的教练
  const [selectedId, setSelectedId] = useState(null);
  
  // 推荐的教练（根据 MBTI）
  const [recommendedCompanions, setRecommendedCompanions] = useState([]);
  
  // 根据用户 MBTI 推荐教练
  useEffect(() => {
    const userMbti = user?.mbtiType || 'INFP';
    // 获取所有教练
    const allCompanions = getAllCompanions();
    // 简单的匹配逻辑
    // 可以根据实际需求设计更复杂的匹配算法
    const sorted = [...allCompanions].sort((a, b) => {
      // 计算与用户 MBTI 的匹配度
      const scoreA = calculateMatchScore(userMbti, a.mbtiType);
      const scoreB = calculateMatchScore(userMbti, b.mbtiType);
      return scoreB - scoreA;
    });
    
    setRecommendedCompanions(sorted);
    
    // 默认选中第一个推荐的
    if (sorted.length > 0) {
      setSelectedId(sorted[0].id);
    }
  }, [user?.mbtiType]);
  
  // 计算 MBTI 匹配度
  const calculateMatchScore = (userMbti, companionMbti) => {
    let score = 0;
    for (let i = 0; i < 4; i++) {
      if (userMbti[i] === companionMbti[i]) {
        score += 1;
      }
    }
    return score;
  };
  
  // 选择教练
  const handleSelect = (companion) => {
    setSelectedId(companion.id);
  };
  
  // 确认选择
  const handleConfirm = () => {
    const selected = recommendedCompanions.find(c => c.id === selectedId);
    if (selected) {
      selectCompanion(selected.id);
      router.push('/(onboarding)/first-goal');
    }
  };
  
  return (
    <SafeAreaContainer style={styles.container}>
      {/* 标题 */}
      <View style={styles.header}>
        <Text style={styles.title}>选择你的 AI 教练</Text>
        <Text style={styles.subtitle}>
          根据你的 MBTI 类型（{user?.mbtiType}），我们为你推荐了以下教练
        </Text>
      </View>
      
      {/* 教练列表 */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {recommendedCompanions.map((companion, index) => (
          <View key={companion.id}>
            {index === 0 && (
              <View style={styles.recommendBadge}>
                <Text style={styles.recommendText}>🌟 最佳匹配</Text>
              </View>
            )}
            <CompanionCard
              companion={companion}
              isSelected={selectedId === companion.id}
              onPress={handleSelect}
              variant="full"
            />
          </View>
        ))}
      </ScrollView>
      
      {/* 确认按钮 */}
      <View style={styles.footer}>
        <Button
          title="选择这位教练"
          onPress={handleConfirm}
          size="large"
          fullWidth
          gradient
          disabled={!selectedId}
        />
      </View>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  recommendBadge: {
    backgroundColor: Colors.primaryLight,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  recommendText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});