import { useState } from 'react';
import { Mail, Clock, Github, Send, Loader2, Heart, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import PageMeta from '@/components/common/PageMeta';
import SectionHeading from '@/components/common/SectionHeading';
import { submitFeedback } from '@/lib/api';

const contacts = [
  { icon: Mail, label: '邮箱', value: 'Lignumwork.163.com' },
  { icon: Clock, label: '工作时间', value: '工作日 9:00 – 18:00' },
  { icon: Github, label: '开源社区', value: 'GitHub · KuaiduiAI' },
];

const About = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      toast.error('请填写反馈内容后再提交');
      return;
    }
    setSubmitting(true);
    const { error } = await submitFeedback({
      contact_name: name,
      contact_info: contact,
      content,
    });
    setSubmitting(false);

    if (error) {
      toast.error('提交失败，请稍后重试');
      return;
    }
    toast.success('反馈已提交，感谢你的支持！');
    setName('');
    setContact('');
    setContent('');
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <PageMeta
        title="关于我们 · 快对AI"
        description="了解 Lignum工作室 与快对AI，并通过反馈入口与我们联系。"
      />

      <SectionHeading
        eyebrow="关于我们"
        title="让快应用触达腕上每一刻"
        description="我们是 Lignum工作室，专注于为小米手环用户打造简单可靠的快应用同步工具「快对AI」，让丰富的应用生态出现在你的手腕上。"
      />

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {contacts.map((c) => (
          <div
            key={c.label}
            className="neu-card flex h-full flex-col items-center gap-3 rounded-3xl p-6 text-center"
          >
            <span className="neu-sm flex h-12 w-12 items-center justify-center rounded-2xl text-primary">
              <c.icon className="h-6 w-6" />
            </span>
            <p className="text-sm font-semibold text-foreground">{c.label}</p>
            <p className="text-pretty text-sm text-muted-foreground">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="neu-card flex flex-col gap-4 rounded-3xl p-6 md:p-8">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">我们的理念</h3>
          </div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            快应用让手环不再只是看时间，而是承载消息、健康、支付等丰富场景。
            快对AI 存在的意义，是把这些能力以最低门槛交付到每一位用户手中。
          </p>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            我们坚持工具应当轻量、稳定，并把用户的隐私放在首位——
            所有同步操作都在本机完成，不收集你的个人数据。
          </p>
        </div>

        <div className="neu-card rounded-3xl p-6 md:p-8">
          <h3 className="text-lg font-semibold text-foreground">给我们留言</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            遇到问题或有建议？欢迎填写下方反馈，我们会尽快回复。
          </p>
          <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="fb-name">昵称（选填）</Label>
                <Input
                  id="fb-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="怎么称呼你"
                  className="neu-input"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="fb-contact">联系方式（选填）</Label>
                <Input
                  id="fb-contact"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="邮箱或手机号"
                  className="neu-input"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="fb-content">反馈内容</Label>
              <Textarea
                id="fb-content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="请描述你遇到的问题或建议…"
                rows={4}
                className="neu-input resize-none"
              />
            </div>
            <Button
              type="submit"
              disabled={submitting}
              className="h-11 rounded-full shadow-card transition-all duration-300 hover:-translate-y-0.5"
            >
              {submitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              提交反馈
            </Button>
          </form>
        </div>
      </div>

      <div className="neu-card mt-6 flex items-center justify-center gap-2 rounded-3xl p-5 text-center text-sm text-muted-foreground">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
        你的反馈将被妥善保存，仅用于产品改进与问题排查。
      </div>
    </div>
  );
};

export default About;
