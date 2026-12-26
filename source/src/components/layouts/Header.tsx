import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Watch, Menu, Download } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export const navItems = [
  { name: '首页', path: '/' },
  { name: '下载中心', path: '/downloads' },
  { name: '使用教程', path: '/tutorial' },
  { name: '常见问题', path: '/faq' },
  { name: '关于我们', path: '/about' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="neu-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-primary">
            <Watch className="h-5 w-5" />
          </span>
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-base font-bold text-foreground">快对AI</span>
            <span className="truncate text-xs text-muted-foreground">Lignum工作室 · 小米手环同步器</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300',
                location.pathname === item.path
                  ? 'neu-pressed text-primary'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden shrink-0 rounded-full shadow-card transition-all duration-300 hover:-translate-y-0.5 md:inline-flex"
          >
            <Link to="/downloads">
              <Download className="mr-1.5 h-4 w-4" />
              立即下载
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="打开菜单"
                className="neu-icon-btn h-10 w-10 md:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background">
              <SheetTitle className="mb-4 text-left text-lg">导航菜单</SheetTitle>
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex min-h-12 items-center rounded-2xl px-4 text-sm font-medium transition-all duration-300',
                      location.pathname === item.path
                        ? 'neu-pressed text-primary'
                        : 'neu-flat text-foreground',
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button
                  asChild
                  className="mt-3 min-h-12 rounded-2xl shadow-card"
                  onClick={() => setOpen(false)}
                >
                  <Link to="/downloads">
                    <Download className="mr-1.5 h-4 w-4" />
                    立即下载
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
