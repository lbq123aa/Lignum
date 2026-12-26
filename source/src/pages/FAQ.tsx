import { Link } from 'react-router-dom';
import { HelpCircle, MessageCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import PageMeta from '@/components/common/PageMeta';
import SectionHeading from '@/components/common/SectionHeading';

const faqs = [
  {
    q: '连接手环失败怎么办？',
    a: '请确认手环已开机且蓝牙开启，并将手环靠近手机（建议 1 米以内）。关闭其他占用蓝牙的设备后，在快对AI 中重新点击“连接手环”。若仍失败，可尝试重启手环与手机蓝牙。',
  },
  {
    q: '我的手环型号不支持，怎么办？',
    a: '目前快对AI 支持首页“适用设备”列表中列出的小米手环系列型号。若你的型号暂不支持，可在“关于我们”页面提交反馈，我们会评估后续支持计划。',
  },
  {
    q: '安卓提示“禁止安装未知来源应用”？',
    a: '这是安卓系统的常规安全提示。请在系统设置中打开“允许安装未知来源应用”（或允许快对AI 安装未知应用），然后重新点击 APK 文件安装即可。',
  },
  {
    q: '同步快应用时进度卡住或失败？',
    a: '同步失败通常与蓝牙信号不稳定有关。请保持手环与手机靠近、避免遮挡，并确认手环电量充足。重新选择快应用再次同步即可。',
  },
  {
    q: '快对AI 会收集我的个人信息吗？',
    a: '快对AI 仅在你的手机本机完成快应用的连接与同步，不会上传你的个人数据。反馈表单提交的内容仅用于产品改进与问题排查。',
  },
  {
    q: '如何卸载快对AI？',
    a: '在安卓系统中长按快对AI 应用图标，选择“卸载”即可。卸载不会影响手环上已安装的快应用。',
  },
];

const FAQ = () => {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <PageMeta
        title="常见问题 · 快对AI"
        description="关于连接、同步、安装等常见问题的解答。"
      />

      <SectionHeading
        eyebrow="常见问题"
        title="你可能想知道的"
        description="汇总了使用同步器过程中最常见的疑问与解决办法。"
      />

      <Accordion type="single" collapsible className="mt-10 flex flex-col gap-3">
        {faqs.map((item, idx) => (
          <AccordionItem
            key={item.q}
            value={`faq-${idx}`}
            className="neu-card rounded-3xl px-5"
          >
            <AccordionTrigger className="gap-3 py-4 text-left text-base font-semibold text-foreground hover:no-underline">
              <span className="flex min-w-0 items-center gap-3">
                <HelpCircle className="h-5 w-5 shrink-0 text-primary" />
                <span className="min-w-0">{item.q}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-5 pl-8 text-sm leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="neu-card mt-10 flex flex-col items-center gap-4 rounded-3xl p-8 text-center">
        <span className="neu-sm flex h-12 w-12 items-center justify-center rounded-full text-primary">
          <MessageCircle className="h-6 w-6" />
        </span>
        <h3 className="text-balance text-xl font-semibold text-foreground">还有疑问？</h3>
        <p className="max-w-prose text-pretty text-sm text-muted-foreground md:text-base">
          没找到你想要的答案？欢迎通过反馈入口联系我们，我们会尽快回复。
        </p>
        <Button asChild className="rounded-full shadow-card transition-all duration-300 hover:-translate-y-0.5">
          <Link to="/about">提交反馈</Link>
        </Button>
      </div>
    </div>
  );
};

export default FAQ;
