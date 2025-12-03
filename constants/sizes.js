import { Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

export const Sizes = {
  // 屏幕尺寸
  screenWidth: width,
  screenHeight: height,
  
  // 状态栏高度
  statusBarHeight: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 24,
  
  // 底部安全区域
  bottomSafeArea: Platform.OS === 'ios' ? 34 : 0,
  
  // TabBar 高度
  tabBarHeight: 60,
  
  // Header 高度
  headerHeight: 56,
  
  // 间距
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    '4xl': 40,
    '5xl': 48,
  },
  
  // 圆角
  radius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    full: 9999,
  },
  
  // 字体大小
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 30,
    '5xl': 36,
  },
  
  // 图标大小
  iconSize: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    '2xl': 40,
    '3xl': 48,
  },
  
  // 头像大小
  avatarSize: {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
    '2xl': 80,
    '3xl': 120,
  },
  
  // 按钮高度
  buttonHeight: {
    sm: 36,
    md: 44,
    lg: 52,
  },
  
  // 输入框高度
  inputHeight: {
    sm: 40,
    md: 48,
    lg: 56,
  },
};

// 响应式判断
export const isSmallDevice = width < 375;
export const isMediumDevice = width >= 375 && width < 414;
export const isLargeDevice = width >= 414;

// 计算响应式尺寸
export const scale = (size) => (width / 375) * size;
export const verticalScale = (size) => (height / 812) * size;
export const moderateScale = (size, factor = 0.5) =>
  size + (scale(size) - size) * factor;