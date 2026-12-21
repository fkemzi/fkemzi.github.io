// @ts-check

import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";

// 站点地址：当前部署在 GitHub 用户主页仓库 fkemzi/fkemzi.github.io。
//   - 用户主页仓库（仓库名 <username>.github.io）："https://<username>.github.io"
//   - 自定义域名："https://your-domain.com"（同时在 public/CNAME 写入域名）
// 也可以在 GitHub 仓库 Settings → Secrets and variables → Actions → Variables
// 新增 SITE_URL 变量覆盖这里的值，无需改代码。
// 注意：仓库若为项目仓库（<username>.github.io/<repo>），需要同时配置 base，
// 且站内以 "/" 开头的绝对路径要改为基于 import.meta.env.BASE_URL 生成。
const site = process.env.SITE_URL || "https://fkemzi.github.io";

// https://astro.build/config
export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    expressiveCode({
      themes: ["github-light", "github-dark"],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => (theme.name.includes("dark") ? ".dark" : ":root"),
    }),
    mdx(),
    sitemap(),
  ],
});
