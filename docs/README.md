# SoulGoal - AI 目标教练应用

<div align="center">

**基于 MBTI 性格匹配的 AI 目标追踪应用**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/soulgoal)
[![React Native](https://img.shields.io/badge/React%20Native-0.74.5-61DAFB?logo=react)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-51.0.0-000020?logo=expo)](https://expo.dev/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

一款帮助用户设定目标、养成习惯、追踪进度的智能应用，通过 MBTI 性格测试匹配专属 AI 教练，提供个性化的指导和激励。

[快速开始](#-快速开始) • [核心功能](#-核心功能详解) • [开发指南](#-开发指南) • [API 文档](#-api-文档)

</div>

---

## 📖 目录

- [项目简介](#项目简介)
- [主要特性](#-主要特性)
- [技术栈](#-技术栈)
- [快速开始](#-快速开始)
- [核心功能详解](#-核心功能详解)
- [系统架构](#-系统架构)
- [项目结构](#-项目结构)
- [环境配置](#️-环境配置)
- [API 文档](#-api-文档)
- [开发指南](#-开发指南)
- [部署指南](#-部署指南)
- [常见问题](#-常见问题)
- [贡献指南](#-贡献指南)
- [许可证](#-许可证)

---

## 项目简介

**SoulGoal** 是一款创新的目标管理应用，结合了心理学（MBTI 人格理论）和 AI 技术，为用户提供个性化的目标追踪和激励服务。

### 核心价值

- 🎯 **个性化指导**：根据 MBTI 性格类型，匹配最适合你的 AI 教练
- 🔥 **习惯养成**：通过连续打卡机制，帮助用户建立长期习惯
- 📊 **数据可视化**：全方位的数据统计和趋势分析
- 🎮 **游戏化激励**：等级系统和积分奖励，让目标实现更有趣
- 🤖 **AI 对话**：随时与你的专属教练交流，获得建议和鼓励

### 适用场景

- ✅ 个人成长和自我提升
- ✅ 健康管理和健身计划
- ✅ 学习目标和技能培养
- ✅ 职业发展和项目管理
- ✅ 生活习惯的建立和追踪

---

## ✨ 主要特性

### 🎯 目标管理
- 创建、编辑和追踪个人目标
- 8 大分类覆盖生活各个方面
- 灵活的目标频率设置（每天/每周/自定义）
- 智能提醒系统

### 🤖 AI 教练系统
- 16 种 MBTI 人格教练
- 个性化对话和建议
- 实时激励和反馈
- 基于 OpenAI GPT-4 的智能对话

### 📊 数据统计
- 每日/每周/每月统计报表
- 目标完成率分析
- 趋势图表可视化
- 成就徽章系统

### 🔔 智能提醒
- 自定义提醒时间
- 多种预设时段选择
- 本地推送通知
- 勿扰模式支持

### 🔥 连续打卡
- 连续天数追踪
- 最长连续记录
- 打卡奖励机制
- 激励性徽章

### 🏆 等级系统
- 10 级成长体系（新手→传奇）
- 积分规则透明
- 成就里程碑
- 进度可视化

---

## 🛠 技术栈

### 前端框架
- **[React Native 0.74.5](https://reactnative.dev/)** - 跨平台移动应用开发
- **[React 18.2.0](https://react.dev/)** - UI 构建库
- **[Expo 51.0.0](https://expo.dev/)** - React Native 开发和部署平台
- **[Expo Router 3.5.0](https://docs.expo.dev/router/introduction/)** - 文件式路由系统

### UI 与样式
- **[NativeWind 2.0.11](https://www.nativewind.dev/)** - Tailwind CSS for React Native
- **[Tailwind CSS 3.3.2](https://tailwindcss.com/)** - 实用优先的 CSS 框架
- **[Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)** - 渐变色支持
- **[Expo Blur](https://docs.expo.dev/versions/latest/sdk/blur-view/)** - 模糊效果
- **[Lottie React Native 6.7.0](https://github.com/lottie-react-native/lottie-react-native)** - 动画库

### 状态管理
- **[Zustand 4.5.0](https://zustand-demo.pmnd.rs/)** - 轻量级状态管理库

### 后端服务
- **[Supabase 2.45.0](https://supabase.com/)** - 后端即服务（BaaS）
  - PostgreSQL 数据库
  - 实时订阅
  - 身份认证
  - 存储服务
  - Edge Functions（OpenAI API 代理）

### 设备功能
- **[Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)** - 推送通知
- **[Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/)** - 触觉反馈
- **[Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)** - 图片选择
- **[Expo Secure Store](https://docs.expo.dev/versions/latest/sdk/securestore/)** - 安全存储

### 开发工具
- **[ESLint](https://eslint.org/)** - 代码质量检查
- **[Prettier](https://prettier.io/)** - 代码格式化
- **[Babel](https://babeljs.io/)** - JavaScript 编译器

### AI 集成
- **OpenAI GPT-4o-mini** - 对话生成
- **Supabase Edge Functions** - API 代理层

---

## 🚀 快速开始

### 前置要求

在开始之前，请确保你的开发环境满足以下要求：

- **Node.js** >= 18.0.0（推荐使用 [nvm](https://github.com/nvm-sh/nvm) 管理版本）
- **npm** >= 9.0.0 或 **yarn** >= 1.22.0
- **[Expo CLI](https://docs.expo.dev/get-started/installation/)** - 安装命令：`npm install -g expo-cli`
- **iOS 开发**（macOS）：[Xcode](https://developer.apple.com/xcode/) + iOS 模拟器
- **Android 开发**：[Android Studio](https://developer.android.com/studio) + Android 模拟器
- **[Supabase 账号](https://supabase.com/)** - 用于后端服务

### 安装步骤

#### 1. 克隆项目

```bash
git clone https://github.com/yourusername/soulgoal.git
cd soulgoal
```

#### 2. 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install
```

#### 3. 配置环境变量

复制环境变量模板文件：

```bash
cp .env.example .env
```

编辑 `.env` 文件，填入你的配置：

```env
# Supabase 配置
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# 应用配置
EXPO_PUBLIC_APP_NAME=SoulGoal
EXPO_PUBLIC_APP_VERSION=1.0.0
```

> 💡 **获取 Supabase 配置**：
> 1. 访问 [Supabase Dashboard](https://app.supabase.com/)
> 2. 创建新项目或选择现有项目
> 3. 进入 `Settings` > `API`
> 4. 复制 `Project URL` 和 `anon public` key

#### 4. 设置 Supabase 数据库

参考 [数据库设置](#数据库设置) 章节创建必要的数据表。

#### 5. 启动开发服务器

```bash
# 启动 Expo 开发服务器
npm start

# 或
expo start
```

#### 6. 在设备上运行

开发服务器启动后，你会看到一个二维码和以下选项：

- 按 **`i`** - 在 iOS 模拟器中打开
- 按 **`a`** - 在 Android 模拟器中打开
- 按 **`w`** - 在浏览器中打开（Web 版本）
- 扫描二维码 - 在真机上测试（需要安装 [Expo Go](https://expo.dev/client) 应用）

### 数据库设置

在 Supabase Dashboard 的 SQL Editor 中执行以下 SQL 创建数据表：

```sql
-- 用户资料表
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  avatar_url TEXT,
  mbti_type TEXT,
  companion_id TEXT,
  total_points INTEGER DEFAULT 0,
  current_level INTEGER DEFAULT 1,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 目标表
CREATE TABLE goals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  category_id TEXT NOT NULL,
  frequency TEXT DEFAULT 'daily',
  target_count INTEGER DEFAULT 1,
  reminder_time TEXT,
  color TEXT,
  icon TEXT,
  current_streak INTEGER DEFAULT 0,
  longest_streak INTEGER DEFAULT 0,
  total_completions INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 打卡记录表
CREATE TABLE check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  goal_id UUID REFERENCES goals(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  count INTEGER DEFAULT 1,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 对话表
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  companion_id TEXT NOT NULL,
  title TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 消息表
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引以提升查询性能
CREATE INDEX idx_goals_user_id ON goals(user_id);
CREATE INDEX idx_check_ins_goal_id ON check_ins(goal_id);
CREATE INDEX idx_check_ins_date ON check_ins(date);
CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
```

### 验证安装

如果一切顺利，你应该能看到：

1. ✅ 应用在模拟器或真机上成功启动
2. ✅ 欢迎页面正常显示
3. ✅ 能够注册新账号
4. ✅ MBTI 测试页面加载正常

---

## 💡 核心功能详解

### 🧠 MBTI 教练系统

SoulGoal 集成了基于 MBTI 16 种人格类型的 AI 教练系统，每位教练都有独特的个性、指导风格和专长领域。

#### 16 种 MBTI 教练

| MBTI 类型 | 教练名称 | 标签 | 指导风格 | 适合目标 |
|----------|---------|------|---------|---------|
| **ENTJ** | 指挥官 | 目标导向的战略家 | 目标驱动、结构化指导 | 职业发展、创业目标、大型项目 |
| **ENFP** | 探索者 | 热情洋溢的激励者 | 鼓励探索、激发灵感 | 创意项目、个人成长、生活方式改变 |
| **INTJ** | 建筑师 | 深思熟虑的规划者 | 系统分析、长期规划 | 学术研究、技能提升、系统性目标 |
| **INFP** | 调停者 | 温暖贴心的倾听者 | 情感支持、价值观探索 | 个人成长、情感目标、自我探索 |
| **ISTJ** | 物流师 | 可靠的执行者 | 习惯养成、细节管理 | 健康习惯、日常规律、技能练习 |
| **ISFJ** | 守卫者 | 贴心的守护者 | 温和鼓励、持续陪伴 | 健康管理、家庭目标、渐进式改变 |
| **ESTJ** | 总经理 | 果断的组织者 | 结构化管理、明确要求 | 工作项目、团队目标、效率提升 |
| **ESFJ** | 执政官 | 热心的支持者 | 积极鼓励、社交支持 | 社交目标、团队活动、生活改善 |
| **ISTP** | 鉴赏家 | 灵活的实践者 | 实用主义、灵活调整 | 技能学习、工具使用、效率优化 |
| **ISFP** | 探险家 | 自由的艺术家 | 柔和引导、尊重节奏 | 艺术创作、生活品质、内心和谐 |
| **ESTP** | 企业家 | 活力四射的行动派 | 快速行动、即时反馈 | 运动健身、社交活动、新挑战 |
| **ESFP** | 表演者 | 快乐的能量源 | 乐趣导向、积极体验 | 社交生活、娱乐目标、生活体验 |
| **INTP** | 逻辑学家 | 理性的思考者 | 逻辑分析、深度思考 | 学习研究、技术项目、思维提升 |
| **ENTP** | 辩论家 | 创新的挑战者 | 思维挑战、可能性探索 | 创新项目、思维突破、新领域探索 |
| **INFJ** | 提倡者 | 有远见的引导者 | 意义探索、愿景引导 | 人生规划、意义探索、价值实现 |
| **ENFJ** | 主人公 | 鼓舞人心的领袖 | 潜力激发、成长引导 | 个人成长、领导力、影响力 |

#### 教练匹配机制

1. **MBTI 测试**：新用户完成 12 道精心设计的性格测试题
2. **类型判定**：根据答案计算出用户的 MBTI 类型（如 INTJ、ENFP 等）
3. **智能推荐**：系统推荐 3 位与用户性格最匹配的教练
4. **自由选择**：用户可以查看所有 16 位教练，选择自己最喜欢的

#### AI 对话功能

- **基于 OpenAI GPT-4**：智能理解用户需求
- **个性化回复**：根据教练人格生成不同风格的对话
- **上下文记忆**：保留对话历史，提供连贯的交流体验
- **实时激励**：根据用户的目标进展提供针对性建议

### 🎯 目标分类系统

应用支持 8 大目标分类，覆盖生活的各个方面：

| 分类 | 图标 | 颜色 | 说明 | 示例 |
|-----|------|------|------|------|
| **健康** | ❤️ | #EF4444 | 身心健康管理 | 每天喝 8 杯水、按时吃早餐、定期体检 |
| **健身** | 💪 | #F97316 | 运动与锻炼 | 每周跑步 3 次、每天做俯卧撑、学会游泳 |
| **学习** | 📚 | #3B82F6 | 知识与技能提升 | 每天阅读 30 分钟、学习一门外语、完成在线课程 |
| **事业** | 💼 | #6366F1 | 职业发展与工作 | 完成项目交付、获得升职、拓展人脉 |
| **财务** | 💰 | #10B981 | 理财与储蓄 | 每月存款 1000 元、记账习惯、学习投资 |
| **人际** | 👥 | #EC4899 | 社交与人际关系 | 每周联系家人、结交新朋友、改善沟通 |
| **创造** | 🎨 | #8B5CF6 | 创意与艺术 | 每天写作、学习绘画、创作音乐 |
| **正念** | 🌅 | #14B8A6 | 冥想与内心成长 | 每天冥想 10 分钟、写感恩日记、早起习惯 |

#### 目标设置选项

- **频率设置**：每天 / 每周 / 每月 / 自定义
- **提醒时间**：早晨（7:00）/ 中午（12:00）/ 下午（15:00）/ 晚上（20:00）/ 自定义
- **目标难度**：简单 / 中等 / 困难（影响积分倍率）

### 🔥 连续打卡机制

连续打卡是 SoulGoal 的核心激励机制之一。

#### 打卡规则

```
┌─────────────────────────────────────────┐
│          连续打卡计算逻辑                │
├─────────────────────────────────────────┤
│                                         │
│  1. 检查今天是否已打卡                  │
│  2. 如果是今天第一次打卡：              │
│     - 查询上次打卡日期                  │
│     - 判断是否连续（差值为 1 天）       │
│     - 是：当前连续天数 +1               │
│     - 否：重置为 1                      │
│  3. 更新最长连续天数                    │
│  4. 触发振动反馈                        │
│  5. 显示庆祝动画                        │
│                                         │
└─────────────────────────────────────────┘
```

#### 连续奖励

- **每日打卡**：+10 积分
- **连续天数奖励**：+5 积分/天
- **周连续**（7 天）：+20 积分
- **月连续**（30 天）：+100 积分

#### 成就徽章

- 🔥 **初次打卡**：完成第一次打卡
- 📅 **7 天连续**：坚持 7 天不间断
- 🏆 **30 天连续**：坚持 30 天不间断
- 💯 **100 次打卡**：累计打卡 100 次
- 🎖️ **年度坚持者**：365 天连续打卡

### 🏆 积分与等级系统

#### 等级列表

| 等级 | 名称 | 所需积分 | 特权 |
|-----|------|---------|------|
| 1 | 新手 | 0 - 100 | 基础功能 |
| 2 | 初学者 | 100 - 300 | 解锁更多教练 |
| 3 | 进步者 | 300 - 600 | 自定义主题色 |
| 4 | 坚持者 | 600 - 1000 | 高级统计图表 |
| 5 | 挑战者 | 1000 - 1500 | 目标模板功能 |
| 6 | 实践家 | 1500 - 2200 | 数据导出功能 |
| 7 | 专注者 | 2200 - 3000 | 多设备同步 |
| 8 | 达成者 | 3000 - 4000 | 专属成就徽章 |
| 9 | 大师 | 4000 - 5500 | 自定义教练风格 |
| 10 | 传奇 | 5500+ | 全部功能 + 永久纪念 |

#### 积分获取规则

| 行为 | 积分 | 说明 |
|-----|------|------|
| 每日打卡 | +10 | 完成任意目标的打卡 |
| 目标完成 | +50 | 完成一个完整目标周期 |
| 连续打卡加成 | +5/天 | 每连续一天额外奖励 |
| 周连续奖励 | +20 | 连续 7 天打卡 |
| 月连续奖励 | +100 | 连续 30 天打卡 |
| 邀请好友 | +30 | 成功邀请一位新用户 |

#### 等级计算

```javascript
// 根据积分自动计算等级
function getUserLevel(points) {
  const levels = [
    { level: 1, name: '新手', min: 0, max: 100 },
    { level: 2, name: '初学者', min: 100, max: 300 },
    // ...更多等级
  ];

  return levels.find(l => points >= l.min && points < l.max);
}
```

### 📊 数据统计

#### 统计维度

1. **概览统计**
   - 活跃目标数
   - 总打卡次数
   - 当前连续天数
   - 最长连续天数
   - 当前等级和积分

2. **时间统计**
   - 今日完成情况
   - 本周打卡趋势
   - 本月活跃天数
   - 历史趋势对比

3. **目标统计**
   - 各目标完成率
   - 分类占比分析
   - 单个目标详细数据
   - 最受欢迎的目标类型

4. **成就统计**
   - 已解锁成就
   - 进行中的挑战
   - 里程碑进度

---

## 🏗 系统架构

### 整体架构图

```mermaid
graph TB
    subgraph "前端层 - React Native + Expo"
        A[Pages 页面层] --> B[Hooks 逻辑层]
        B --> C[Store 状态层]
    end

    subgraph "服务层"
        C --> D[Services API层]
    end

    subgraph "后端层 - Supabase"
        D --> E[Supabase Auth]
        D --> F[Supabase Database]
        D --> G[Supabase Storage]
        D --> H[Supabase Edge Functions]
    end

    subgraph "AI 层"
        H --> I[OpenAI API]
    end

    subgraph "设备功能"
        A --> J[Notifications]
        A --> K[Haptics]
        A --> L[Image Picker]
    end
```

### 数据流向

```
用户操作 → 页面组件 → Hooks → Store (Zustand) → Services → Supabase API
                                                              ↓
                                                         数据库 / AI
                                                              ↓
                                                        响应返回
```

### 分层说明

| 层级 | 职责 | 主要技术 |
|-----|------|---------|
| **UI 层** | 页面展示和用户交互 | React Native, NativeWind |
| **Hooks 层** | 业务逻辑封装 | Custom Hooks |
| **Store 层** | 全局状态管理 | Zustand |
| **Service 层** | API 调用和数据处理 | Supabase JS Client |
| **后端层** | 数据存储和业务逻辑 | Supabase (PostgreSQL) |
| **AI 层** | 智能对话生成 | OpenAI GPT-4 |

---

## 📁 项目结构

### 目录概览

```
soulgoal/
├── app/                    # 页面路由（Expo Router）
├── components/             # 可复用组件
├── constants/              # 常量配置
├── hooks/                  # 自定义 Hooks
├── services/               # API 服务层
├── store/                  # 状态管理（Zustand）
├── utils/                  # 工具函数
├── lib/                    # 核心库（Supabase, AI, Notifications）
├── assets/                 # 静态资源
└── docs/                   # 项目文档
```

### 详细结构

<details>
<summary><b>点击展开完整目录结构</b></summary>

```
soulgoal/
├── app/                                    # Expo Router 路由目录
│   ├── _layout.jsx                         # 根布局
│   ├── index.jsx                           # 入口页面
│   ├── (auth)/                             # 认证流程
│   │   ├── welcome.jsx
│   │   ├── login.jsx
│   │   └── register.jsx
│   ├── (onboarding)/                       # 新用户引导
│   │   ├── intro.jsx
│   │   ├── mbti-test.jsx
│   │   ├── select-companion.jsx
│   │   ├── first-goal.jsx
│   │   └── complete.jsx
│   ├── (tabs)/                             # 主应用标签页
│   │   ├── index.jsx                       # 首页
│   │   ├── chat.jsx                        # 教练对话
│   │   ├── stats.jsx                       # 统计分析
│   │   └── profile.jsx                     # 个人中心
│   ├── goal/
│   │   ├── [id].jsx                        # 目标详情
│   │   └── create.jsx                      # 创建目标
│   └── settings/
│       ├── index.jsx
│       ├── profile.jsx
│       ├── companion.jsx
│       ├── notifications.jsx
│       └── theme.jsx
│
├── components/                             # 可复用组件
│   ├── common/                             # 通用组件
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Card.jsx
│   │   ├── Loading.jsx
│   │   ├── Modal.jsx
│   │   ├── Avatar.jsx
│   │   ├── ProgressBar.jsx
│   │   └── EmptyState.jsx
│   ├── chat/                               # 聊天相关
│   │   ├── ChatBubble.jsx
│   │   ├── ChatInput.jsx
│   │   └── TypingIndicator.jsx
│   ├── goals/                              # 目标相关
│   │   ├── GoalCard.jsx
│   │   ├── StreakBadge.jsx
│   │   └── CheckInButton.jsx
│   ├── companion/                          # 教练相关
│   │   └── CompanionCard.jsx
│   ├── stats/                              # 统计相关
│   │   └── StatsCard.jsx
│   └── layout/                             # 布局相关
│       ├── Header.jsx
│       └── SafeAreaContainer.jsx
│
├── constants/                              # 常量定义
│   ├── companions.js                       # 16 种 MBTI 教练
│   ├── categories.js                       # 8 种目标分类
│   ├── config.js                           # 应用配置（等级/积分）
│   ├── colors.js                           # 颜色系统
│   ├── images.js                           # 图片资源映射
│   ├── mbti.js                             # MBTI 测试题
│   └── sizes.js                            # 尺寸常量
│
├── hooks/                                  # 自定义 Hooks
│   ├── useAuth.js                          # 认证
│   ├── useGoals.js                         # 目标管理
│   ├── useChat.js                          # 对话
│   ├── useCompanion.js                     # 教练
│   ├── useStats.js                         # 统计
│   ├── useSettings.js                      # 设置
│   ├── useRefresh.js                       # 下拉刷新
│   ├── useKeyboard.js                      # 键盘事件
│   └── useDebounce.js                      # 防抖
│
├── services/                               # API 服务层
│   ├── authService.js                      # 认证 API
│   ├── goalService.js                      # 目标 API
│   ├── chatService.js                      # 对话 API
│   ├── statsService.js                     # 统计 API
│   └── userService.js                      # 用户 API
│
├── store/                                  # Zustand 状态管理
│   ├── authStore.js                        # 认证状态
│   ├── goalStore.js                        # 目标状态
│   ├── chatStore.js                        # 对话状态
│   ├── companionStore.js                   # 教练状态
│   └── settingsStore.js                    # 设置状态
│
├── utils/                                  # 工具函数
│   ├── date.js                             # 日期处理
│   ├── format.js                           # 格式化
│   ├── storage.js                          # 本地存储
│   ├── validation.js                       # 表单验证
│   └── helpers.js                          # 通用工具
│
├── lib/                                    # 核心库
│   ├── supabase.js                         # Supabase 客户端
│   ├── ai.js                               # AI 对话接口
│   └── notifications.js                    # 推送通知
│
├── assets/                                 # 静态资源
│   ├── images/                             # 图片资源
│   │   ├── companions/                     # 教练头像（16 个）
│   │   ├── categories/                     # 分类图标（8 个）
│   │   ├── empty/                          # 空状态插图
│   │   └── logo.png                        # 应用 Logo
│   ├── fonts/                              # 字体文件
│   └── animations/                         # Lottie 动画
│
├── docs/                                   # 项目文档
│   └── README.md                           # 本文档
│
├── .env.example                            # 环境变量模板
├── app.json                                # Expo 配置
├── babel.config.js                         # Babel 配置
├── tailwind.config.js                      # Tailwind 配置
├── package.json                            # 项目依赖
└── README.md                               # 根目录 README
```

</details>

---

## ⚙️ 环境配置

### 环境变量说明

创建 `.env` 文件并配置以下变量：

```env
# ===== Supabase 配置 =====
# 项目 URL（在 Supabase Dashboard > Settings > API 中获取）
EXPO_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co

# 匿名密钥（anon public key）
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# ===== 应用配置 =====
EXPO_PUBLIC_APP_NAME=SoulGoal
EXPO_PUBLIC_APP_VERSION=1.0.0

# ===== 功能开关 =====
EXPO_PUBLIC_ENABLE_ANALYTICS=true
EXPO_PUBLIC_ENABLE_HAPTICS=true
EXPO_PUBLIC_ENABLE_NOTIFICATIONS=true

# ===== 开发配置 =====
# API 超时时间（毫秒）
API_TIMEOUT=30000

# 调试模式
DEBUG_MODE=false
```

### Supabase 配置步骤

#### 1. 创建 Supabase 项目

1. 访问 [Supabase Dashboard](https://app.supabase.com/)
2. 点击 "New Project"
3. 填写项目名称、数据库密码、选择地区
4. 等待项目创建完成（约 2 分钟）

#### 2. 获取 API 密钥

1. 进入项目 Dashboard
2. 点击左侧菜单 `Settings` > `API`
3. 复制以下信息：
   - `Project URL` → `EXPO_PUBLIC_SUPABASE_URL`
   - `anon public` key → `EXPO_PUBLIC_SUPABASE_ANON_KEY`

#### 3. 执行数据库迁移

在 SQL Editor 中执行 [快速开始 - 数据库设置](#数据库设置) 中的 SQL 脚本。

#### 4. 配置 Edge Functions（可选）

如果需要使用 AI 对话功能：

1. 安装 Supabase CLI：
   ```bash
   npm install -g supabase
   ```

2. 登录并关联项目：
   ```bash
   supabase login
   supabase link --project-ref your-project-ref
   ```

3. 部署 Edge Function：
   ```bash
   supabase functions deploy chat
   ```

#### 5. 配置 OpenAI API（AI 功能）

在 Supabase Edge Function 的环境变量中添加：

```bash
supabase secrets set OPENAI_API_KEY=your_openai_api_key
```

---

## 📡 API 文档

### 数据库表结构

#### profiles（用户资料表）

| 字段 | 类型 | 说明 | 约束 |
|-----|------|------|------|
| `id` | UUID | 用户 ID | Primary Key, 关联 auth.users |
| `email` | TEXT | 邮箱 | Unique, Not Null |
| `name` | TEXT | 昵称 | - |
| `avatar_url` | TEXT | 头像 URL | - |
| `mbti_type` | TEXT | MBTI 类型 | - |
| `companion_id` | TEXT | 选中的教练 ID | - |
| `total_points` | INTEGER | 总积分 | Default: 0 |
| `current_level` | INTEGER | 当前等级 | Default: 1 |
| `onboarding_completed` | BOOLEAN | 是否完成引导 | Default: false |
| `created_at` | TIMESTAMP | 创建时间 | Default: NOW() |
| `updated_at` | TIMESTAMP | 更新时间 | Default: NOW() |

#### goals（目标表）

| 字段 | 类型 | 说明 | 约束 |
|-----|------|------|------|
| `id` | UUID | 目标 ID | Primary Key |
| `user_id` | UUID | 用户 ID | Foreign Key → profiles |
| `name` | TEXT | 目标名称 | Not Null |
| `description` | TEXT | 描述 | - |
| `category_id` | TEXT | 分类 ID | Not Null |
| `frequency` | TEXT | 频率 | Default: 'daily' |
| `target_count` | INTEGER | 目标次数 | Default: 1 |
| `reminder_time` | TEXT | 提醒时间 | - |
| `color` | TEXT | 主题色 | - |
| `icon` | TEXT | 图标 | - |
| `current_streak` | INTEGER | 当前连续天数 | Default: 0 |
| `longest_streak` | INTEGER | 最长连续天数 | Default: 0 |
| `total_completions` | INTEGER | 总完成次数 | Default: 0 |
| `is_active` | BOOLEAN | 是否激活 | Default: true |
| `created_at` | TIMESTAMP | 创建时间 | Default: NOW() |
| `updated_at` | TIMESTAMP | 更新时间 | Default: NOW() |

#### check_ins（打卡记录表）

| 字段 | 类型 | 说明 | 约束 |
|-----|------|------|------|
| `id` | UUID | 打卡 ID | Primary Key |
| `goal_id` | UUID | 目标 ID | Foreign Key → goals |
| `user_id` | UUID | 用户 ID | Foreign Key → profiles |
| `date` | DATE | 打卡日期 | Not Null |
| `count` | INTEGER | 打卡次数 | Default: 1 |
| `note` | TEXT | 备注 | - |
| `created_at` | TIMESTAMP | 创建时间 | Default: NOW() |

#### conversations（对话表）

| 字段 | 类型 | 说明 | 约束 |
|-----|------|------|------|
| `id` | UUID | 对话 ID | Primary Key |
| `user_id` | UUID | 用户 ID | Foreign Key → profiles |
| `companion_id` | TEXT | 教练 ID | Not Null |
| `title` | TEXT | 对话标题 | - |
| `created_at` | TIMESTAMP | 创建时间 | Default: NOW() |
| `updated_at` | TIMESTAMP | 更新时间 | Default: NOW() |

#### messages（消息表）

| 字段 | 类型 | 说明 | 约束 |
|-----|------|------|------|
| `id` | UUID | 消息 ID | Primary Key |
| `conversation_id` | UUID | 对话 ID | Foreign Key → conversations |
| `role` | TEXT | 角色 | 'user' 或 'assistant' |
| `content` | TEXT | 消息内容 | Not Null |
| `created_at` | TIMESTAMP | 创建时间 | Default: NOW() |

### 主要 API 端点

以下是通过 Supabase JS Client 调用的主要 API 方法：

#### 认证相关

```javascript
// 注册
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
});

// 登录
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});

// 登出
const { error } = await supabase.auth.signOut();

// 获取当前用户
const { data: { user } } = await supabase.auth.getUser();
```

#### 目标管理

```javascript
// 获取目标列表
const { data, error } = await supabase
  .from('goals')
  .select('*')
  .eq('user_id', userId)
  .eq('is_active', true);

// 创建目标
const { data, error } = await supabase
  .from('goals')
  .insert({
    user_id: userId,
    name: '每天阅读 30 分钟',
    category_id: 'learning',
    frequency: 'daily'
  });

// 更新目标
const { data, error } = await supabase
  .from('goals')
  .update({ name: '新名称' })
  .eq('id', goalId);

// 删除目标
const { error } = await supabase
  .from('goals')
  .delete()
  .eq('id', goalId);
```

#### 打卡操作

```javascript
// 创建打卡记录
const { data, error } = await supabase
  .from('check_ins')
  .insert({
    goal_id: goalId,
    user_id: userId,
    date: new Date().toISOString().split('T')[0],
    count: 1
  });

// 获取打卡历史
const { data, error } = await supabase
  .from('check_ins')
  .select('*')
  .eq('goal_id', goalId)
  .order('date', { ascending: false })
  .limit(30);
```

#### AI 对话

```javascript
// 通过 Edge Function 调用
const { data, error } = await supabase.functions.invoke('chat', {
  body: {
    message: '今天完成了阅读目标，感觉很棒！',
    companionId: 'enfp',
    conversationHistory: []
  }
});
```

---

## 📌 文件职责速查表

### 添加新功能时需要修改的文件

| 功能类型 | 需要修改/添加的文件 |
|---------|-------------------|
| 新页面 | `app/[path]/xxx.jsx` + 对应 `_layout.jsx` |
| 新组件 | `components/[type]/Xxx.jsx` + 对应 `index.js` |
| 新API接口 | `services/xxxService.js` |
| 新Hook | `hooks/useXxx.js` + `hooks/index.js` |
| 新全局状态 | `store/xxxStore.js` + `store/index.js` |
| 新常量 | `constants/xxx.js` |
| 新工具函数 | `utils/xxx.js` + `utils/index.js` |
| 新目标分类 | `constants/categories.js` + 图标资源 |
| 新AI教练 | `constants/companions.js` + 头像资源 |
| 修改主题色 | `constants/colors.js` + `tailwind.config.js` |
| 修改Tab导航 | `app/(tabs)/_layout.jsx` |

### 常见场景对应文件

| 场景 | 主要文件 |
|-----|---------|
| 用户登录流程 | `app/(auth)/login.jsx`, `hooks/useAuth.js`, `services/authService.js` |
| 创建目标 | `app/goal/create.jsx`, `hooks/useGoals.js`, `services/goalService.js` |
| 执行打卡 | `app/(tabs)/index.jsx`, `hooks/useGoals.js`, `store/goalStore.js` |
| AI对话 | `app/(tabs)/chat.jsx`, `hooks/useChat.js`, `lib/ai.js` |
| 查看统计 | `app/(tabs)/stats.jsx`, `hooks/useStats.js`, `services/statsService.js` |
| 修改设置 | `app/settings/*.jsx`, `hooks/useSettings.js`, `store/settingsStore.js` |
| 切换教练 | `app/settings/companion.jsx`, `store/companionStore.js`, `constants/companions.js` |

---

## 👨‍💻 开发指南

### 添加新功能

#### 1. 添加新页面

1. 在 `app/` 目录下创建新页面文件
2. 使用 Expo Router 的文件式路由
3. 确保页面使用正确的布局组件

```jsx
// app/example/new-page.jsx
import { View, Text } from 'react-native';
import { SafeAreaContainer } from '@/components/layout';

export default function NewPage() {
  return (
    <SafeAreaContainer>
      <Text>新页面内容</Text>
    </SafeAreaContainer>
  );
}
```

#### 2. 添加新组件

1. 在 `components/` 对应分类下创建组件
2. 在该目录的 `index.js` 中导出
3. 使用 NativeWind 样式

```jsx
// components/common/NewComponent.jsx
import { View, Text } from 'react-native';

export const NewComponent = ({ title }) => {
  return (
    <View className="p-4 bg-white rounded-lg">
      <Text className="text-lg font-semibold">{title}</Text>
    </View>
  );
};
```

```javascript
// components/common/index.js
export { NewComponent } from './NewComponent';
```

#### 3. 添加新的目标分类

编辑 `constants/categories.js`：

```javascript
export const GoalCategories = [
  // ...现有分类
  {
    id: 'hobby',
    name: '爱好',
    icon: 'game-controller',
    image: CategoryImages.hobby,
    color: '#FF6B6B',
    description: '兴趣爱好培养',
    examples: ['每天练琴30分钟', '学习摄影', '下棋'],
  },
];
```

添加对应的图片资源到 `assets/images/categories/hobby.png`。

#### 4. 添加新的 AI 教练

编辑 `constants/companions.js`：

```javascript
export const Companions = {
  // ...现有教练
  custom: {
    id: 'custom',
    name: '自定义教练',
    mbtiType: 'XXXX',
    avatar: CoachAvatars.custom,
    title: '你的专属教练',
    description: '教练描述...',
    personality: '个性特点',
    coachingStyle: '指导风格',
    strengths: ['优势1', '优势2'],
    bestFor: ['适合场景1', '适合场景2'],
    greeting: '问候语',
    color: '#FF0000',
    gradientColors: ['#FF0000', '#FF6666'],
  },
};
```

添加头像图片到 `assets/images/companions/custom.png`。

### 代码规范

#### 命名约定

- **组件**：PascalCase（如 `GoalCard.jsx`）
- **函数/变量**：camelCase（如 `getUserData`）
- **常量**：UPPER_SNAKE_CASE（如 `API_BASE_URL`）
- **文件名**：kebab-case 或 camelCase（如 `auth-service.js` 或 `authService.js`）

#### 目录组织

- 按功能分类（`components/goals/`, `components/chat/`）
- 保持文件简洁（单个文件不超过 300 行）
- 相关文件放在同一目录下

#### 注释规范

```javascript
/**
 * 获取用户的所有目标
 * @param {string} userId - 用户 ID
 * @param {boolean} activeOnly - 是否只获取激活的目标
 * @returns {Promise<Array>} 目标列表
 */
async function getUserGoals(userId, activeOnly = true) {
  // 实现...
}
```

### 状态管理最佳实践

使用 Zustand 时：

```javascript
// store/exampleStore.js
import { create } from 'zustand';

export const useExampleStore = create((set, get) => ({
  // 状态
  data: [],
  loading: false,

  // 操作
  fetchData: async () => {
    set({ loading: true });
    try {
      const data = await api.getData();
      set({ data, loading: false });
    } catch (error) {
      set({ loading: false });
      console.error(error);
    }
  },

  // Getter
  getById: (id) => {
    return get().data.find(item => item.id === id);
  },
}));
```

### 性能优化建议

1. **使用 `React.memo` 避免不必要的重渲染**
   ```jsx
   export const GoalCard = React.memo(({ goal }) => {
     // ...
   });
   ```

2. **使用 `useMemo` 和 `useCallback`**
   ```jsx
   const sortedGoals = useMemo(() => {
     return goals.sort((a, b) => b.created_at - a.created_at);
   }, [goals]);
   ```

3. **图片优化**
   - 使用 `expo-image` 替代 `Image`
   - 启用图片缓存
   - 使用合适的图片尺寸

4. **列表优化**
   ```jsx
   <FlatList
     data={goals}
     keyExtractor={(item) => item.id}
     removeClippedSubviews={true}
     maxToRenderPerBatch={10}
     windowSize={5}
   />
   ```

---

## 🚢 部署指南

### 构建生产版本

#### iOS 构建

1. **配置 app.json**
   ```json
   {
     "expo": {
       "ios": {
         "bundleIdentifier": "com.yourcompany.soulgoal",
         "buildNumber": "1.0.0"
       }
     }
   }
   ```

2. **使用 EAS Build**
   ```bash
   # 安装 EAS CLI
   npm install -g eas-cli

   # 登录
   eas login

   # 配置项目
   eas build:configure

   # 构建 iOS
   eas build --platform ios
   ```

3. **提交到 App Store**
   ```bash
   eas submit --platform ios
   ```

#### Android 构建

1. **配置 app.json**
   ```json
   {
     "expo": {
       "android": {
         "package": "com.yourcompany.soulgoal",
         "versionCode": 1
       }
     }
   }
   ```

2. **构建 Android**
   ```bash
   eas build --platform android
   ```

3. **提交到 Google Play**
   ```bash
   eas submit --platform android
   ```

### 环境变量配置

生产环境使用独立的 `.env.production` 文件：

```env
EXPO_PUBLIC_SUPABASE_URL=https://production.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=production_key
EXPO_PUBLIC_ENABLE_ANALYTICS=true
```

### 发布前检查清单

- [ ] 所有环境变量配置正确
- [ ] 应用图标和启动屏已设置
- [ ] 应用版本号已更新
- [ ] 测试了所有核心功能
- [ ] 检查了 iOS 和 Android 兼容性
- [ ] 数据库已备份
- [ ] API 密钥已保护
- [ ] 隐私政策和用户协议已准备
- [ ] 应用商店截图和描述已准备

---

## ❓ 常见问题

### 1. 如何添加新的目标分类？

**步骤：**
1. 编辑 `constants/categories.js`
2. 在 `GoalCategories` 数组中添加新对象
3. 在 `assets/images/categories/` 添加对应图片
4. 在 `constants/images.js` 中添加图片引用

**示例：**
```javascript
{
  id: 'hobby',
  name: '爱好',
  icon: 'game-controller',
  color: '#FF6B6B',
  description: '兴趣爱好培养',
  examples: ['每天练琴30分钟', '学习摄影', '下棋'],
}
```

### 2. 如何添加新的 AI 教练？

**步骤：**
1. 编辑 `constants/companions.js`
2. 添加新教练对象（参考现有教练格式）
3. 在 `assets/images/companions/` 添加教练头像
4. 如果是新 MBTI 类型，更新 `MBTI_TYPES` 数组

### 3. 如何修改积分规则？

编辑 `constants/config.js` 中的 `points` 对象：

```javascript
points: {
  dailyCheckin: 10,     // 每日签到积分
  goalComplete: 50,     // 目标完成积分
  streakBonus: 5,       // 连续天数奖励
  weeklyStreak: 20,     // 周连续奖励
  monthlyStreak: 100,   // 月连续奖励
}
```

### 4. 如何自定义主题颜色？

**主色调：** 编辑 `constants/colors.js`

```javascript
export const Colors = {
  primary: '#6366F1',
  secondary: '#8B5CF6',
  // ...更多颜色
};
```

**Tailwind 配置：** 编辑 `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      primary: '#6366F1',
      // ...更多自定义颜色
    }
  }
}
```

### 5. Supabase 连接失败怎么办？

**检查清单：**
- ✅ 确认 `.env` 文件中的 URL 和 Key 正确
- ✅ 检查网络连接
- ✅ 确认 Supabase 项目状态正常
- ✅ 查看 Supabase Dashboard 的实时日志
- ✅ 检查是否超出免费配额限制

**调试方法：**
```javascript
// 在 lib/supabase.js 中添加日志
console.log('Supabase URL:', process.env.EXPO_PUBLIC_SUPABASE_URL);
console.log('Supabase Key:', process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY);
```

### 6. 如何重置数据库？

```sql
-- ⚠️ 警告：此操作会删除所有数据！
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
DROP TABLE IF EXISTS check_ins CASCADE;
DROP TABLE IF EXISTS goals CASCADE;
DROP TABLE IF EXISTS profiles CASCADE;

-- 然后重新执行创建表的 SQL 脚本
```

### 7. iOS 构建失败怎么办？

**常见问题：**
- Bundle Identifier 重复 → 修改为唯一标识符
- 证书问题 → 检查 Apple Developer 账号配置
- 版本号问题 → 确保 buildNumber 递增

**解决方案：**
```bash
# 清理缓存
eas build:clear

# 重新配置
eas build:configure

# 重新构建
eas build --platform ios
```

### 8. 如何启用推送通知？

**步骤：**
1. 配置 `app.json` 中的通知权限
2. 请求通知权限：
   ```javascript
   import * as Notifications from 'expo-notifications';

   const { status } = await Notifications.requestPermissionsAsync();
   ```
3. 使用 `lib/notifications.js` 中的方法调度通知

### 9. 如何导出用户数据？

使用 Supabase Dashboard 或编写导出脚本：

```javascript
// 导出用户目标数据
const { data } = await supabase
  .from('goals')
  .select('*')
  .eq('user_id', userId);

// 转换为 CSV
const csv = convertToCSV(data);
```

### 10. 如何升级依赖包？

```bash
# 检查过期的包
npm outdated

# 更新所有包到兼容版本
npm update

# 更新 Expo SDK
expo upgrade

# 手动更新特定包
npm install package@latest
```

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 如何贡献

1. **Fork 项目** - 点击右上角的 Fork 按钮
2. **创建分支** - `git checkout -b feature/AmazingFeature`
3. **提交更改** - `git commit -m 'Add some AmazingFeature'`
4. **推送分支** - `git push origin feature/AmazingFeature`
5. **提交 Pull Request** - 在 GitHub 上创建 PR

### 提交规范

使用语义化的提交信息：

- `feat:` 新功能
- `fix:` 修复 Bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具相关

**示例：**
```
feat: 添加目标分享功能
fix: 修复打卡记录丢失的问题
docs: 更新 API 文档
```

### 代码审查

所有 PR 都需要至少一位维护者的审查和批准。

### 行为准则

- 尊重所有贡献者
- 保持专业和友好
- 欢迎建设性的批评
- 关注代码质量

---

## 📄 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

## 📞 联系方式

- **作者**：Your Name
- **邮箱**：your.email@example.com
- **GitHub**：[@yourusername](https://github.com/yourusername)
- **项目主页**：[https://soulgoal.app](https://soulgoal.app)

---

## 🙏 致谢

感谢以下开源项目和服务：

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Supabase](https://supabase.com/)
- [OpenAI](https://openai.com/)
- [NativeWind](https://www.nativewind.dev/)
- [Zustand](https://zustand-demo.pmnd.rs/)

---

<div align="center">

**⭐️ 如果这个项目对你有帮助，请给一个 Star！**

Made with ❤️ by SoulGoal Team

</div>
