-- 改为仅提供安卓 APK 下载，指向站点静态安装包文件
delete from public.downloads;

insert into public.downloads (platform, version, file_size, updated_at, requirements, download_url, is_latest, release_notes) values
('android', '1.0.0', '5.7 MB', now(), 'Android 7.0 及以上', '/kuaidui-ai.apk', true, '快对AI 首个安卓版本发布：支持向小米手环同步「小米手环快对AI应用」，一键安装、连接稳定。');
