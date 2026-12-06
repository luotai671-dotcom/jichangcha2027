# 纬线实验室 · Meridian NetLab

> 客观、克制、数据驱动的跨境网络基础设施与节点性能独立评测实验室（Astro 5 + Tailwind CSS v4 + Cloudflare Pages）。

## 工程架构总览

- **静态框架**：Astro 5（默认零 JS 输出，Content Collections 强类型校验）
- **视觉系统**：暖米白纸感设计系统（`#FAF8F5` Canvas / `#2C2825` Ink / `#D96B27` Terracotta Accent）
- **边缘商业网关**：`functions/go/[slug].ts` + `src/data/affiliates.json`（Cloudflare Pages Functions 302 跳转与权重/50:50 分流）
- **SEO / GEO / AEO**：
  - 自动生成 `sitemap-index.xml`、`robots.txt`、`/llms.txt`、`/llms-full.txt`
  - 评测页注入 `Product` + `Review` + `AggregateRating` + `FAQPage` JSON-LD
  - 教程页注入 `TechArticle` + `HowTo` + `FAQPage` JSON-LD
  - 榜单页注入 `ItemList` + `FAQPage` JSON-LD

## 本地开发与构建

```bash
npm install
npm run dev      # 启动本地开发服务器
npm run build    # 执行 astro check 类型检查并构建 dist/
```

## 日常内容与数据维护

1. **新增机场评测**：在 `src/content/reviews/` 新增 `.md` 文件，按 Schema 填写三网延迟、AI 解锁与定价字段。
2. **更新晚高峰测速实验室**：直接更新 `src/data/nodes-lab.json`，推送至 GitHub 后 Cloudflare Pages 自动重建。
3. **动态切换推广链接与分流权重**：编辑 `src/data/affiliates.json` 中的 `routes`（支持 `single` 单目标与 `weighted` 权重轮播），无需改动任何文章正文 HTML。

## Cloudflare Pages 部署配置

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Functions 目录**: `functions/`（自动识别 `/go/:slug` 边缘路由）
- **自定义域名**：上线前请将 `astro.config.mjs`、`src/config/site.ts` 与 `public/robots.txt` 中的 `https://meridianlab.example` 替换为你的正式域名。
