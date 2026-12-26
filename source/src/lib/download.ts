import type { DownloadRow } from '@/types/types';

/**
 * 触发下载：若存在安装包地址（http 链接或站内静态路径）则下载该文件；
 * 否则生成一个占位说明文件，用于演示下载流程。
 */
export function triggerDownload(item: DownloadRow) {
  if (item.download_url) {
    const a = document.createElement('a');
    // 数据库中的站内下载地址以根路径保存（如 /kuaidui-ai.apk），
    // 在 GitHub Pages 项目站点下需要加上 /<repo>/ 前缀。
    const isRootRelative = item.download_url.startsWith('/') && !item.download_url.startsWith('//');
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    a.href = isRootRelative ? `${base}${item.download_url}` : item.download_url;
    if (/^https?:\/\//.test(item.download_url)) {
      a.target = '_blank';
      a.rel = 'noopener,noreferrer';
    } else {
      const filename = item.download_url.split('/').pop() || 'kuaidui-ai.apk';
      a.download = filename;
    }
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }

  const osLabel = item.platform === 'windows' ? 'Windows' : item.platform === 'macos' ? 'macOS' : 'Android';
  const ext = item.platform === 'android' ? 'apk' : item.platform === 'windows' ? 'exe' : 'dmg';
  const filename = `KuaiduiAI-Setup-${item.version}-${osLabel}.${ext}`;
  const content = [
    '快对AI 同步器 · 安装包占位文件',
    '========================================',
    '',
    `版本：v${item.version}`,
    `平台：${osLabel}`,
    `大小：${item.file_size}`,
    `系统要求：${item.requirements}`,
    '',
    '这是一个演示用的占位文件，正式安装包请以官网下载中心为准。',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
