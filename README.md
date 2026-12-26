# 快对AI · Lignum 官方网站

Lignum 工作室「快对AI」官网，用于介绍并把「腕上快对AI」教辅资源同步到小米手环。

**线上网站：** https://lbq123aa.github.io/Lignum/

## 页面

- 首页：产品介绍、功能亮点、适配设备
- 下载中心：读取最新版本并提供 Android APK 下载
- 使用教程：13 步图文教程
- 常见问题
- 关于我们：工作室介绍与反馈表单

## 源码

完整可维护的 React + TypeScript + Vite 源码位于 [`source/`](./source)。

```powershell
cd source
pnpm install --frozen-lockfile
pnpm dev
pnpm build
```

源码使用 Supabase 保存下载列表与反馈。环境变量示例见 [`source/.env.example`](./source/.env.example)。

## 部署方式

GitHub Pages 当前发布的是 `main` 分支根目录的静态构建产物：

- `index.html`、`assets/`、`images/`、`favicon.png`
- `kuaidui-ai.apk`

更新网站时，先在 `source/` 中修改并重新构建，再把新的 `dist/` 内容更新到根目录。不要直接修改根目录带哈希的 JS/CSS 文件。
