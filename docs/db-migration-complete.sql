# 数据库迁移脚本 - 完整版

## 说明
在 Supabase Dashboard 的 SQL Editor 中按顺序执行以下所有 SQL 语句。

---

## 1. 为 profiles 表添加缺失的字段

```sql
-- 添加个人资料相关字段
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS bio TEXT;

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS gender TEXT;

ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS birthday DATE;

-- 添加注释
COMMENT ON COLUMN profiles.bio IS '个人简介';
COMMENT ON COLUMN profiles.gender IS '性别: male, female, other';
COMMENT ON COLUMN profiles.birthday IS '出生日期';
```

---

## 2. 创建对话和消息表

```sql
-- 对话表
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  companion_id TEXT NOT NULL,
  title TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 消息表
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引以提升查询性能
CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_conversations_updated_at ON conversations(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);

-- 添加注释
COMMENT ON TABLE conversations IS 'AI 教练对话记录';
COMMENT ON TABLE messages IS 'AI 教练消息记录';
COMMENT ON COLUMN conversations.companion_id IS '教练 ID (MBTI 类型)';
COMMENT ON COLUMN messages.role IS '消息角色: user 或 assistant';
```

---

## 3. 验证迁移

执行以下查询验证所有表和字段是否创建成功：

```sql
-- 检查 profiles 表结构
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'profiles'
ORDER BY ordinal_position;

-- 检查 conversations 表是否存在
SELECT EXISTS (
  SELECT FROM information_schema.tables
  WHERE table_schema = 'public'
  AND table_name = 'conversations'
);

-- 检查 messages 表是否存在
SELECT EXISTS (
  SELECT FROM information_schema.tables
  WHERE table_schema = 'public'
  AND table_name = 'messages'
);
```

---

## 预期结果

### profiles 表应包含以下字段：
- id (UUID)
- email (TEXT)
- name (TEXT) - 对应前端的 nickname
- avatar_url (TEXT) - 对应前端的 avatar
- mbti_type (TEXT)
- companion_id (TEXT)
- total_points (INTEGER)
- current_level (INTEGER)
- onboarding_completed (BOOLEAN)
- **bio (TEXT)** ← 新增
- **gender (TEXT)** ← 新增
- **birthday (DATE)** ← 新增
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### conversations 表（新表）
- id (UUID)
- user_id (UUID)
- companion_id (TEXT)
- title (TEXT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### messages 表（新表）
- id (UUID)
- conversation_id (UUID)
- role (TEXT)
- content (TEXT)
- created_at (TIMESTAMP)

---

## 执行顺序

1. **打开 Supabase Dashboard**
   - 访问: https://app.supabase.com/
   - 选择你的项目

2. **打开 SQL Editor**
   - 左侧菜单点击 "SQL Editor"
   - 点击 "New query"

3. **执行迁移脚本**
   - 复制本文档中的 SQL 语句
   - 粘贴到 SQL Editor
   - 点击 "Run" 按钮执行

4. **验证结果**
   - 执行验证查询确认所有更改已生效
   - 检查是否有错误信息

---

## 注意事项

- ✅ 所有 SQL 语句都使用 `IF NOT EXISTS` 或 `IF EXISTS`，可以安全重复执行
- ✅ 外键约束已配置 `ON DELETE CASCADE`，删除用户时会自动清理关联数据
- ✅ 索引已创建，确保查询性能
- ⚠️ 如果表已存在且有数据，新增字段会默认为 NULL

---

## 回滚脚本（如需撤销更改）

```sql
-- 删除新增的列（谨慎使用！）
ALTER TABLE profiles DROP COLUMN IF EXISTS bio;
ALTER TABLE profiles DROP COLUMN IF EXISTS gender;
ALTER TABLE profiles DROP COLUMN IF EXISTS birthday;

-- 删除表（谨慎使用！会删除所有数据）
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS conversations CASCADE;
```
