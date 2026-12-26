-- 下载项表：按操作系统分类的同步器下载信息
create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  version text not null,
  file_size text not null,
  updated_at timestamptz not null default now(),
  requirements text not null,
  download_url text not null default '',
  is_latest boolean not null default false,
  release_notes text not null default '',
  created_at timestamptz not null default now()
);

-- 用户反馈表：关于我们页面的反馈入口
create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  contact_name text not null default '',
  contact_info text not null default '',
  content text not null,
  created_at timestamptz not null default now()
);

alter table public.downloads enable row level security;
alter table public.feedback enable row level security;

-- downloads：所有人可读，仅登录管理员可写
create policy "downloads_select_anon" on public.downloads for select to anon using (true);
create policy "downloads_select_auth" on public.downloads for select to authenticated using (true);
create policy "downloads_insert_auth" on public.downloads for insert to authenticated with check (true);
create policy "downloads_update_auth" on public.downloads for update to authenticated using (true) with check (true);
create policy "downloads_delete_auth" on public.downloads for delete to authenticated using (true);

-- feedback：任何人可提交，匿名不可读（数据私密），登录管理员可读写删
create policy "feedback_insert_anon" on public.feedback for insert to anon with check (true);
create policy "feedback_insert_auth" on public.feedback for insert to authenticated with check (true);
create policy "feedback_select_anon" on public.feedback for select to anon using (false);
create policy "feedback_select_auth" on public.feedback for select to authenticated using (true);
create policy "feedback_update_auth" on public.feedback for update to authenticated using (true) with check (true);
create policy "feedback_delete_auth" on public.feedback for delete to authenticated using (true);

-- 下载项种子数据
insert into public.downloads (platform, version, file_size, updated_at, requirements, download_url, is_latest, release_notes) values
('windows', '2.5.0', '18.6 MB', '2026-11-28 10:00:00+08', 'Windows 10 / 11（64 位）', '', true, '新增小米手环 8 Pro 支持；优化蓝牙连接稳定性；修复部分设备同步失败的问题。'),
('windows', '2.4.1', '18.2 MB', '2026-09-15 14:30:00+08', 'Windows 10 / 11（64 位）', '', false, '修复快应用列表加载缓慢的问题；优化批量安装性能。'),
('macos', '2.5.0', '21.3 MB', '2026-11-28 10:00:00+08', 'macOS 12 Monterey 及以上（支持 Apple Silicon）', '', true, '新增小米手环 8 Pro 支持；优化蓝牙连接稳定性；修复部分设备同步失败的问题。'),
('macos', '2.4.1', '20.8 MB', '2026-09-15 14:30:00+08', 'macOS 12 Monterey 及以上', '', false, '修复快应用列表加载缓慢的问题；优化批量安装性能。');
