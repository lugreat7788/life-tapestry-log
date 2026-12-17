-- 微信 openid ↔ Supabase 用户 的映射表
-- 仅 edge function（service_role）读写；不开放给普通用户，故不加任何 policy（RLS 开启 + 无 policy = 默认拒绝）
create table if not exists public.wechat_bindings (
  openid     text primary key,
  user_id    uuid not null unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.wechat_bindings enable row level security;
