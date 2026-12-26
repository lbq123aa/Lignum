import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { makeTagger } from "miaoda-sc-plugin";
import path from "path";

// GitHub Actions 会自动设置 GITHUB_REPOSITORY（owner/repo）。
// 用户主站（*.github.io）部署在域名根路径，其他仓库部署在 /<repo>/ 子路径。
const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const explicitBase = process.env.VITE_BASE;
const base = explicitBase
  ? (() => {
      const trimmed = explicitBase.replace(/^\/+|\/+$/g, "");
      return trimmed ? `/${trimmed}/` : "/";
    })()
  : repositoryName && !repositoryName.toLowerCase().endsWith(".github.io")
    ? `/${repositoryName}/`
    : "/";

export default defineConfig({
  base,
  plugins: [
    makeTagger(),
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
});
