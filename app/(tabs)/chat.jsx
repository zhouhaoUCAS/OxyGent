/**
 * 聊天页面 - AI 教练对话
 * 
 * 功能：
 * - 与 AI 教练实时对话
 * - 显示历史消息
 * - 快捷回复建议
 */

import React, { useEffect, useRef, useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// 组件
import { ChatBubble } from '../../components/chat/ChatBubble';
import { TypingIndicator } from '../../components/chat/TypingIndicator';
import { Loading } from '../../components/';
import { ChatInput } from '../../components/';

// Hooks 和状态
import { useChat } from '../../hooks/useChat';
import { useCompanionStore } from '../../store/companionStore';

// 工具
import { Colors } from '../../constants/colors';

export default function ChatScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef(null);
  
  // 当前教练
  const currentCompanion = useCompanionStore(state => state.currentCompanion);

  // 聊天数据
  const {
    messages,
    isLoading,
    isTyping,
    send,
    startNewConversation,
  } = useChat();

  // 快捷回复
  const [quickReplies] = useState([
    '今天感觉还不错',
    '有点累，需要休息',
    '目标完成了！',
    '遇到了一些困难',
  ]);

  // 初始加载 - 如果没有对话则创建一个
  useEffect(() => {
    // useChat 已经在内部处理了对话加载
    // 这里不需要额外调用
  }, []);

  // 新消息时滚动到底部
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  // 发送消息
  const handleSend = useCallback((text) => {
    send(text);
  }, [send]);
  
  // 发送快捷回复
  const handleQuickReply = useCallback((text) => {
    send(text);
  }, [send]);
  
  // 渲染消息项
  const renderMessage = useCallback(({ item, index }) => {
    const isUser = item.role === 'user';
    return (
      <ChatBubble
        message={item}
        isUser={isUser}
      />
    );
  }, []);
  
  // 渲染头部（教练信息）
  const renderHeader = () => (
    <View style={styles.chatHeader}>
      {currentCompanion && (
        <View style={styles.companionBanner}>
          <Image
            source={currentCompanion.avatar}
            style={styles.companionAvatarSmall}
          />
          <View style={styles.companionInfo}>
            <Text style={styles.companionName}>{currentCompanion.name}</Text>
            <Text style={styles.companionTitle}>{currentCompanion.title}</Text>
          </View>
        </View>
      )}
      
      {/* 欢迎消息 */}
      {messages.length === 0 && (
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            开始和 {currentCompanion?.name || 'AI 教练'} 聊天吧
          </Text>
          <Text style={styles.welcomeSubtitle}>
            分享你的目标进展、困惑或任何想法
          </Text>
        </View>
      )}
    </View>
  );
  
  // 渲染底部（输入中指示器）
  const renderFooter = () => (
    <>
      {isTyping && <TypingIndicator />}
    </>
  );
  
  if (isLoading && messages.length === 0) {
    return <Loading type="fullscreen" message="加载中..." />;
  }
  
  const ContainerComponent = Platform.OS === 'web' ? View : KeyboardAvoidingView;
  const containerProps = Platform.OS === 'web'
    ? {}
    : {
        behavior: Platform.OS === 'ios' ? 'padding' : undefined,
        keyboardVerticalOffset: 0,
      };

  return (
    <ContainerComponent
      style={[styles.container, { paddingTop: insets.top }]}
      {...containerProps}
    >
      {/* 顶部导航栏 */}
      <View style={styles.navbar}>
        <View style={styles.navLeft}>
          {currentCompanion && (
            <>
              <Image
                source={currentCompanion.avatar}
                style={styles.navAvatar}
              />
              <View>
                <Text style={styles.navTitle}>{currentCompanion.name}</Text>
                <Text style={styles.navSubtitle}>在线</Text>
              </View>
            </>
          )}
        </View>
        
        <TouchableOpacity
          onPress={() => router.push('/settings/companion')}
          style={styles.navButton}
        >
          <Ionicons name="swap-horizontal" size={22} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>
      
      {/* 消息列表 */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => {
          flatListRef.current?.scrollToEnd({ animated: false });
        }}
      />
      
      {/* 快捷回复 */}
      {messages.length > 0 && messages.length < 3 && (
        <View style={styles.quickRepliesContainer}>
          <FlatList
            data={quickReplies}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRepliesList}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleQuickReply(item)}
                style={styles.quickReplyButton}
              >
                <Text style={styles.quickReplyText}>{item}</Text>
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
      )}
      
      {/* 输入框 */}
      {console.log('[Chat] 渲染 ChatInput 组件, isTyping:', isTyping)}
      <View style={{ marginBottom: 80 }}>
        <ChatInput
          onSend={handleSend}
          disabled={isTyping}
          placeholder={`对 ${currentCompanion?.name || 'AI 教练'} 说点什么...`}
        />
      </View>
    </ContainerComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  navbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  navLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  navTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  navSubtitle: {
    fontSize: 12,
    color: Colors.success,
  },
  navButton: {
    padding: 8,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  chatHeader: {
    marginBottom: 16,
  },
  companionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
  },
  companionAvatarSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  companionInfo: {
    flex: 1,
  },
  companionName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 2,
  },
  companionTitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  welcomeSection: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  quickRepliesContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  quickRepliesList: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  quickReplyButton: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    marginHorizontal: 4,
  },
  quickReplyText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
});