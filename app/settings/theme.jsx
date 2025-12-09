// app/settings/theme.jsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Card } from '../../components/';
import { Header } from '../../components/';
import { Colors as defaultColors } from '../../constants/colors';
import { useSettings } from '../../hooks';

const THEME_OPTIONS = [
  {
    id: 'system',
    label: '跟随系统',
    description: '自动适应系统深色/浅色模式',
    icon: 'phone-portrait-outline',
  },
  {
    id: 'light',
    label: '浅色模式',
    description: '始终使用浅色主题',
    icon: 'sunny-outline',
  },
  {
    id: 'dark',
    label: '深色模式',
    description: '始终使用深色主题',
    icon: 'moon-outline',
  },
];

const PRIMARY_COLORS = [
  { id: 'purple', label: '梦幻紫', color: '#8B5CF6', gradient: ['#8B5CF6', '#A78BFA'] },
  { id: 'blue', label: '天空蓝', color: '#3B82F6', gradient: ['#3B82F6', '#60A5FA'] },
  { id: 'green', label: '自然绿', color: '#10B981', gradient: ['#10B981', '#34D399'] },
  { id: 'pink', label: '浪漫粉', color: '#EC4899', gradient: ['#EC4899', '#F472B6'] },
  { id: 'orange', label: '活力橙', color: '#F97316', gradient: ['#F97316', '#FB923C'] },
  { id: 'cyan', label: '清新青', color: '#06B6D4', gradient: ['#06B6D4', '#22D3EE'] },
];

export default function ThemeSettingsScreen() {
  const systemColorScheme = useColorScheme();
  const { themeMode: currentThemeMode, setThemeMode: updateThemeMode } = useSettings();

  const [themeMode, setThemeMode] = useState(currentThemeMode ?? 'system');
  const [primaryColor, setPrimaryColor] = useState('purple');

  // 获取当前实际主题
  const getCurrentTheme = () => {
    if (themeMode === 'system') {
      return systemColorScheme || 'light';
    }
    return themeMode;
  };

  const colors = defaultColors; // 实际项目中这里应该根据主题切换

  // 选择主题模式
  const handleSelectTheme = async (mode) => {
    setThemeMode(mode);
    await updateThemeMode(mode);
  };

  // 选择主色调
  const handleSelectColor = (colorId) => {
    setPrimaryColor(colorId);
    // TODO: Add primaryColor to settings store
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title="主题设置" showBack />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 主题模式 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>外观模式</Text>
          <Text style={styles.sectionDescription}>
            选择应用的外观模式，当前为{getCurrentTheme() === 'dark' ? '深色' : '浅色'}模式
          </Text>

          <View style={styles.themeOptions}>
            {THEME_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.themeOption,
                  themeMode === option.id && styles.themeOptionActive,
                ]}
                onPress={() => handleSelectTheme(option.id)}
              >
                <View
                  style={[
                    styles.themeIcon,
                    themeMode === option.id && styles.themeIconActive,
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={24}
                    color={themeMode === option.id ? colors.white : colors.textSecondary}
                  />
                </View>
                <View style={styles.themeText}>
                  <Text
                    style={[
                      styles.themeLabel,
                      themeMode === option.id && styles.themeLabelActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text style={styles.themeDescription}>{option.description}</Text>
                </View>
                <View
                  style={[
                    styles.radioCircle,
                    themeMode === option.id && styles.radioCircleActive,
                  ]}
                >
                  {themeMode === option.id && <View style={styles.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* 主题预览 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>主题预览</Text>

          <View style={styles.previewContainer}>
            <View
              style={[
                styles.previewCard,
                getCurrentTheme() === 'dark' && styles.previewCardDark,
              ]}
            >
              <View style={styles.previewHeader}>
                <View
                  style={[
                    styles.previewAvatar,
                    { backgroundColor: PRIMARY_COLORS.find((c) => c.id === primaryColor)?.color },
                  ]}
                />
                <View style={styles.previewLines}>
                  <View
                    style={[
                      styles.previewLine,
                      { width: 80 },
                      getCurrentTheme() === 'dark' && styles.previewLineDark,
                    ]}
                  />
                  <View
                    style={[
                      styles.previewLine,
                      { width: 60, height: 8 },
                      getCurrentTheme() === 'dark' && styles.previewLineDark,
                    ]}
                  />
                </View>
              </View>
              <View style={styles.previewContent}>
                <View
                  style={[
                    styles.previewLine,
                    { width: '100%' },
                    getCurrentTheme() === 'dark' && styles.previewLineDark,
                  ]}
                />
                <View
                  style={[
                    styles.previewLine,
                    { width: '80%' },
                    getCurrentTheme() === 'dark' && styles.previewLineDark,
                  ]}
                />
                <View
                  style={[
                    styles.previewLine,
                    { width: '60%' },
                    getCurrentTheme() === 'dark' && styles.previewLineDark,
                  ]}
                />
              </View>
              <LinearGradient
                colors={PRIMARY_COLORS.find((c) => c.id === primaryColor)?.gradient || colors.gradients.primary}
                style={styles.previewButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <View style={styles.previewButtonText} />
              </LinearGradient>
            </View>
          </View>
        </Card>

        {/* 主色调 */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>主色调</Text>
          <Text style={styles.sectionDescription}>
            选择应用的主色调，将应用于按钮、链接、强调元素等
          </Text>

          <View style={styles.colorGrid}>
            {PRIMARY_COLORS.map((colorOption) => (
              <TouchableOpacity
                key={colorOption.id}
                style={styles.colorItem}
                onPress={() => handleSelectColor(colorOption.id)}
              >
                <LinearGradient
                  colors={colorOption.gradient}
                  style={[
                    styles.colorCircle,
                    primaryColor === colorOption.id && styles.colorCircleActive,
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  {primaryColor === colorOption.id && (
                    <Ionicons name="checkmark" size={24} color={colors.white} />
                  )}
                </LinearGradient>
                <Text
                  style={[
                    styles.colorLabel,
                    primaryColor === colorOption.id && styles.colorLabelActive,
                  ]}
                >
                  {colorOption.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* 字体大小（未来功能） */}
        <Card style={[styles.section, styles.disabledSection]}>
          <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>即将推出</Text>
          </View>
          <Text style={styles.sectionTitle}>字体大小</Text>
          <Text style={styles.sectionDescription}>
            调整应用内文字的大小，让阅读更舒适
          </Text>

          <View style={styles.fontSizeSlider}>
            <Text style={styles.fontSizeSmall}>小</Text>
            <View style={styles.sliderTrack}>
              <View style={styles.sliderThumb} />
            </View>
            <Text style={styles.fontSizeLarge}>大</Text>
          </View>
        </Card>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: defaultColors.background,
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
    color: defaultColors.text.primary,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 13,
    color: defaultColors.text.secondary,
    marginBottom: 20,
    lineHeight: 18,
  },
  themeOptions: {
    gap: 12,
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: defaultColors.gray[50],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: defaultColors.gray[200],
  },
  themeOptionActive: {
    backgroundColor: defaultColors.primary + '10',
    borderColor: defaultColors.primary,
  },
  themeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: defaultColors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  themeIconActive: {
    backgroundColor: defaultColors.primary,
  },
  themeText: {
    flex: 1,
  },
  themeLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: defaultColors.text.primary,
    marginBottom: 4,
  },
  themeLabelActive: {
    color: defaultColors.primary,
  },
  themeDescription: {
    fontSize: 12,
    color: defaultColors.text.secondary,
  },
  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: defaultColors.gray[300],
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    borderColor: defaultColors.primary,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: defaultColors.primary,
  },
  previewContainer: {
    alignItems: 'center',
  },
  previewCard: {
    width: '100%',
    padding: 16,
    backgroundColor: defaultColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: defaultColors.gray[200],
  },
  previewCardDark: {
    backgroundColor: '#1F2937',
    borderColor: '#374151',
  },
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  previewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  previewLines: {
    flex: 1,
  },
  previewLine: {
    height: 10,
    backgroundColor: defaultColors.gray[200],
    borderRadius: 5,
    marginBottom: 6,
  },
  previewLineDark: {
    backgroundColor: '#374151',
  },
  previewContent: {
    marginBottom: 16,
  },
  previewButton: {
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewButtonText: {
    width: 60,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 6,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  colorItem: {
    width: '33.33%',
    paddingHorizontal: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  colorCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  colorCircleActive: {
    borderWidth: 3,
    borderColor: defaultColors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  colorLabel: {
    fontSize: 13,
    color: defaultColors.text.secondary,
  },
  colorLabelActive: {
    color: defaultColors.text.primary,
    fontWeight: '600',
  },
  disabledSection: {
    opacity: 0.6,
  },
  comingSoonBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: defaultColors.gray[200],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  comingSoonText: {
    fontSize: 11,
    fontWeight: '600',
    color: defaultColors.text.secondary,
  },
  fontSizeSlider: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fontSizeSmall: {
    fontSize: 12,
    color: defaultColors.text.secondary,
    marginRight: 16,
  },
  fontSizeLarge: {
    fontSize: 18,
    color: defaultColors.text.secondary,
    marginLeft: 16,
  },
  sliderTrack: {
    flex: 1,
    height: 4,
    backgroundColor: defaultColors.gray[200],
    borderRadius: 2,
    position: 'relative',
  },
  sliderThumb: {
    position: 'absolute',
    left: '50%',
    top: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: defaultColors.gray[400],
    marginLeft: -10,
  },
  bottomSpacer: {
    height: 40,
  },
});