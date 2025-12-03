/**
 * 带缓存的图片组件
 * 用于远程图片，提供加载状态和错误处理
 */

import React, { useState } from 'react';
import { View, Image, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';

/**
 * CachedImage 组件
 * 
 * @param {Object} props
 * @param {string} props.uri - 远程图片 URL
 * @param {any} props.fallbackSource - 本地回退图片
 * @param {Object} props.style - 样式
 * @param {string} props.resizeMode - 缩放模式
 * @param {string} props.className - Tailwind 类名
 */
const CachedImage = ({
  uri,
  fallbackSource,
  style,
  resizeMode = 'cover',
  className = '',
  showLoading = true,
  loadingColor = '#6C63FF',
}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /**
   * 渲染加载状态
   */
  const renderLoading = () => {
    if (!showLoading || !loading) return null;
    
    return (
      <View className="absolute inset-0 items-center justify-center bg-gray-100">
        <ActivityIndicator size="small" color={loadingColor} />
      </View>
    );
  };

  /**
   * 渲染错误状态
   */
  const renderError = () => {
    if (!error) return null;

    // 如果有回退图片，使用回退图片
    if (fallbackSource) {
      return (
        <Image
          source={fallbackSource}
          style={style}
          resizeMode={resizeMode}
        />
      );
    }

    // 否则显示错误占位符
    return (
      <View 
        className="items-center justify-center bg-gray-100"
        style={style}
      >
        <Feather name="image" size={24} color="#9CA3AF" />
      </View>
    );
  };

  if (error) {
    return renderError();
  }

  return (
    <View className={className} style={style}>
      {renderLoading()}
      <Image
        source={{ uri }}
        style={style}
        resizeMode={resizeMode}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </View>
  );
};

export default CachedImage;
