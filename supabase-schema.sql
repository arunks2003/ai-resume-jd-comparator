-- Run this in Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

-- Users table: tracks Clerk users and their roles
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_id TEXT UNIQUE NOT NULL,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Usage table: tracks each analysis performed
CREATE TABLE IF NOT EXISTS usage (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_user_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  ats_score INT
);

-- Indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_users_clerk_id ON users(clerk_id);
CREATE INDEX IF NOT EXISTS idx_usage_user_id ON usage(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_usage_created_at ON usage(created_at);

-- To make yourself admin, run:
-- UPDATE users SET role = 'admin' WHERE clerk_id = 'your_clerk_user_id_here';
