import { useEffect, useState } from 'react';
import { Smartphone, Download, HardDrive, CalendarDays, MonitorSmartphone, Loader2, ShieldCheck, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import PageMeta from '@/components/common/PageMeta';
import SectionHeading from '@/components/common/SectionHeading';
import { getDownloads } from '@/lib/api';
import { triggerDownload } from '@/lib/download';
import type { DownloadRow } from '@/types/types';

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso));

const Downloads = () => {
  const [items, setItems] = useState<DownloadRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getDownloads().then((data) => {
      if (active) {
        setItems(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const latest = items.find((i) => i.is_latest) ?? items[0];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <PageMeta
        title="下载中心 · 快对AI"
        description="下载快对AI 安卓 APK 安装包，向小米手环同步「小米手环快对AI应用」。"
      />

      <SectionHeading
        eyebrow="下载中心"
        title="下载快对AI 安卓版"
        description="快对AI 目前仅支持安卓（Android）平台。下载 APK 后在手机上直接安装即可开始同步。"
      />

      {loading ? (
        <Skeleton className="neu-flat mx-auto mt-10 h-72 w-full max-w-2xl rounded-3xl bg-muted" />
      ) : latest ? (
        <div className="mx-auto mt-10 w-full max-w-2xl">
          <div className="neu-card flex flex-col gap-6 rounded-3xl p-6 md:p-8">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-4">
                <span className="neu-sm flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-primary">
                  <Smartphone className="h-7 w-7" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xl font-bold text-foreground">快对AI v{latest.version}</p>
                  <p className="truncate text-xs text-muted-foreground">Android 安卓版 · APK</p>
                </div>
              </div>
              <Badge className="shrink-0 rounded-full bg-primary/15 text-primary hover:bg-primary/15">
                最新稳定版
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <HardDrive className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 truncate">{latest.file_size}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 truncate">{formatDate(latest.updated_at)}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MonitorSmartphone className="h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 truncate">{latest.requirements}</span>
              </div>
            </div>

            {latest.release_notes ? (
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {latest.release_notes}
              </p>
            ) : null}

            <Button
              onClick={() => triggerDownload(latest)}
              className="h-12 w-full rounded-full text-base shadow-card transition-all duration-300 hover:-translate-y-0.5"
            >
              <Download className="mr-2 h-5 w-5" />
              下载 APK 安装包
            </Button>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-success" />
              官方安装包 · 请放心安装
            </div>
          </div>
        </div>
      ) : (
        <div className="neu-card mx-auto mt-10 flex w-full max-w-2xl flex-col items-center gap-2 rounded-3xl p-10 text-center">
          <Download className="h-8 w-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">安装包准备中，敬请期待。</p>
        </div>
      )}

      <div className="neu-card mx-auto mt-10 flex w-full max-w-2xl items-start gap-3 rounded-3xl p-6">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <div className="text-pretty text-sm leading-relaxed text-muted-foreground">
          <p className="font-medium text-foreground">安卓安装提示</p>
          <p className="mt-1">
            下载完成后，点击 APK 文件即可开始安装；若手机提示「禁止安装未知来源应用」，
            请在系统设置中允许后重新点击安装。详细步骤请查看
            <span className="font-medium text-foreground"> 使用教程</span>。
          </p>
        </div>
      </div>
    </div>
  );
};

export default Downloads;
