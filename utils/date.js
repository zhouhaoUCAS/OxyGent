// 格式化数字（添加千位分隔符）
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0';
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

// 格式化百分比
export const formatPercent = (value, decimals = 0) => {
  if (value === null || value === undefined) return '0%';
  return `${(value * 100).toFixed(decimals)}%`;
};

// 格式化进度（如 3/10）
export const formatProgress = (current, total) => {
  return `${current}/${total}`;
};

// 截断文本
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

// 首字母大写
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// 格式化文件大小
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

// 格式化手机号（中国）
export const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 7)} ${cleaned.slice(7)}`;
  }
  return phone;
};

// 隐藏手机号中间四位
export const maskPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11) {
    return `${cleaned.slice(0, 3)}****${cleaned.slice(7)}`;
  }
  return phone;
};

// 隐藏邮箱
export const maskEmail = (email) => {
  if (!email) return '';
  const [localPart, domain] = email.split('@');
  if (!domain) return email;
  const maskedLocal = localPart.length > 2 
    ? `${localPart[0]}***${localPart[localPart.length - 1]}`
    : localPart;
  return `${maskedLocal}@${domain}`;
};

// 生成随机颜色
export const generateRandomColor = () => {
  const colors = [
    '#EF4444', '#F97316', '#F59E0B', '#10B981',
    '#3B82F6', '#6366F1', '#8B5CF6', '#EC4899',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

// 格式化连续天数
export const formatStreak = (days) => {
  if (days === 0) return '开始新的连续打卡';
  if (days === 1) return '已连续 1 天';
  if (days < 7) return `已连续 ${days} 天`;
  if (days < 30) return `已连续 ${Math.floor(days / 7)} 周 ${days % 7} 天`;
  return `已连续 ${days} 天 🔥`;
};

// 获取问候语
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 6) return '夜深了';
  if (hour < 9) return '早上好';
  if (hour < 12) return '上午好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  if (hour < 22) return '晚上好';
  return '夜深了';
};

// 获取激励语
export const getMotivationalMessage = () => {
  const messages = [
    '今天也要加油哦！',
    '每一步都在靠近目标。',
    '相信自己，你可以的！',
    '坚持就是胜利。',
    '你比想象中更强大。',
    '好的开始是成功的一半。',
    '今天的努力，明天的收获。',
    '保持热爱，奔赴山海。',
    '日拱一卒，功不唐捐。',
    '成功在于每天进步一点点。',
  ];
  return messages[Math.floor(Math.random() * messages.length)];
};

// 在组件内添加一个本地函数
export const formatDate = (date) => {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = days[date.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
};

// utils/date.js

// 获取当天开始时间（零点）
export const getStartOfDay = (date = new Date()) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

// 判断是否是今天
export const isToday = (date) => {
  const today = new Date();
  const targetDate = new Date(date);
  return (
    targetDate.getFullYear() === today.getFullYear() &&
    targetDate.getMonth() === today.getMonth() &&
    targetDate.getDate() === today.getDate()
  );
};

// 判断两个日期是否是同一天
export const isSameDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

// 添加天数
export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

// 减少天数
export const subDays = (date, days) => {
  return addDays(date, -days);
};

// 格式化日期为 YYYY-MM-DD
export const formatDateString = (date = new Date()) => {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 格式化日期为中文格式
export const formatDateChinese = (date) => {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const weekday = days[d.getDay()];
  return `${year}年${month}月${day}日 ${weekday}`;
};

// 获取两个日期之间的天数差
export const getDaysDiff = (date1, date2) => {
  const d1 = getStartOfDay(new Date(date1));
  const d2 = getStartOfDay(new Date(date2));
  const diffTime = Math.abs(d2 - d1);
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

// 判断日期是否在指定范围内
export const isDateInRange = (date, startDate, endDate) => {
  const d = new Date(date);
  const start = new Date(startDate);
  const end = new Date(endDate);
  return d >= start && d <= end;
};

// 获取本周的开始日期（周一）
export const getStartOfWeek = (date = new Date()) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

// 获取本月的开始日期
export const getStartOfMonth = (date = new Date()) => {
  const d = new Date(date);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
};