import { CheckCircle2, MousePointerClick, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PageMeta from '@/components/common/PageMeta';
import SectionHeading from '@/components/common/SectionHeading';

interface Step {
  title: string;
  desc: string;
  image: string;
  alt: string;
}

const steps: Step[] = [
  {
    title: '打开 Ning’s Club',
    desc: '在手机桌面找到并打开「Ning’s Club」应用，作为教辅资源的入口。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122512_edit_29715770355120.jpg',
    alt: '在手机桌面打开 Ning’s Club 应用',
  },
  {
    title: '找到腕上快对AI',
    desc: '在应用列表中找到「腕上快对AI」并点击进入详情页。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122524_edit_29759035333437.jpg',
    alt: '在应用列表中找到腕上快对AI',
  },
  {
    title: '点击购买',
    desc: '进入详情页后，点击「立即购买激活码」进入下单页面。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122526_edit_29793896297694.jpg',
    alt: '点击立即购买激活码',
  },
  {
    title: '完成付款',
    desc: '选择你的手环型号规格并完成付款，设备码（6 位数字）可随意填写一个。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_124605_10.jpg',
    alt: '选择手环型号规格并完成付款',
  },
  {
    title: '进入「我的」页面',
    desc: '在快对AI 底部导航栏点击「我的」，进入账号登录页面。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122543_edit_29874338553705.jpg',
    alt: '点击底部导航栏的我的进入账号页面',
  },
  {
    title: '输入 Ning Club 邮箱账号',
    desc: '在「CMT 用户名 / 邮箱」输入框中，填写你的 Ning Club 邮箱账号。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122600_edit_29935140438578.jpg',
    alt: '输入 Ning Club 的邮箱账号',
  },
  {
    title: '输入社区账号密码',
    desc: '在「密码」输入框中填写社区账号密码；如果没有账号，可点击「去注册 CMT 账号」先注册。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122616_edit_29988822187255.jpg',
    alt: '输入社区账号密码或去注册 CMT 账号',
  },
  {
    title: '打开小米运动',
    desc: '打开「小米运动」App，确认手环已使用同一账号绑定，保证互联身份与手环一致。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/Screenshot_20261212_122812_edit_30006128247561.jpg',
    alt: '打开小米运动确认手环绑定',
  },
  {
    title: '穿戴设备页点击同步',
    desc: '在小米运动「穿戴设备」页面，按需切换佩戴模式后点击「同步」，让手环数据与账号同步。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_131906_4.jpg',
    alt: '在小米运动穿戴设备页点击同步',
  },
  {
    title: '回到快对AI点击连接手环',
    desc: '回到快对AI 首页，点击「连接手环」开始蓝牙连接。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_131906_5.jpg',
    alt: '在快对AI 中点击连接手环',
  },
  {
    title: '连接成功，设备列表显示正常',
    desc: '连接成功后顶部显示「手环：已连接」，设备列表中能看到你的手环，说明连接全部正常。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_131906_2.jpg',
    alt: '连接成功设备列表显示正常',
  },
  {
    title: '手环端请求手机授权验证',
    desc: '手环屏幕会弹出「设备激活」并显示设备码，提示请求手机授权验证。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_131906_1.jpg',
    alt: '手环端请求手机授权验证',
  },
  {
    title: '手机点击授权并绑定',
    desc: '在手机弹出的「手环授权绑定」页面，确认设备码一致后点击「授权并绑定」，即可完成绑定并同步教辅资源。',
    image:
      'https://miaoda-conversation-file.cdn.bcebos.com/user-f5hf9yrgh1xc/app-gepfd1y59blt/20261212/md_20261212_131906_3.jpg',
    alt: '在手机点击授权并绑定',
  },
];

const Tutorial = () => {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 md:px-6 md:py-16">
      <PageMeta
        title="使用教程 · 快对AI"
        description="图文步骤教你获取快对AI、连接小米手环并同步教辅资源。"
      />

      <SectionHeading
        eyebrow="使用教程"
        title="跟着图片，几步搞定"
        description="按照下面的步骤，即可完成快对AI 的获取，并把教辅资源同步到你的小米手环。"
      />

      <div className="mt-10 flex flex-col gap-6">
        {steps.map((step, idx) => (
          <div
            key={step.title}
            className="neu-card grid items-center gap-6 rounded-3xl p-6 md:grid-cols-2 md:p-8"
          >
            <div className="flex min-w-0 items-center justify-center">
              <div className="neu-flat rounded-2xl p-2">
                <img
                  src={step.image}
                  alt={step.alt}
                  className="max-h-[360px] w-auto max-w-full rounded-xl object-contain md:max-h-[420px]"
                />
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-3">
              <span className="neu-sm flex h-10 w-10 items-center justify-center rounded-full text-base font-bold text-primary">
                {idx + 1}
              </span>
              <h3 className="text-balance text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="neu-card mt-12 flex flex-col items-center gap-3 rounded-3xl p-8 text-center">
        <span className="neu-sm flex h-12 w-12 items-center justify-center rounded-full text-success">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="text-balance text-xl font-semibold text-foreground">完成同步</h3>
        <p className="max-w-prose text-pretty text-sm text-muted-foreground md:text-base">
          按照以上步骤操作后，教辅资源即可同步到你的小米手环。
          如遇问题，可前往
          <span className="font-medium text-foreground"> 常见问题</span> 查看解决方案。
        </p>
        <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
          <MousePointerClick className="h-4 w-4 text-primary" />
          提示：同步过程中请保持手环与手机靠近。
        </div>
      </div>

      <div className="neu-card mt-6 flex flex-col items-center gap-4 rounded-3xl p-8 text-center">
        <span className="neu-sm flex h-12 w-12 items-center justify-center rounded-full text-primary">
          <PlayCircle className="h-6 w-6" />
        </span>
        <h3 className="text-balance text-xl font-semibold text-foreground">看图片还是不会？</h3>
        <p className="max-w-prose text-pretty text-sm text-muted-foreground md:text-base">
          如果看图片仍然不会使用，可以到官方 B 站观看视频教程，跟着视频一步步操作。
        </p>
        <Button asChild className="rounded-full shadow-card transition-all duration-300 hover:-translate-y-0.5">
          <a href="https://bili2233.cn/7nqAodc" target="_blank" rel="noopener,noreferrer">
            <PlayCircle className="mr-2 h-4 w-4" />
            前往 B 站观看视频教程
          </a>
        </Button>
      </div>
    </div>
  );
};

export default Tutorial;
