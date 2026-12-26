import type { ReactNode } from 'react';
import Home from './pages/Home';
import Downloads from './pages/Downloads';
import Tutorial from './pages/Tutorial';
import FAQ from './pages/FAQ';
import About from './pages/About';

export interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  children?: RouteConfig[];
  visible?: boolean;
  /** Allows anonymous access to this page. Child pages declare their own access. */
  public?: boolean;
}

export const routes: RouteConfig[] = [
  { name: '首页', path: '/', element: <Home />, public: true },
  { name: '下载中心', path: '/downloads', element: <Downloads />, public: true },
  { name: '使用教程', path: '/tutorial', element: <Tutorial />, public: true },
  { name: '常见问题', path: '/faq', element: <FAQ />, public: true },
  { name: '关于我们', path: '/about', element: <About />, public: true },
];
