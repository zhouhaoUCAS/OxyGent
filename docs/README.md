# SoulGoal - AI 目标教练应用

一款基于 MBTI 性格匹配的 AI 目标追踪应用，帮助用户设定目标、养成习惯、追踪进度。

## ✨ 特性

- 🎯 **目标管理** - 创建、追踪和管理个人目标
- 🤖 **AI 教练** - 基于 MBTI 匹配个性化 AI 教练
- 📊 **数据统计** - 可视化展示进度和成就
- 🔔 **智能提醒** - 定时提醒打卡
- 🔥 **连续打卡** - 激励机制帮助养成习惯

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- Expo CLI
- iOS 模拟器或 Android 模拟器

### 安装依赖

```bash
npm install


---

## 📌 文件职责速查表

### 添加新功能时需要修改的文件

| 功能类型 | 需要修改/添加的文件 |
|---------|-------------------|
| 新页面 | `app/[path]/xxx.jsx` + 对应 `_layout.jsx` |
| 新组件 | `components/[type]/Xxx.jsx` + 对应 `index.js` |
| 新API接口 | `services/xxxService.js` |
| 新Hook | `hooks/useXxx.js` + `hooks/index.js` |
| 新全局状态 | `stores/xxxStore.js` + `stores/index.js` |
| 新常量 | `constants/xxx.js` |
| 新工具函数 | `utils/xxx.js` + `utils/index.js` |
| 新目标分类 | `constants/categories.js` + `components/goal/CategoryIcon.jsx` |
| 新AI教练 | `constants/companions.js` + 添加头像到 `assets/images/companions/` |
| 修改主题色 | `constants/colors.js` |
| 修改Tab导航 | `app/(tabs)/_layout.jsx` |

### 常见场景对应文件

| 场景 | 主要文件 |
|-----|---------|
| 用户登录流程 | `app/(auth)/login.jsx`, `hooks/useAuth.js`, `services/authService.js` |
| 创建目标 | `app/goal/create.jsx`, `hooks/useGoals.js`, `services/goalService.js` |
| 执行打卡 | `app/checkin/[goalId].jsx`, `hooks/useCheckin.js`, `services/checkinService.js` |
| AI对话 | `app/chat/[companionId].jsx`, `hooks/useChat.js`, `services/chatService.js` |
| 查看统计 | `app/(tabs)/stats.jsx`, `hooks/useStats.js`, `components/stats/*` |
| 修改设置 | `app/settings/*.jsx`, `hooks/useSettings.js`, `stores/settingsStore.js` |
| 切换教练 | `app/settings/companion.jsx`, `hooks/useCompanion.js`, `constants/companions.js` |


# SoulGoal 项目完整文档目录结构

```
soulgoal/
├── app/                                    # Expo Router 路由目录（基于文件系统的路由）
│   ├── _layout.jsx                         # 根布局文件
│   │                                       # 作用：定义全局布局、主题Provider、认证状态检查
│   │                                       # 更新时机：添加全局Provider、修改认证逻辑、更改全局样式时
│   │
│   ├── index.jsx                           # 应用入口重定向
│   │                                       # 作用：根据登录状态重定向到welcome或tabs页面
│   │                                       # 更新时机：修改初始路由逻辑时
│   │
│   ├── (auth)/                             # 认证相关页面组（括号表示路由分组，不影响URL）
│   │   ├── _layout.jsx                     # 认证页面布局
│   │   │                                   # 作用：统一认证页面的Stack导航配置
│   │   │                                   # 更新时机：添加新认证页面、修改页面切换动画时
│   │   │
│   │   ├── welcome.jsx                     # 欢迎页/引导页
│   │   │                                   # 作用：首次打开APP展示的欢迎页面，介绍产品特点
│   │   │                                   # 更新时机：修改引导内容、更新品牌展示时
│   │   │
│   │   ├── login.jsx                       # 登录页面
│   │   │                                   # 作用：邮箱/密码登录，第三方登录入口
│   │   │                                   # 更新时机：修改登录方式、添加第三方登录时
│   │   │
│   │   ├── register.jsx                    # 注册页面
│   │   │                                   # 作用：新用户注册，收集基本信息
│   │   │                                   # 更新时机：修改注册字段、添加验证规则时
│   │   │
│   │   └── forgot-password.jsx             # 忘记密码页面
│   │                                       # 作用：3步流程（邮箱验证→验证码→重置密码）
│   │                                       # 更新时机：修改找回密码流程、更换验证方式时
│   │
│   ├── (tabs)/                             # 底部Tab导航页面组
│   │   ├── _layout.jsx                     # Tab导航布局配置
│   │   │                                   # 作用：定义底部Tab栏的图标、标签、样式
│   │   │                                   # 更新时机：添加/删除Tab、修改Tab图标和名称时
│   │   │
│   │   ├── index.jsx                       # 首页（今日目标）
│   │   │                                   # 作用：展示今日待完成目标、打卡入口、快速概览
│   │   │                                   # 更新时机：修改首页布局、添加新功能入口时
│   │   │
│   │   ├── goals.jsx                       # 目标列表页
│   │   │                                   # 作用：展示所有目标、分类筛选、目标管理
│   │   │                                   # 更新时机：修改列表展示方式、添加筛选功能时
│   │   │
│   │   ├── stats.jsx                       # 统计分析页
│   │   │                                   # 作用：展示完成率图表、趋势分析、成就统计
│   │   │                                   # 更新时机：添加新的统计维度、修改图表类型时
│   │   │
│   │   └── profile.jsx                     # 个人中心页
│   │                                       # 作用：用户信息展示、快捷设置入口、教练信息
│   │                                       # 更新时机：修改个人中心布局、添加新功能入口时
│   │
│   ├── goal/                               # 目标相关页面
│   │   ├── _layout.jsx                     # 目标页面布局
│   │   │                                   # 作用：统一目标相关页面的Stack导航
│   │   │                                   # 更新时机：添加新的目标相关页面时
│   │   │
│   │   ├── create.jsx                      # 创建目标页面
│   │   │                                   # 作用：新建目标的完整表单（名称/分类/频率/提醒等）
│   │   │                                   # 更新时机：添加目标字段、修改创建流程时
│   │   │
│   │   ├── [id].jsx                        # 目标详情页（动态路由）
│   │   │                                   # 作用：展示单个目标的详细信息、打卡历史、统计
│   │   │                                   # 更新时机：修改详情展示内容、添加新功能时
│   │   │
│   │   └── edit/
│   │       └── [id].jsx                    # 编辑目标页面（动态路由）
│   │                                       # 作用：修改已有目标的各项设置
│   │                                       # 更新时机：与create.jsx保持字段同步
│   │
│   ├── checkin/                            # 打卡相关页面
│   │   ├── _layout.jsx                     # 打卡页面布局
│   │   │                                   # 作用：统一打卡相关页面的导航配置
│   │   │                                   # 更新时机：添加新的打卡相关页面时
│   │   │
│   │   └── [goalId].jsx                    # 打卡页面（动态路由）
│   │                                       # 作用：执行打卡操作、添加打卡备注、查看教练反馈
│   │                                       # 更新时机：修改打卡流程、添加打卡选项时
│   │
│   ├── chat/                               # AI对话相关页面
│   │   ├── _layout.jsx                     # 对话页面布局
│   │   │                                   # 作用：统一对话页面的导航配置
│   │   │                                   # 更新时机：添加新的对话相关页面时
│   │   │
│   │   └── [companionId].jsx               # AI教练对话页面（动态路由）
│   │                                       # 作用：与AI教练实时对话、获取建议和鼓励
│   │                                       # 更新时机：优化对话UI、添加新的交互方式时
│   │
│   └── settings/                           # 设置相关页面
│       ├── _layout.jsx                     # 设置页面布局
│       │                                   # 作用：统一设置页面的Stack导航配置
│       │                                   # 更新时机：添加新的设置页面时
│       │
│       ├── index.jsx                       # 设置主页/菜单
│       │                                   # 作用：展示所有设置选项入口
│       │                                   # 更新时机：添加新设置项、调整设置分类时
│       │
│       ├── profile.jsx                     # 个人资料编辑页
│       │                                   # 作用：修改头像、昵称、签名、性别、生日等
│       │                                   # 更新时机：添加用户字段时
│       │
│       ├── companion.jsx                   # 教练管理页
│       │                                   # 作用：查看所有教练、切换当前教练
│       │                                   # 更新时机：添加新教练、修改教练展示时
│       │
│       ├── notifications.jsx               # 通知设置页
│       │                                   # 作用：管理推送开关、提醒时间、勿扰模式
│       │                                   # 更新时机：添加新通知类型时
│       │
│       ├── theme.jsx                       # 主题设置页
│       │                                   # 作用：切换深色/浅色模式、选择主色调
│       │                                   # 更新时机：添加新主题、新色彩方案时
│       │
│       └── about.jsx                       # 关于我们页
│                                           # 作用：应用信息、版本号、社交链接、法律条款
│                                           # 更新时机：更新版本信息、修改团队介绍时
│
├── components/                             # 可复用组件目录
│   ├── common/                             # 通用基础组件
│   │   ├── index.js                        # 统一导出文件
│   │   │                                   # 作用：集中导出所有common组件，简化import
│   │   │                                   # 更新时机：添加新的common组件时
│   │   │
│   │   ├── Button.jsx                      # 按钮组件
│   │   │                                   # 作用：统一的按钮样式（主要/次要/文字/渐变等）
│   │   │                                   # 更新时机：添加新按钮变体、修改按钮样式时
│   │   │
│   │   ├── Input.jsx                       # 输入框组件
│   │   │                                   # 作用：统一的输入框（支持图标、错误提示、密码切换）
│   │   │                                   # 更新时机：添加新输入类型、修改验证逻辑时
│   │   │
│   │   ├── Card.jsx                        # 卡片容器组件
│   │   │                                   # 作用：统一的卡片样式（阴影、圆角、边距）
│   │   │                                   # 更新时机：修改全局卡片风格时
│   │   │
│   │   ├── Loading.jsx                     # 加载状态组件
│   │   │                                   # 作用：全屏/内联加载动画
│   │   │                                   # 更新时机：更换加载动画样式时
│   │   │
│   │   ├── Modal.jsx                       # 模态弹窗组件
│   │   │                                   # 作用：统一的弹窗容器（底部弹出/居中弹出）
│   │   │                                   # 更新时机：添加新弹窗类型时
│   │   │
│   │   ├── Avatar.jsx                      # 头像组件
│   │   │                                   # 作用：用户/教练头像展示（支持图片/占位符）
│   │   │                                   # 更新时机：添加头像徽章、修改默认头像时
│   │   │
│   │   ├── Badge.jsx                       # 徽章/标签组件
│   │   │                                   # 作用：状态标签、数字角标、分类标签
│   │   │                                   # 更新时机：添加新徽章类型时
│   │   │
│   │   ├── ProgressBar.jsx                 # 进度条组件
│   │   │                                   # 作用：线性进度展示（支持动画、渐变）
│   │   │                                   # 更新时机：添加新进度样式时
│   │   │
│   │   ├── ProgressRing.jsx                # 环形进度组件
│   │   │                                   # 作用：环形进度展示（用于完成率等）
│   │   │                                   # 更新时机：修改环形样式、添加动画时
│   │   │
│   │   ├── EmptyState.jsx                  # 空状态组件
│   │   │                                   # 作用：列表为空时的占位提示
│   │   │                                   # 更新时机：更新空状态插图、文案时
│   │   │
│   │   └── Toast.jsx                       # 轻提示组件
│   │                                       # 作用：操作反馈提示（成功/失败/警告）
│   │                                       # 更新时机：添加新提示类型时
│   │
│   ├── goal/                               # 目标相关组件
│   │   ├── index.js                        # 统一导出文件
│   │   │
│   │   ├── GoalCard.jsx                    # 目标卡片组件
│   │   │                                   # 作用：在列表中展示单个目标（名称/分类/进度/打卡按钮）
│   │   │                                   # 更新时机：修改目标卡片布局、添加新信息展示时
│   │   │
│   │   ├── GoalListItem.jsx                # 目标列表项组件
│   │   │                                   # 作用：紧凑型目标展示（用于侧边栏等场景）
│   │   │                                   # 更新时机：修改列表项样式时
│   │   │
│   │   ├── GoalProgress.jsx                # 目标进度组件
│   │   │                                   # 作用：展示目标完成进度（日/周/月维度）
│   │   │                                   # 更新时机：添加新的进度展示维度时
│   │   │
│   │   ├── GoalStats.jsx                   # 目标统计组件
│   │   │                                   # 作用：单个目标的统计数据展示
│   │   │                                   # 更新时机：添加新统计指标时
│   │   │
│   │   ├── CategoryIcon.jsx                # 分类图标组件
│   │   │                                   # 作用：根据分类ID渲染对应图标和颜色
│   │   │                                   # 更新时机：添加新分类时
│   │   │
│   │   └── CheckinButton.jsx               # 打卡按钮组件
│   │                                       # 作用：目标的打卡交互按钮（支持动画反馈）
│   │                                       # 更新时机：修改打卡交互方式时
│   │
│   ├── companion/                          # AI教练相关组件
│   │   ├── index.js                        # 统一导出文件
│   │   │
│   │   ├── CompanionCard.jsx               # 教练卡片组件
│   │   │                                   # 作用：展示教练信息（头像/名称/MBTI/风格）
│   │   │                                   # 更新时机：修改教练展示内容时
│   │   │
│   │   ├── CompanionAvatar.jsx             # 教练头像组件
│   │   │                                   # 作用：教练头像展示（支持在线状态）
│   │   │                                   # 更新时机：添加头像装饰效果时
│   │   │
│   │   ├── ChatBubble.jsx                  # 聊天气泡组件
│   │   │                                   # 作用：对话消息展示（区分用户/教练）
│   │   │                                   # 更新时机：添加新消息类型（图片/语音等）时
│   │   │
│   │   ├── ChatInput.jsx                   # 聊天输入组件
│   │   │                                   # 作用：消息输入框（支持发送按钮、表情等）
│   │   │                                   # 更新时机：添加新输入功能时
│   │   │
│   │   └── TypingIndicator.jsx             # 输入中指示器
│   │                                       # 作用：显示教练正在输入的动画
│   │                                       # 更新时机：修改动画效果时
│   │
│   ├── stats/                              # 统计图表相关组件
│   │   ├── index.js                        # 统一导出文件
│   │   │
│   │   ├── WeeklyChart.jsx                 # 周统计图表
│   │   │                                   # 作用：展示一周的打卡情况柱状图
│   │   │                                   # 更新时机：修改图表样式、添加交互时
│   │   │
│   │   ├── MonthlyCalendar.jsx             # 月度日历热力图
│   │   │                                   # 作用：日历形式展示月度打卡情况
│   │   │                                   # 更新时机：修改日历样式、添加功能时
│   │   │
│   │   ├── TrendChart.jsx                  # 趋势折线图
│   │   │                                   # 作用：展示完成率变化趋势
│   │   │                                   # 更新时机：添加新趋势指标时
│   │   │
│   │   ├── CategoryPieChart.jsx            # 分类饼图
│   │   │                                   # 作用：展示各分类目标占比
│   │   │                                   # 更新时机：修改图表样式时
│   │   │
│   │   └── StatsCard.jsx                   # 统计卡片组件
│   │                                       # 作用：单个统计指标展示（数值+标签+趋势）
│   │                                       # 更新时机：添加新统计卡片类型时
│   │
│   └── layout/                             # 布局相关组件
│       ├── index.js                        # 统一导出文件
│       │
│       ├── Header.jsx                      # 页面头部组件
│       │                                   # 作用：统一的页面标题栏（返回按钮/标题/右侧操作）
│       │                                   # 更新时机：修改头部样式、添加新功能时
│       │
│       ├── TabBar.jsx                      # 自定义Tab栏组件
│       │                                   # 作用：底部导航栏自定义样式
│       │                                   # 更新时机：修改Tab栏样式、添加动画时
│       │
│       ├── SafeContainer.jsx               # 安全区域容器
│       │                                   # 作用：处理iOS刘海屏、底部安全区域
│       │                                   # 更新时机：一般无需修改
│       │
│       └── KeyboardAvoiding.jsx            # 键盘避让容器
│                                           # 作用：输入时自动调整布局避免键盘遮挡
│                                           # 更新时机：一般无需修改
│
├── constants/                              # 常量定义目录
│   ├── colors.js                           # 颜色常量
│   │                                       # 作用：定义所有颜色值（主色/辅色/灰阶/渐变等）
│   │                                       # 更新时机：修改品牌色、添加新颜色时
│   │                                       # 内容：primary, secondary, success, warning, error,
│   │                                       #       gray scale, text colors, gradients
│   │
│   ├── categories.js                       # 目标分类常量
│   │                                       # 作用：定义所有目标分类（ID/名称/图标/颜色）
│   │                                       # 更新时机：添加/修改目标分类时
│   │                                       # 内容：健康、学习、工作、生活、社交、财务、心灵、创意
│   │
│   ├── companions.js                       # AI教练常量
│   │                                       # 作用：定义所有16个MBTI教练的完整信息
│   │                                       # 更新时机：添加新教练、修改教练人设时
│   │                                       # 内容：id, name, mbtiType, avatar, personality,
│   │                                       #       coachingStyle, strengths, quote
│   │
│   └── config.js                           # 应用配置常量
│                                           # 作用：API地址、分页大小、超时时间等配置
│                                           # 更新时机：修改配置参数时
│                                           # 内容：API_BASE_URL, PAGE_SIZE, TIMEOUT,
│                                           #       STORAGE_KEYS, APP_CONFIG
│   └── goals.js                           # goals常量
│                                           # 作用：API地址、分页大小、超时时间等配置
│                                           # 更新时机：修改配置参数时
│                                           # 内容：API_BASE_URL, PAGE_SIZE, TIMEOUT,
│                                           #       STORAGE_KEYS, APP_CONFIG
├── hooks/                                  # 自定义React Hooks目录
│   ├── index.js                            # 统一导出文件
│   │
│   ├── useAuth.js                          # 认证状态Hook
│   │                                       # 作用：管理登录状态、用户信息、登录/登出操作
│   │                                       # 更新时机：修改认证逻辑、添加新认证方式时
│   │                                       # 返回：user, isAuthenticated, login, logout,
│   │                                       #       register, updateUser, loading
│   │
│   ├── useGoals.js                         # 目标数据Hook
│   │                                       # 作用：目标的CRUD操作、筛选、排序
│   │                                       # 更新时机：添加目标相关功能时
│   │                                       # 返回：goals, addGoal, updateGoal, deleteGoal,
│   │                                       #       getGoalById, filterByCategory, loading
│   │
│   ├── useCheckin.js                       # 打卡操作Hook
│   │                                       # 作用：执行打卡、获取打卡记录、撤销打卡
│   │                                       # 更新时机：修改打卡逻辑时
│   │                                       # 返回：checkin, undoCheckin, getCheckinHistory,
│   │                                       #       getTodayCheckins, loading
│   │
│   ├── useCompanion.js                     # AI教练Hook
│   │                                       # 作用：当前教练信息、切换教练、获取教练列表
│   │                                       # 更新时机：修改教练相关功能时
│   │                                       # 返回：currentCompanion, setCompanion,
│   │                                       #       getAllCompanions, loading
│   │
│   ├── useChat.js                          # 对话功能Hook
│   │                                       # 作用：发送消息、获取历史消息、流式响应处理
│   │                                       # 更新时机：优化对话功能时
│   │                                       # 返回：messages, sendMessage, clearHistory,
│   │                                       #       isTyping, loading
│   │
│   ├── useStats.js                         # 统计数据Hook
│   │                                       # 作用：获取各类统计数据（完成率/连续天数/趋势等）
│   │                                       # 更新时机：添加新统计指标时
│   │                                       # 返回：weeklyStats, monthlyStats, overallStats,
│   │                                       #       streakDays, loading
│   │
│   ├── useSettings.js                      # 用户设置Hook
│   │                                       # 作用：读取/更新用户偏好设置
│   │                                       # 更新时机：添加新设置项时
│   │                                       # 返回：settings, updateSettings, resetSettings, loading
│   │
│   └── useNotifications.js                 # 通知管理Hook
│                                           # 作用：推送权限、本地通知调度、通知处理
│                                           # 更新时机：修改通知逻辑时
│                                           # 返回：hasPermission, requestPermission,
│                                           #       scheduleNotification, cancelNotification
│
├── services/                               # API服务层目录
│   ├── index.js                            # 统一导出文件
│   │
│   ├── api.js                              # API基础配置
│   │                                       # 作用：Axios实例配置（拦截器/超时/错误处理）
│   │                                       # 更新时机：修改请求配置、添加全局处理时
│   │                                       # 内容：创建axios实例、请求拦截器（添加token）、
│   │                                       #       响应拦截器（统一错误处理）
│   │
│   ├── authService.js                      # 认证API服务
│   │                                       # 作用：登录/注册/登出/密码重置等API调用
│   │                                       # 更新时机：添加新认证接口时
│   │                                       # 方法：login, register, logout, sendResetCode,
│   │                                       #       verifyResetCode, resetPassword
│   │
│   ├── goalService.js                      # 目标API服务
│   │                                       # 作用：目标的增删改查API调用
│   │                                       # 更新时机：添加新目标接口时
│   │                                       # 方法：getGoals, getGoalById, createGoal,
│   │                                       #       updateGoal, deleteGoal, archiveGoal
│   │
│   ├── checkinService.js                   # 打卡API服务
│   │                                       # 作用：打卡记录的API调用
│   │                                       # 更新时机：添加新打卡接口时
│   │                                       # 方法：checkin, undoCheckin, getCheckinHistory,
│   │                                       #       getCheckinsByDate, getCheckinsByGoal
│   │
│   ├── chatService.js                      # 对话API服务
│   │                                       # 作用：AI对话的API调用（支持流式响应）
│   │                                       # 更新时机：优化对话接口时
│   │                                       # 方法：sendMessage, getHistory, clearHistory,
│   │                                       #       streamMessage
│   │
│   ├── statsService.js                     # 统计API服务
│   │                                       # 作用：统计数据的API调用
│   │                                       # 更新时机：添加新统计接口时
│   │                                       # 方法：getWeeklyStats, getMonthlyStats,
│   │                                       #       getOverallStats, getStreakInfo
│   │
│   ├── userService.js                      # 用户API服务
│   │                                       # 作用：用户信息的API调用
│   │                                       # 更新时机：添加新用户接口时
│   │                                       # 方法：getProfile, updateProfile, uploadAvatar,
│   │                                       #       updateSettings, deleteAccount
│   │
│   └── notificationService.js              # 通知API服务
│                                           # 作用：远程通知相关API调用
│                                           # 更新时机：添加新通知接口时
│                                           # 方法：registerPushToken, updatePreferences,
│                                           #       getNotificationHistory
│
├── stores/                                 # 状态管理目录（Zustand）
│   ├── index.js                            # 统一导出文件
│   │
│   ├── authStore.js                        # 认证状态Store
│   │                                       # 作用：全局认证状态管理（用户信息/token）
│   │                                       # 更新时机：修改认证状态结构时
│   │                                       # 状态：user, token, isAuthenticated
│   │                                       # 方法：setUser, setToken, clear
│   │
│   ├── goalStore.js                        # 目标状态Store
│   │                                       # 作用：目标列表的全局状态管理
│   │                                       # 更新时机：修改目标状态结构时
│   │                                       # 状态：goals, selectedGoal, filters
│   │                                       # 方法：setGoals, addGoal, updateGoal, removeGoal
│   │
│   ├── companionStore.js                   # 教练状态Store
│   │                                       # 作用：当前教练的全局状态管理
│   │                                       # 更新时机：修改教练状态结构时
│   │                                       # 状态：currentCompanion, chatHistory
│   │                                       # 方法：setCompanion, addMessage, clearChat
│   │
│   └── settingsStore.js                    # 设置状态Store
│                                           # 作用：用户设置的全局状态管理（带持久化）
│                                           # 更新时机：添加新设置项时
│                                           # 状态：theme, notifications, language, etc.
│                                           # 方法：updateSetting, resetSettings
│
├── utils/                                  # 工具函数目录
│   ├── index.js                            # 统一导出文件
│   │
│   ├── storage.js                          # 本地存储工具
│   │                                       # 作用：AsyncStorage的封装（支持JSON自动解析）
│   │                                       # 更新时机：一般无需修改
│   │                                       # 方法：getItem, setItem, removeItem, clear
│   │
│   ├── date.js                             # 日期处理工具
│   │                                       # 作用：日期格式化、计算、比较等
│   │                                       # 更新时机：添加新日期处理函数时
│   │                                       # 方法：formatDate, formatTime, isToday, isSameDay,
│   │                                       #       getDaysBetween, getWeekDates, getMonthDates
│   │
│   ├── validation.js                       # 表单验证工具
│   │                                       # 作用：输入验证函数（邮箱/密码/必填等）
│   │                                       # 更新时机：添加新验证规则时
│   │                                       # 方法：validateEmail, validatePassword,
│   │                                       #       validateRequired, validatePhone
│   │
│   ├── format.js                           # 格式化工具
│   │                                       # 作用：数字、百分比、时长等格式化
│   │                                       # 更新时机：添加新格式化函数时
│   │                                       # 方法：formatNumber, formatPercent,
│   │                                       #       formatDuration, formatStreak
│   │
│   └── helpers.js                          # 通用辅助函数
│                                           # 作用：各种小工具函数
│                                           # 更新时机：添加新工具函数时
│                                           # 方法：debounce, throttle, generateId,
│                                           #       groupBy, sortBy, sleep
│
├── contexts/                               # React Context目录
│   ├── AuthContext.js                      # 认证Context
│   │                                       # 作用：提供全局认证状态（与hooks/useAuth配合）
│   │                                       # 更新时机：修改认证状态传递方式时
│   │
│   ├── ThemeContext.js                     # 主题Context
│   │                                       # 作用：提供主题切换功能（深色/浅色）
│   │                                       # 更新时机：修改主题系统时
│   │
│   └── CompanionContext.js                 # 教练Context
│                                           # 作用：提供当前教练信息的全局访问
│                                           # 更新时机：修改教练状态传递方式时
│
├── assets/                                 # 静态资源目录
│   ├── images/                             # 图片资源
│   │   ├── logo.png                        # 应用Logo
│   │   ├── welcome/                        # 欢迎页图片
│   │   │   ├── slide1.png
│   │   │   ├── slide2.png
│   │   │   └── slide3.png
│   │   ├── empty/                          # 空状态插图
│   │   │   ├── no-goals.png
│   │   │   ├── no-data.png
│   │   │   └── no-messages.png
│   │   └── companions/                     # 教练头像
│   │       ├── intj.png
│   │       ├── intp.png
│   │       └── ... (16个MBTI类型)
│   │
│   ├── fonts/                              # 字体文件
│   │   ├── Inter-Regular.ttf
│   │   ├── Inter-Medium.ttf
│   │   ├── Inter-SemiBold.ttf
│   │   └── Inter-Bold.ttf
│   │
│   └── animations/                         # Lottie动画文件
│       ├── loading.json                    # 加载动画
│       ├── success.json                    # 成功动画
│       ├── celebration.json                # 庆祝动画（连续打卡等）
│       └── empty.json                      # 空状态动画
│
├── app.json                                # Expo配置文件
│                                           # 作用：应用名称、图标、启动屏、权限等配置
│                                           # 更新时机：修改应用配置、添加新权限时
│                                           # 内容：name, slug, version, icon, splash,
│                                           #       ios config, android config, plugins
│
├── babel.config.js                         # Babel配置
│                                           # 作用：JavaScript编译配置
│                                           # 更新时机：添加新Babel插件时
│
├── metro.config.js                         # Metro打包配置
│                                           # 作用：React Native打包器配置
│                                           # 更新时机：修改打包配置时
│
├── package.json                            # 项目依赖配置
│                                           # 作用：依赖包、脚本命令、项目信息
│                                           # 更新时机：添加/更新依赖包时
│
├── tsconfig.json                           # TypeScript配置（如使用TS）
│                                           # 作用：TypeScript编译选项
│                                           # 更新时机：修改TS配置时
│
├── .env                                    # 环境变量（开发环境）
│                                           # 作用：API地址等敏感配置
│                                           # 更新时机：修改环境配置时
│                                           # 内容：API_URL, AI_API_KEY等
│
├── .env.production                         # 环境变量（生产环境）
│                                           # 作用：生产环境的配置
│                                           # 更新时机：发布前检查
│
├── .gitignore                              # Git忽略配置
│                                           # 作用：指定不纳入版本控制的文件
│                                           # 更新时机：添加新的忽略规则时
│
└── README.md                               # 项目说明文档
                                            # 作用：项目介绍、启动指南、开发规范
                                            # 更新时机：项目变更时同步更新
```

