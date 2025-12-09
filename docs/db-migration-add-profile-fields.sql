-- 为 profiles 表添加缺失的字段
-- 在 Supabase Dashboard 的 SQL Editor 中执行此脚本

-- 添加 bio 字段（个人简介）
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS bio TEXT;

-- 添加 gender 字段（性别）
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS gender TEXT;

-- 添加 birthday 字段（出生日期）
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS birthday DATE;

-- 添加注释
COMMENT ON COLUMN profiles.bio IS '个人简介';
COMMENT ON COLUMN profiles.gender IS '性别: male, female, other';
COMMENT ON COLUMN profiles.birthday IS '出生日期';
