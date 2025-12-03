/**
 * 组件导出文件
 * 
 * 统一导出所有可复用的 UI 组件
 */

// 基础组件
export { Button } from './common/Button';
export { Input } from './common/Input';
export { Card } from './common/Card';
export { Avatar } from './common/Avatar';
export { Loading } from './common/Loading';
export { EmptyState } from './common/EmptyState';
export { Modal } from './common/Modal';
export { ProgressBar } from './common/ProgressBar';

// 目标相关组件
export { GoalCard } from './goals/GoalCard';
// export { GoalList } from './goals/GoalList';
// export { GoalProgress } from './goals/GoalProgress';
// export { GoalForm } from './goals/GoalForm';
export { CheckInButton } from './goals/CheckInButton';
export { StreakBadge } from './goals/StreakBadge';
// export { CategoryPicker } from './goals/CategoryPicker';

// 聊天相关组件
export { ChatBubble } from './chat/ChatBubble';
export { ChatInput } from './chat/ChatInput';
// export { ChatList } from './chat/ChatList';
export { TypingIndicator } from './chat/TypingIndicator';

// 教练相关组件
export { CompanionCard } from './companion/CompanionCard';
// export { CompanionAvatar } from './companion/CompanionAvatar';
// export { CompanionPicker } from './companion/CompanionPicker';

// 统计相关组件
export { StatsCard } from './stats/StatsCard';
// export { WeeklyChart } from './stats/WeeklyChart';
// export { CalendarHeatmap } from './stats/CalendarHeatmap';

// 布局组件
export { SafeAreaContainer } from './layout/SafeAreaContainer';
// export { KeyboardAvoidingContainer } from './layout/KeyboardAvoidingContainer';
export { Header } from './layout/Header';
