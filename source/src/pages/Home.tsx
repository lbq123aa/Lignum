import { Link } from 'react-router-dom';
import {
  Download,
  BookOpen,
  ScanSearch,
  Bluetooth,
  Watch,
  ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageMeta from '@/components/common/PageMeta';
import SectionHeading from '@/components/common/SectionHeading';

const features = [
  {
    icon: BookOpen,
    title: '教辅资源同步',
    desc: '将教辅资源一键同步到小米手环，学习内容随身带，难题一抬手就有答案。',
  },
  {
    icon: ScanSearch,
    title: '腕上快对AI',
    desc: '适配「腕上快对」等学习类快应用，支持 ISBN 查书、快问 AI 查答案。',
  },
  {
    icon: Bluetooth,
    title: '稳定连接',
    desc: '优化的蓝牙通信协议，连接更稳定，同步成功率更高。',
  },
  {
    icon: Watch,
    title: '多型号适配',
    desc: '支持小米手环 10 / 9 Pro、REDMI Watch 等多款设备。',
  },
];

const devices = [
  '小米手环 10',
  '小米手环 9',
  '小米手环 9 Pro',
  '小米手环 10 Pro',
  'REDMI Watch 6',
  'REDMI Watch 5',
];

const Home = () => {
  return (
    <div className="w-full">
      <PageMeta
        title="快对AI · Lignum工作室 | 小米手环同步器下载"
        description="快对AI 是 Lignum工作室 出品的同步器，向小米手环一键同步与安装「小米手环快对AI应用」，支持安卓平台。"
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-16 text-center md:px-6 md:py-24">
          <span className="neu-pill text-xs font-semibold text-primary">
            Lignum工作室 · 快对AI
          </span>
          <h1 className="text-balance text-3xl font-bold leading-tight text-foreground md:text-5xl">
            用快对AI，把教辅资源
            <span className="gradient-text">同步到小米手环</span>
          </h1>
          <p className="max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
            快对AI 是 Lignum工作室 出品的同步器，帮助你把教辅资源一键同步到小米手环。
            操作简单、连接稳定，让学习内容出现在你的腕上。
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-full px-7 text-base shadow-card transition-all duration-300 hover:-translate-y-0.5"
            >
              <Link to="/downloads">
                <Download className="mr-2 h-5 w-5" />
                下载安卓版
              </Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="neu-flat h-12 rounded-full border-0 px-7 text-base font-semibold"
            >
              <Link to="/tutorial">
                查看使用教程
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <span className="neu-pill text-xs">Android 安卓</span>
            <span className="neu-pill text-xs">APK 直装</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <SectionHeading
          eyebrow="功能亮点"
          title="为教辅资源同步而生"
          description="快对AI 专注于把教辅资源同步到小米手环，让学习内容出现在你的腕上。"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="neu-card neu-card-hover flex h-full flex-col gap-4 rounded-3xl p-6"
            >
              <span className="neu-sm flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported devices */}
      <section className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="neu-card rounded-3xl p-6 md:p-10">
          <SectionHeading
            eyebrow="适用设备"
            title="已适配的手环型号"
            description="以下型号均已适配，连接后即可同步教辅资源到手环。"
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {devices.map((d) => (
              <div
                key={d}
                className="neu-flat flex items-center gap-3 rounded-2xl px-4 py-3"
              >
                <Watch className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-foreground">{d}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / software characteristics removed */}

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-6">
        <div className="neu-card flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 p-8 text-center md:p-12">
          <h2 className="text-balance text-2xl font-bold text-foreground md:text-3xl">
            准备好把教辅资源戴上手腕了吗？
          </h2>
          <p className="max-w-prose text-pretty text-sm text-muted-foreground md:text-base">
            立即下载快对AI 安卓版，几分钟即可完成第一次同步。
          </p>
          <Button
            asChild
            className="h-12 rounded-full px-8 text-base shadow-card transition-all duration-300 hover:-translate-y-0.5"
          >
            <Link to="/downloads">
              <Download className="mr-2 h-5 w-5" />
              前往下载中心
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
