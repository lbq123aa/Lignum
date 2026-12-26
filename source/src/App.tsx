import type React from 'react';
import { HashRouter as Router, Navigate, useRoutes } from 'react-router-dom';
import IntersectObserver from '@/components/common/IntersectObserver';
import { Toaster } from '@/components/ui/sonner';
import { AppWrapper } from '@/components/common/PageMeta';
import Layout from '@/components/layouts/Layout';

import { routes } from './routes';

export function AppRoutes() {
  return useRoutes([...routes, { path: '*', element: <Navigate to="/" replace /> }]);
}

const App: React.FC = () => {
  return (
    <AppWrapper>
      {/* GitHub Pages 没有 SPA 回退，使用 hash 路由保证子页面刷新和直达不 404 */}
      <Router>
        <IntersectObserver />
        <Layout>
          <AppRoutes />
        </Layout>
        <Toaster position="top-center" richColors />
      </Router>
    </AppWrapper>
  );
};

export default App;
