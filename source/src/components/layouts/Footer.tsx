import { Link } from 'react-router-dom';
import { Watch, Mail, Github, MessageCircle } from 'lucide-react';
import { navItems } from './Header';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-border/60 bg-background/60">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="min-w-0 md:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <span className="neu-sm flex h-10 w-10 items-center justify-center rounded-2xl text-primary">
              <Watch className="h-5 w-5" />
            </span>
            <span className="text-base font-bold text-foreground">快对AI · Lignum工作室</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            快对AI 是 Lignum工作室 出品的同步器，用于向小米手环同步与安装「小米手环快对AI应用」，
            目前支持安卓（Android）平台，让快应用一键触达你的腕上设备。
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">快速导航</h3>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">联系我们</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span className="break-all">Lignumwork.163.com</span>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 shrink-0 text-primary" />
              <span>工作日 9:00 – 18:00</span>
            </li>
            <li className="flex items-center gap-2">
              <Github className="h-4 w-4 shrink-0 text-primary" />
              <span>开源社区 · GitHub</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 text-center text-xs text-muted-foreground md:px-6">
          © {new Date().getFullYear()} Lignum工作室 · 快对AI · 本站为演示项目，与小米官方无关
        </div>
      </div>
    </footer>
  );
};

export default Footer;
