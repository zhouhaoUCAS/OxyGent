// app.config.js
import { AssetPaths } from './constants/images';

export default {
  expo: {
    name: 'SoulGoal',
    slug: 'soulgoal',
    version: '1.0.0',
    orientation: 'portrait',
    icon: AssetPaths.icon,
    scheme: 'soulgoal',
    userInterfaceStyle: 'automatic',
    splash: {
      image: AssetPaths.splash,
      resizeMode: 'contain',
      backgroundColor: '#6366F1',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.soulgoal.app',
      infoPlist: {
        NSCameraUsageDescription: '用于更换头像',
        NSPhotoLibraryUsageDescription: '用于选择头像图片',
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: AssetPaths.adaptiveIcon,
        backgroundColor: '#6366F1',
      },
      package: 'com.soulgoal.app',
      permissions: ['CAMERA', 'READ_EXTERNAL_STORAGE'],
    },
    web: {
      bundler: 'metro',
      output: 'static',
      favicon: AssetPaths.favicon,
    },
    plugins: [
      'expo-router',
      'expo-font',
      'expo-secure-store',
      [
        'expo-notifications',
        {
          icon: AssetPaths.notificationIcon,
          color: '#6366F1',
        },
      ],
    ],
    experiments: {
      typedRoutes: true,
    },
    extra: {
      router: {
        origin: false,
      },
      eas: {
        projectId: 'your-project-id',
      },
    },
  },
};