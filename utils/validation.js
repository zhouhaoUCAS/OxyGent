// 邮箱验证
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// 手机号验证（中国）
export const isValidPhone = (phone) => {
  const regex = /^1[3-9]\d{9}$/;
  return regex.test(phone.replace(/\s/g, ''));
};

// 密码强度验证
export const validatePassword = (password) => {
  const result = {
    isValid: false,
    strength: 0, // 0-4
    errors: [],
  };
  
  if (!password) {
    result.errors.push('请输入密码');
    return result;
  }
  
  if (password.length < 8) {
    result.errors.push('密码至少需要 8 个字符');
  } else {
    result.strength++;
  }
  
  if (!/[a-z]/.test(password)) {
    result.errors.push('需要包含小写字母');
  } else {
    result.strength++;
  }
  
  if (!/[A-Z]/.test(password)) {
    result.errors.push('需要包含大写字母');
  } else {
    result.strength++;
  }
  
  if (!/\d/.test(password)) {
    result.errors.push('需要包含数字');
  } else {
    result.strength++;
  }
  
  result.isValid = result.errors.length === 0;
  return result;
};

// 获取密码强度描述
export const getPasswordStrengthLabel = (strength) => {
  const labels = ['弱', '较弱', '中等', '较强', '强'];
  return labels[strength] || '弱';
};

// 用户名验证
export const isValidUsername = (username) => {
  // 2-20 个字符，支持中文、字母、数字、下划线
  const regex = /^[\u4e00-\u9fa5a-zA-Z0-9_]{2,20}$/;
  return regex.test(username);
};

// 目标名称验证
export const validateGoalName = (name) => {
  const errors = [];
  
  if (!name || name.trim().length === 0) {
    errors.push('请输入目标名称');
  } else if (name.length < 2) {
    errors.push('目标名称至少需要 2 个字符');
  } else if (name.length > 50) {
    errors.push('目标名称不能超过 50 个字符');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

// 验证码验证
export const isValidVerificationCode = (code) => {
  const regex = /^\d{6}$/;
  return regex.test(code);
};

// URL 验证
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// 表单验证辅助函数
export const validateForm = (data, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const value = data[field];
    const fieldRules = rules[field];
    
    if (fieldRules.required && (!value || value.toString().trim() === '')) {
      errors[field] = fieldRules.message || `${field} 是必填项`;
      return;
    }
    
    if (fieldRules.minLength && value && value.length < fieldRules.minLength) {
      errors[field] = `至少需要 ${fieldRules.minLength} 个字符`;
      return;
    }
    
    if (fieldRules.maxLength && value && value.length > fieldRules.maxLength) {
      errors[field] = `不能超过 ${fieldRules.maxLength} 个字符`;
      return;
    }
    
    if (fieldRules.pattern && value && !fieldRules.pattern.test(value)) {
      errors[field] = fieldRules.message || '格式不正确';
      return;
    }
    
    if (fieldRules.custom && value) {
      const customError = fieldRules.custom(value, data);
      if (customError) {
        errors[field] = customError;
      }
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};