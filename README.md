# skyshun · Personal Website

> **AI 全栈开发工程师 & AI 应用开发者（skyshun）个人官网**  
> 纯语义 **HTML5 + 现代 CSS3 + 原生 JS + 零外部依赖 Node.js 22 服务端**，专为搜索引擎极致收录与 **Google Cloud Run** 原生轻量托管打造。

## 核心特点

- **纯语义 HTML5 · 零前端框架打包开销**：无 React/Vue 运行时依赖，全部中英双语页面（`/` 与 `/en/`）静态直出干净 HTML5 源码，内置 `JSON-LD`（`Person` / `WebSite` / `SoftwareSourceCode` / `TechArticle`）、`canonical`、`hreflang`、`OpenGraph`、`robots.txt` 与 `sitemap.xml`，对 Google / 百度等搜索引擎极度友好。
- **Dark-first 工程质感 + 浅色切换**：基于 CSS `light-dark()` 与 `<meta name="color-scheme">`，零首屏闪烁且跨标签页同步。
- **原生 `<dialog>` AI 个人分身助手（`POST /api/assistant`）**：支持 `Ctrl/⌘ + K` 一键唤出、SSE 流式输出、IP 滑动窗口限流与防注入护栏；配置 `AI_API_KEY`（兼容 Gemini / OpenAI）即启用实时模型，**未配置密钥时自动启用离线结构化知识流式问答**，零报错、零 API 盗刷风险。
- **零 `node_modules` 极简容器**：基于 `node:22-alpine` 多阶段打包，冷启动快，契合 Google Cloud Run 永久免费额度。

## 本地运行与验收

需要 Node.js `>= 20.19`（无需安装任何第三方 npm 包）：

```bash
# 1. 构建全部中英双语 HTML5 页面并启动本地服务（默认 http://localhost:8080）
npm run dev

# 2. 运行全套 HTML5 SEO、安全与 SSE 接口自动化测试
npm test
```

## 一键部署到 Google Cloud Run（原生托管）

```bash
gcloud run deploy skyshun-website \
  --source . \
  --region asia-east1 \
  --allow-unauthenticated \
  --port 8080 \
  --cpu 1 \
  --memory 256Mi \
  --min-instances 0 \
  --max-instances 3 \
  --concurrency 80 \
  --timeout 60
```

如需启用实时大模型流式问答，建议先将密钥存入 Google Secret Manager，再追加：

```bash
  --set-env-vars "AI_MODEL=gemini-2.5-flash,AI_API_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai" \
  --set-secrets "AI_API_KEY=skyshun-ai-api-key:latest"
```

## 目录结构

```text
├── src/
│   ├── data/site-data.mjs     # 单一真相源：双语个人履历、Forma AI 等自研项目、架构笔记与 AI 知识库
│   └── assets/                # 现代 CSS3（styles.css）、原生 JS（app.js）、SVG 图标与 OG 卡片
├── scripts/build.mjs          # 零依赖静态 HTML5 生成引擎（输出 dist/ 与 sitemap.xml）
├── server/                    # 零依赖 Node.js 22 服务端（静态托管 + /api/health + /api/github + /api/assistant SSE）
├── tests/site.test.mjs        # Node 原生自动化集成测试
├── Dockerfile                 # Google Cloud Run 多阶段极简生产镜像
└── .github/workflows/         # CI 验证与 Cloud Run 部署流水线
```


🎉 部署成功！你的个人官网已正式上线 Google Cloud Run：

  公网访问地址

  • 中文首页：https://skyshun-726978830177.asia-east1.run.app/
  • 英文首页：https://skyshun-726978830177.asia-east1.run.app/en/
  • Forma AI 深度页：https://skyshun-726978830177.asia-east1.run.app/projects/forma-ai/
  • Server Center 深度页：https://skyshun-726978830177.asia-east1.run.app/projects/server-center/
  • Sitemap（可提交 Google Search Console）：https://skyshun-726978830177.asia-east1.run.app/sitemap.xml