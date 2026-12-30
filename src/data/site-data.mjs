export const profile = {
  handle: "skyshun",
  displayName: "skyshun",
  avatarUrl: "https://avatars.githubusercontent.com/u/20852291?v=4",
  email: "1223469134@qq.com",
  githubUrl: "https://github.com/skyshun",
  xUrl: "https://x.com/SkyShun66587",
  xHandle: "@SkyShun66587",
  githubSince: 2016,
  location: {
    zh: "中国 · 江西",
    en: "JiangXi, China",
  },
  roleTags: {
    zh: ["AI 全栈开发工程师", "AI 应用开发", "高性能服务与大数据治理", "AI 协作工程（SDD）"],
    en: [
      "AI Full-Stack Engineer",
      "AI Application Developer",
      "High-Performance Services & Big Data",
      "Spec-Driven AI Engineering",
    ],
  },
  storyParagraphs: {
    zh: [
      "深耕全栈软件工程 10 余年，长期主导高性能服务端架构设计与大规模业务数据的梳理、治理与链路优化。多年来以 PHP 企业级生态（ThinkPHP / Webman / Hyperf / Laravel）为稳固主干，并按系统边界灵活组合 Go、Python、TypeScript 与 Rust，具备从高并发后端、分布式基础设施到现代 Web 与桌面端的端到端工程交付能力。",
      "进入大模型与智能体时代后，我将十年工程治理经验沉淀为面向 AI 编程代理的规范驱动开发（Spec-Driven Development）与 AI 协作研发体系，让 AI 在契约约束、权限护栏与自动化验收下稳定交付生产级软件，而不是止步于难以维护的原型。",
      "我当前的核心代表成果是自研开源项目 Forma（Forma AI）——一款 AI 原生、元数据驱动的企业级管理后台底座。它以「自然语言提案 → 隔离预演与风控 → 人工可信审批 → 统一引擎渲染」重塑 AI 后台范式，并贯通 ChatBI 生成式 UI、Go 高性能大模型网关、细粒度权限治理与 Kubernetes Helm 生产交付，持续探索 AI 应用开发的工程上限。",
    ],
    en: [
      "With 10+ years of full-stack software engineering experience, I specialize in high-throughput backend architecture and large-scale data processing, modeling, and optimization. Grounded in enterprise PHP systems (ThinkPHP, Webman, Hyperf, Laravel) and complemented by Go, Python, TypeScript, and Rust, I ship complete systems from core engines and distributed tooling to modern web interfaces and native desktop wrappers.",
      "In the LLM and agent era, I translate a decade of production engineering rigor into AI-collaborative development and Spec-Driven Development (SDD)—guiding AI agents with frozen contracts, safety guardrails, and automated gates to build dependable software rather than fragile demos.",
      "My flagship self-developed achievement is Forma (Forma AI), an open-source AI-native, metadata-driven enterprise admin platform. By combining 3-layer structured schemas, isolated DDL dry-runs, human-in-the-loop approvals, ChatBI Generative UI, a Go multi-model gateway, and Kubernetes Helm delivery, Forma represents my blueprint for production AI application engineering.",
    ],
  },
  pillars: [
    {
      period: { zh: "核心主航道 · AI 应用与原生架构", en: "Flagship Direction · AI-Native Systems" },
      title: {
        zh: "Forma AI 旗舰底座 & AI 协作工程范式",
        en: "Forma AI Platform & AI-Collaborative Engineering",
      },
      summary: {
        zh: "独立架构并开源 Forma AI（完成 M0–M7 全链路自动化验收），打通元数据驱动渲染、ChatBI 生成式 UI、Go/Python 双路径大模型网关与企业级 AI 安全护栏。",
        en: "Architected and open-sourced Forma AI end-to-end (M0–M7 verified), integrating metadata-driven rendering, ChatBI Generative UI, a Go/Python dual-path model gateway, and enterprise AI guardrails.",
      },
      tags: ["Forma AI", "AI Agents", "Generative UI", "Go Model Gateway", "SDD"],
    },
    {
      period: { zh: "多语言纵深 · 分布式与跨端工程", en: "Polyglot Depth · Infra & Desktop" },
      title: {
        zh: "Go 分布式运维管控 & Rust 轻量跨端实践",
        en: "Go Distributed Ops Plane & Rust Desktop Tooling",
      },
      summary: {
        zh: "自研 Server Center（Go 1.24 单二进制内嵌控制台 + 零入站端口反向 gRPC/WSS 探针）与 Rust + Tauri 2 极简桌面封装，兼顾低资源占用与极简生产交付。",
        en: "Built Server Center (single-binary Go 1.24 control plane with zero-inbound gRPC/WSS agents) and ~8MB Rust + Tauri 2 desktop wrappers for lean production rollouts.",
      },
      tags: ["Go", "gRPC / Protobuf", "TypeScript", "Python", "Rust / Tauri 2"],
    },
    {
      period: { zh: "10+ 年底盘 · 高性能服务与大数据梳理", en: "10+ Year Foundation · Scale & Data" },
      title: {
        zh: "PHP 主力全栈研发 & 海量数据链路治理",
        en: "Enterprise PHP Core & Large-Scale Data Pipelines",
      },
      summary: {
        zh: "十余年企业级业务系统沉淀：深耕 PHP 生态主力研发，擅长高并发接口治理、大规模数据清洗与梳理、多级缓存、异步队列调度及复杂关系型数据建模。",
        en: "A decade delivering high-concurrency business platforms anchored in PHP, excelling at large-scale data pipelines, Redis queue governance, caching architectures, and resilient SQL modeling.",
      },
      tags: ["PHP", "PostgreSQL / MySQL", "Redis", "High Concurrency", "Data Processing"],
    },
  ],
  principles: [
    {
      title: { zh: "契约先行，驾驭 AI 协作", en: "Contract-First AI Collaboration" },
      description: {
        zh: "在写业务代码前先冻结数据模型、Protobuf、OpenAPI 或 JSON Schema 契约，让人与 AI 围绕同一真相源高效协作，显著消除返工与上下文漂移。",
        en: "Freeze schemas, Protobuf, OpenAPI, and JSON Schema contracts before coding so humans and AI agents stay aligned on a single source of truth.",
      },
    },
    {
      title: { zh: "AI 必须运行在安全护栏内", en: "AI Strictly Inside Guardrails" },
      description: {
        zh: "生产级 AI 应用离不开最小权限、只读隔离、预演审批与优雅降级——即使外部大模型离线，核心业务系统依然稳定可用。",
        en: "Production AI demands least-privilege isolation, dry-run approvals, and graceful degradation—core workflows stay resilient even when LLMs are unavailable.",
      },
    },
    {
      title: { zh: "务实多语言，追求极简交付", en: "Pragmatic Polyglot, Lean Delivery" },
      description: {
        zh: "以 PHP 为成熟业务底盘，按性能与生态边界引入 Go、Python、TypeScript 与 Rust，坚持单二进制、标准容器与自动化门禁交付。",
        en: "Combine mature PHP foundations with Go, Python, TypeScript, and Rust where each shines—shipping lean containers, single binaries, and automated CI checks.",
      },
    },
  ],
  collaborationAreas: {
    zh: [
      "AI 原生应用、AI Agent 编排与元数据驱动平台架构咨询 / 研发落地",
      "高性能全栈系统（PHP / Go / Python / TypeScript）架构升级与性能优化",
      "大规模业务数据梳理、异步队列治理与轻量级分布式运维基建建设",
      "Forma AI 与 Server Center 开源生态共建与技术交流",
    ],
    en: [
      "AI-Native Applications, AI Agent Orchestration & Metadata-Driven Platforms",
      "High-Performance Full-Stack (PHP / Go / Python / TypeScript) Scaling & Modernization",
      "Large-Scale Data Pipelines, Queue Governance & Lightweight Ops Infrastructure",
      "Open-Source Collaboration around Forma AI & Server Center",
    ],
  },
};

export const skillGroups = [
  {
    id: "ai-agent",
    accent: "ai",
    title: { zh: "AI 应用与 Agent 工程", en: "AI & Agent Engineering" },
    subtitle: {
      zh: "以 Forma AI 为核心代表，专注可控、可审批、可观测的生产级 AI 应用落地",
      en: "Led by Forma AI—building auditable, guarded, production-grade AI applications",
    },
    items: [
      "AI-Native Architecture",
      "Metadata-Driven UI",
      "AI Agent Orchestration",
      "Tool Calling / MCP",
      "Generative UI (ChatBI)",
      "Go Multi-Model Gateway",
      "Spec-Driven Dev (SDD)",
      "AI Safety Guardrails",
    ],
    proofSlug: "forma-ai",
    proofName: "Forma AI",
    proofUrl: "https://github.com/skyshun/forma-ai",
  },
  {
    id: "backend-data",
    accent: "backend",
    title: { zh: "高性能服务与大数据梳理", en: "High-Throughput Backend & Data" },
    subtitle: {
      zh: "10+ 年 PHP 主力全栈底盘，融合 Go / Python 应对高并发与海量数据处理",
      en: "10+ years of PHP production mastery complemented by Go & Python for data at scale",
    },
    items: [
      "PHP (ThinkPHP / Webman / Hyperf / Laravel)",
      "Go (Gin / GORM / gRPC / Protobuf)",
      "Python (FastAPI / Data Workers)",
      "Node.js (Hono BFF)",
      "PostgreSQL (pgvector) & MySQL",
      "Redis (Stream / Queue / Lua)",
      "Large-Scale Data Processing",
      "bbolt & SQLite",
    ],
    proofSlug: "server-center",
    proofName: "Server Center",
    proofUrl: "https://github.com/skyshun/server-center",
  },
  {
    id: "frontend-web",
    accent: "frontend",
    title: { zh: "现代 Web 标准与轻量跨端", en: "Modern Web & Lightweight Desktop" },
    subtitle: {
      zh: "兼具语义 HTML5 / TypeScript 前端架构、实时流式终端与 Rust 跨端能力",
      en: "Semantic HTML5, TypeScript engineering, real-time streaming UI, and Rust desktop apps",
    },
    items: [
      "Semantic HTML5 & Modern CSS3",
      "TypeScript (Strict)",
      "React & Metadata Renderers",
      "SSE Streaming & xterm.js",
      "iframe CSP View Sandbox",
      "Core Web Vitals & SEO",
      "Rust (Edition 2024)",
      "Tauri 2 Desktop (~8MB)",
    ],
    proofSlug: "rust-tauri-build-app",
    proofName: "Rust Tauri Build App",
    proofUrl: "https://github.com/skyshun/rust-tauri-build-app",
  },
  {
    id: "cloud-devops",
    accent: "infra",
    title: { zh: "云原生、契约门禁与交付", en: "Cloud Native, Contracts & DevOps" },
    subtitle: {
      zh: "从单二进制交付、多语言契约校验到 Docker / Kubernetes / Google Cloud Run",
      en: "Single-binary shipping, cross-language contract CI gates, K8s Helm, and Google Cloud",
    },
    items: [
      "Google Cloud Run",
      "Docker & Compose",
      "Kubernetes Helm Chart",
      "GitHub Actions CI/CD",
      "Buf Protobuf & JSON Schema",
      "Nginx TLS / SSE Gateway",
      "Linux (systemd / Supervisor)",
      "RBAC / OIDC / Ed25519 Signing",
    ],
    proofSlug: "ai-project-specs",
    proofName: "AI Project Specs",
    proofUrl: "https://github.com/skyshun/ai-project-specs",
  },
];

export const projects = [
  {
    slug: "forma-ai",
    repoName: "forma-ai",
    name: "Forma AI",
    flagship: true,
    category: "ai",
    categoryLabel: { zh: "AI 原生旗舰代表作", en: "Flagship AI-Native Platform" },
    tagline: {
      zh: "AI 原生、元数据驱动的企业级管理后台底座",
      en: "AI-Native, Metadata-Driven Enterprise Admin Platform",
    },
    summary: {
      zh: "以「自然语言提案 → 隔离预演与风控 → 人工可信审批 → 统一引擎自动渲染」替代高风险的 AI 源码直出，已完成 M0–M7 全链路自动化验收：覆盖 ChatBI 生成式 UI、Go 高性能大模型网关、字段/行策略与双人审批、前后端插件沙箱及 Kubernetes Helm 生产交付。",
      en: "Replaces risky raw-code AI generation with 3-layer metadata proposals, isolated DDL dry-runs, human-in-the-loop approvals, ChatBI Generative UI, a Go multi-model gateway, fine-grained policies, plugin sandboxes, and Helm delivery—verified end-to-end across M0–M7.",
    },
    problemSolved: {
      zh: "彻底化解企业在管理后台引入大模型时面临的样式漂移、越权 DDL 变更、代码级 RAG 幻觉以及强依赖模型在线可用性四大难题。",
      en: "Solves UI drift, unsafe autonomous DDL mutations, stale code-level RAG hallucinations, and LLM single-point-of-failure risks in enterprise admin systems.",
    },
    highlights: {
      zh: [
        "三层结构化元数据契约（Data / View / Action）+ 独立 preview-postgres（tmpfs）隔离 DDL 预演与版本秒级回退",
        "ChatBI 受限只读查询经 Go Core 校验编译，在独立 forma_readonly 连接池（5 秒 / 500 行硬限）中执行并流式渲染图表与指标卡",
        "M7 Go/Python 双路径大模型网关：后台零重启切换 OpenAI / Gemini，API Key 加密脱敏，支持多副本 Redis 配额与 Canary 灰度",
        "严苛 AI 安全红线：AI 永不可直接或间接修改管理员权限；支持字段脱敏、行过滤、双人审批与独立源 iframe CSP 视图沙箱",
        "断网/无模型高可用保障：即使大模型离线，所有已发布菜单、动态 CRUD、审批与同步/异步 XLSX 导出仍 100% 正常运行",
      ],
      en: [
        "3-layer structured metadata contracts (Data / View / Action) with isolated preview-postgres DDL dry-runs and instant version rollback",
        "Constrained ChatBI query planner compiled by Go Core and executed on an isolated forma_readonly pool (5s / 500-row cap) with Generative UI charts",
        "M7 Go/Python dual-path Model Gateway: zero-restart OpenAI/Gemini switching, encrypted keys, multi-replica Redis quotas, and canary rollout",
        "Strict AI guardrails: AI can never mutate admin privileges; field masking, row policies, dual-person approval, and CSP iframe sandboxes",
        "Zero-LLM continuity: all published menus, dynamic CRUD, approvals, and sync/async XLSX exports run uninterrupted even when LLMs are offline",
      ],
    },
    metrics: [
      { value: "M0 → M7", label: { zh: "全阶段自动化验收通过", en: "End-to-End Milestones Verified" } },
      { value: "4 服务栈", label: { zh: "React · Node · Go · Python", en: "React · Node · Go · Python" } },
      { value: "3 层契约", label: { zh: "Data / View / Action Schema", en: "Data / View / Action Schema" } },
      { value: "Helm + CI", label: { zh: "K8s 生产交付与 buf 契约门禁", en: "K8s Helm & buf CI Gates" } },
    ],
    stack: [
      "Go (Core & Model Gateway)",
      "TypeScript & React",
      "Node.js (Hono BFF)",
      "Python (FastAPI)",
      "PostgreSQL 16 (pgvector)",
      "Redis 7.4",
      "Protobuf / JSON Schema",
      "Docker & Helm",
    ],
    githubUrl: "https://github.com/skyshun/forma-ai",
    architecture: [
      {
        layer: { zh: "1. Web 工作区与自定义视图沙箱", en: "1. Web Workspace & View Sandbox" },
        items: [
          "Metadata Renderer (Dynamic Table / Filter / Form)",
          "Copilot SSE Stream & Generative UI Cards",
          "Visual Configurator & Isolated-Origin CSP iframe",
        ],
      },
      {
        layer: { zh: "2. Node.js Hono BFF 接入层", en: "2. Node.js Hono BFF Edge" },
        items: [
          "Session Auth & Origin Guard",
          "REST & SSE Streaming Proxy",
          "Canary Routing to Go/Python AI Pools",
        ],
      },
      {
        layer: { zh: "3. Go Core Engine 与 M7 大模型网关", en: "3. Go Core Engine & Model Gateway" },
        items: [
          "Schema Registry, Dry-Run Preview & Atomic DDL",
          "Dynamic CRUD, RBAC, Field/Row Policies & Dual Approval",
          "Go ModelGatewayService (Encrypted Keys + Quota)",
        ],
      },
      {
        layer: { zh: "4. Python AI 编排与数据基础设施", en: "4. Python Orchestrator & Data Infra" },
        items: [
          "FastAPI Intent Router, Schema Gen & ChatBI Planner",
          "PostgreSQL 16 (forma_sys + app_data) & Preview PG",
          "Redis Cache / Session / Async Export Outbox",
        ],
      },
    ],
    coverImage: "/assets/screenshots/forma-ai/copilot-proposal.png",
    screenshotSlots: [
      {
        src: "/assets/screenshots/forma-ai/copilot-proposal.png",
        caption: { zh: "AI 助手对话建表与可信审批卡", en: "AI Copilot Schema Proposal & Approval Card" },
      },
      {
        src: "/assets/screenshots/forma-ai/chatbi-generative-ui.png",
        caption: { zh: "ChatBI 只读问答与 Generative UI 图表", en: "ChatBI Queries & Generative UI Charts" },
      },
      {
        src: "/assets/screenshots/forma-ai/metadata-crud.png",
        caption: { zh: "元数据自动渲染标准 CRUD 工作区", en: "Metadata-Rendered Standard CRUD Workspace" },
      },
      {
        src: "/assets/screenshots/forma-ai/model-gateway-config.png",
        caption: { zh: "多模型路由与 Go 网关配置", en: "Multi-Model Routing & Go Gateway Settings" },
      },
    ],
    fallbackLanguage: "Go",
    fallbackUpdatedAt: "2026-12-28",
  },
  {
    slug: "server-center",
    repoName: "server-center",
    name: "Server Center",
    flagship: true,
    category: "fullstack",
    categoryLabel: { zh: "分布式全栈运维平台", en: "Distributed Ops Control Plane" },
    tagline: {
      zh: "单二进制内嵌控制台 + 零入站端口反向 gRPC/WSS 统一运维平台",
      en: "Single-Binary Embedded Console + Zero-Inbound Reverse gRPC/WSS Ops Plane",
    },
    summary: {
      zh: "面向生产 Linux 集群打造的轻量级企业运维管控平台：Go 1.24 单二进制内嵌 Web 控制台，Agent 常驻内存仅 15–25MB，无需宿主机开放任何入站端口即可统一治理常驻进程、60fps 实时日志、离线 Cron 与异构 Redis/Laravel 队列。",
      en: "Lightweight enterprise ops plane built in Go 1.24 as a single self-contained binary. Agents run at 15–25MB RSS with zero inbound ports, unifying process control, 60fps logs, offline Cron, Redis/Laravel queue decoding, alerting, and signed self-upgrades.",
    },
    problemSolved: {
      zh: "在严苛防火墙与内网环境下，以极低资源开销和零入站攻击面取代分散笨重的传统运维工具链。",
      en: "Replaces heavyweight fragmented ops tooling with a zero-inbound, single-binary control plane built for firewalled Linux fleets.",
    },
    highlights: {
      zh: [
        "零入站端口反向长连接：Agent 主动发起双向 gRPC 流并支持 /grpc-ws WebSocket 网关降级，控制流与遥测流解耦",
        "多引擎进程与 60fps 实时日志：纯 Go Supervisor Unix Socket XML-RPC + systemd 驱动 + 三级背压 LogTailer + xterm.js",
        "离线自治分布式 Cron：内嵌 bbolt 快照持久化，断网照常触发并在重连后按 run_uuid 分批幂等补传",
        "异构 Redis 队列治理：可插拔解码管道（base64 / gzip / JSON / 纯 Go 零 RCE php_serialize 透视 Laravel 队列）+ Lua 原子死信重推",
        "企业安全闭环：二维 RBAC + 不可篡改审计 Diff + OIDC PKCE 单点登录 + Ed25519 离线签名灰度自升级",
      ],
      en: [
        "Zero-inbound reverse streams: outbound bidirectional gRPC with /grpc-ws fallback and separated control/telemetry channels",
        "Multi-engine process & 60fps logs: pure-Go Supervisor Unix Socket XML-RPC, systemd driver, 3-tier backpressure LogTailer, and xterm.js",
        "Offline-autonomous distributed Cron: embedded bbolt snapshots keep firing offline and idempotently sync runs upon reconnect",
        "Heterogeneous Redis queue inspector: pluggable decoders (base64, gzip, JSON, safe pure-Go php_serialize for Laravel) & atomic Lua DLQ replay",
        "Enterprise security: 2D RBAC, audit unified diffs, OIDC PKCE SSO, and Ed25519-signed canary agent self-upgrades",
      ],
    },
    metrics: [
      { value: "1 Binary", label: { zh: "go:embed 单体零依赖部署", en: "Single Embedded Binary" } },
      { value: "15–25MB", label: { zh: "Agent 常驻内存占用", en: "Agent Resident Memory" } },
      { value: "0 Ports", label: { zh: "业务节点零入站端口暴露", en: "Inbound Ports on Agents" } },
      { value: "60fps", label: { zh: "背压保护实时日志终端", en: "Backpressured Log Terminal" } },
    ],
    stack: [
      "Go 1.24",
      "TypeScript",
      "gRPC / Protobuf",
      "WebSocket Fallback",
      "bbolt",
      "Redis + Lua",
      "xterm.js",
      "OIDC / Ed25519",
    ],
    githubUrl: "https://github.com/skyshun/server-center",
    architecture: [
      {
        layer: { zh: "1. 内嵌控制台与 TLS 边缘网关", en: "1. Embedded Console & TLS Edge" },
        items: ["go:embed Static Web Console + xterm.js", "Nginx 443 Gateway (HTTPS / gRPC / WSS)"],
      },
      {
        layer: { zh: "2. Go 控制中心（Center）", en: "2. Go Control Plane (Center)" },
        items: [
          "Reverse gRPC Control & Telemetry Hub",
          "Redis Queue Governance & Safe php_serialize Decoder",
          "Template Alerts (Feishu / WeCom / DingTalk / SMTP) & RBAC/OIDC",
        ],
      },
      {
        layer: { zh: "3. 轻量节点探针（Agent）", en: "3. Zero-Inbound Node Agent" },
        items: [
          "Supervisor / systemd / Windows Mock Drivers",
          "3-Tier Backpressure LogTailer",
          "Offline Cron + bbolt Snapshot + Ed25519 Self-Upgrade",
        ],
      },
    ],
    coverImage: "/assets/screenshots/server-center/dashboard.png",
    screenshotSlots: [
      {
        src: "/assets/screenshots/server-center/dashboard.png",
        caption: { zh: "集群节点总览与实时状态监控", en: "Cluster Nodes & Health Telemetry" },
      },
      {
        src: "/assets/screenshots/server-center/process-logs.png",
        caption: { zh: "进程管控与 60fps 实时日志终端", en: "Process Control & 60fps Live Logs" },
      },
      {
        src: "/assets/screenshots/server-center/cron-scheduler.png",
        caption: { zh: "离线自治分布式 Cron 调度与追踪", en: "Offline Distributed Cron Scheduler" },
      },
      {
        src: "/assets/screenshots/server-center/redis-queue.png",
        caption: { zh: "Redis 异构队列解码预览与死信治理", en: "Redis Queue Inspector & DLQ Replay" },
      },
    ],
    fallbackLanguage: "Go",
    fallbackUpdatedAt: "2026-12-28",
  },
  {
    slug: "ai-project-specs",
    repoName: "ai-project-specs",
    name: "AI Project Specs",
    flagship: false,
    category: "specs",
    categoryLabel: { zh: "AI 协作研发方法论", en: "Spec-Driven AI Methodology" },
    tagline: {
      zh: "面向 AI Coding Agent 的规范驱动开发（SDD）工程蓝图与契约库",
      en: "Executable Architecture Specs & Frozen Contracts for AI Coding Agents",
    },
    summary: {
      zh: "沉淀我在真实复杂项目中的 AI 协作工程方法论：将架构蓝图、冻结 DDL/OpenAPI/Protobuf 契约、业务红线与跨会话 Handoff 进度看板与业务源码物理隔离，让 AI 稳定完成从 0 到 1 的全栈交付。",
      en: "Codifies Spec-Driven Development for AI Coding Agents—physically separating executable blueprints, frozen DDL/OpenAPI/Protobuf contracts, guardrails, and cross-session handoff ledgers from code repositories.",
    },
    problemSolved: {
      zh: "解决长周期 AI 协作研发中常见的上下文漂移、接口契约失配、架构腐化与跨对话难以无缝续跑的痛点。",
      en: "Eliminates multi-session context drift, contract mismatches, and architectural decay in complex AI-assisted engineering builds.",
    },
    highlights: {
      zh: [
        "归档 AI 原生规格型（Forma AI）、架构蓝图型（Server Center）与任务驱动型（PHP+Web 业务系统）三种成熟范式",
        "确立「红线冻结 → 契约先行 → 文件级清单与测试门禁 → 跨会话 Handoff」四步工程闭环",
        "全部方法论均已在真实大型仓库中跑通验收，而非纸上谈兵",
      ],
      en: [
        "Documents three battle-tested paradigms: AI-Native Product Specs (Forma), Architecture Blueprints (Server Center), and Task-Driven Specs",
        "Establishes a repeatable 4-step loop: Guardrails → Frozen Contracts → File Checklists & Gates → Cross-Session Handoff",
        "Battle-tested across complete production-grade open-source codebases",
      ],
    },
    metrics: [
      { value: "3 范式", label: { zh: "可复用 Spec 工程模板", en: "Reusable Spec Paradigms" } },
      { value: "100%", label: { zh: "实战项目全量验收闭环", en: "Verified Delivery Loop" } },
      { value: "0 漂移", label: { zh: "契约驱动防上下文衰减", en: "Contract-Locked Consistency" } },
    ],
    stack: ["Spec-Driven Dev", "AI Coding Agents", "OpenAPI", "Protobuf", "JSON Schema", "Markdown"],
    githubUrl: "https://github.com/skyshun/ai-project-specs",
    architecture: [
      {
        layer: { zh: "四步 AI 规范驱动闭环", en: "4-Step Executable SDD Loop" },
        items: [
          "1. Guardrails & Locked Tech Stack",
          "2. Frozen Contracts (DDL / Protobuf / OpenAPI / JSON Schema)",
          "3. File-Level Checklists & Automated Gates",
          "4. Lossless Cross-Session Progress Handoff",
        ],
      },
    ],
    screenshotSlots: [],
    fallbackLanguage: "Markdown",
    fallbackUpdatedAt: "2026-12-28",
  },
  {
    slug: "rust-tauri-build-app",
    repoName: "rust-tauri-build-app",
    name: "Rust Tauri Build App",
    flagship: false,
    category: "desktop",
    categoryLabel: { zh: "Rust 轻量跨端方案", en: "Lightweight Rust Desktop" },
    tagline: {
      zh: "基于 Rust + Tauri 2 的极简 Web 桌面端封装（~8MB vs Electron ~70MB）",
      en: "Ultra-Light Rust + Tauri 2 Desktop Wrapper (~8MB vs ~70MB Electron)",
    },
    summary: {
      zh: "基于 Rust Edition 2024 与 Tauri 2（含系统托盘支持）将 Web 系统快速桌面化，通过同目录外部 app_config.json 动态配置目标 URL、窗口标题与初始宽高，打包体积相比 Electron 缩减近 90%。",
      en: "Packages web applications into ~8MB native desktop apps using Rust Edition 2024 and Tauri 2 (with tray icon), reading runtime app_config.json so URL, title, and window geometry change without recompiling.",
    },
    problemSolved: {
      zh: "解决企业内网与多客户场景下 Electron 桌面端体积臃肿、切换目标地址必须反复重新编译分发的痛点。",
      en: "Solves bloated Electron installer sizes and eliminates recompilation when shipping wrappers across multiple client environments.",
    },
    highlights: {
      zh: [
        "复用系统原生 WebView，打包体积仅 ~8MB，相比同类 Electron 封装（~70MB）缩减近 90%",
        "外部 app_config.json 运行时动态配置入口站点、标题与窗口尺寸，一份二进制适配多环境分发",
        "内置系统托盘（tray-icon）并支持独立可执行文件与标准 MSI/EXE 安装包双构建模式",
      ],
      en: [
        "Uses OS-native WebView for an ~8MB footprint—nearly 90% smaller than ~70MB Electron bundles",
        "Runtime app_config.json controls URL, title, and dimensions so one compiled binary serves multiple environments",
        "Built-in system tray support plus standalone release executable and MSI/EXE installer builds",
      ],
    },
    metrics: [
      { value: "~8 MB", label: { zh: "Tauri 2 最终打包体积", en: "Tauri 2 Bundle Size" } },
      { value: "-90%", label: { zh: "对比 Electron 体积缩减", en: "Smaller vs Electron" } },
      { value: "JSON", label: { zh: "免重编译运行时配置", en: "Runtime External Config" } },
    ],
    stack: ["Rust (Edition 2024)", "Tauri 2", "WebView2", "Serde JSON", "System Tray"],
    githubUrl: "https://github.com/skyshun/rust-tauri-build-app",
    architecture: [
      {
        layer: { zh: "运行时轻封装模型", en: "Lightweight Runtime Wrapper" },
        items: [
          "External app_config.json (URL / Title / Dimensions)",
          "Rust Tauri 2 Native Shell + Tray Icon",
          "OS-Native WebView Engine",
        ],
      },
    ],
    screenshotSlots: [],
    fallbackLanguage: "Rust",
    fallbackUpdatedAt: "2026-12-28",
  },
];

export const notes = [
  {
    slug: "why-metadata-driven-ai-admin",
    publishedAt: "2026-12-24",
    readingMinutes: 6,
    tags: ["Forma AI", "AI-Native", "Architecture"],
    relatedProjectSlug: "forma-ai",
    title: {
      zh: "为什么企业 AI 后台不该让大模型直接生成源码？—— Forma 元数据驱动架构拆解",
      en: "Why Enterprise AI Admin Systems Shouldn't Ship Raw LLM Code — Inside Forma",
    },
    excerpt: {
      zh: "从安全护栏、设计一致性与实时知识真相源三个维度，剖析 Forma 如何用三层结构化 Schema + 隔离预演审批替代不可控的 AI 源码直出。",
      en: "How Forma replaces brittle raw-code generation with a 3-layer structured schema protocol, isolated DDL dry-runs, and human-in-the-loop approvals.",
    },
    takeaways: {
      zh: [
        "让 AI 输出受 JSON Schema 校验的结构化元数据，而非散落的前后端业务源码",
        "所有结构变更先在独立 preview-postgres 预演库模拟 DDL、计算差异与风险，经人工审批后原子生效",
        "Schema Registry 本身就是零噪音、实时准确的系统知识库，彻底摆脱脆弱的代码级 RAG",
      ],
      en: [
        "Constrain AI outputs to JSON-Schema-validated metadata instead of arbitrary frontend/backend code",
        "Dry-run every schema mutation inside preview-postgres and require explicit human approval before atomic apply",
        "Use the Schema Registry itself as a live, zero-noise knowledge source instead of fragile code-level RAG",
      ],
    },
    sections: [
      {
        heading: {
          zh: "1. AI 直出源码在企业后台中的三大陷阱",
          en: "1. Three Failure Modes of Raw-Code AI Generation",
        },
        paragraphs: {
          zh: [
            "许多 AI 低代码演示看起来很惊艳：输入一句话，大模型直接吐出几百行前端组件和 SQL 迁移脚本。但进入真实企业生产环境后，这种模式很快会撞上三堵墙：视觉与交互规范漂移、权限与 SQL 越权风险不可控、以及多轮迭代后代码迅速腐化且难以回滚。",
            "更隐蔽的问题在于“知识同步”：当系统演进到数十张业务表与复杂字段策略后，靠代码切片做 RAG 极易出现滞后与幻觉，导致 AI 生成的字段名或权限判断与运行态脱节。",
          ],
          en: [
            "Demos where an LLM emits hundreds of lines of UI and SQL look impressive, yet quickly fail in enterprise environments due to design drift, unguarded privilege/DDL risks, and irreversible code sprawl.",
            "Equally subtle is knowledge staleness: once a system spans dozens of entities and field policies, chunked code RAG loses accuracy and hallucinates stale fields or broken permission checks.",
          ],
        },
      },
      {
        heading: {
          zh: "2. Forma 的解法：三层元数据协议 + 隔离预演闭环",
          en: "2. Forma's Approach: 3-Layer Metadata + Isolated Preview Loop",
        },
        paragraphs: {
          zh: [
            "在 Forma 中，我们将管理后台严格抽象为三层结构化契约：Data（表结构、字段类型与约束）、View（列表、筛选、表单与控件映射）以及 Action（固化导出、业务触发等可执行动作）。AI 永远不碰基础样式和底层骨架，只负责输出符合 Draft 7 规范的提案草稿。",
            "提案提交后，Go Core Engine 会在独立的 preview-postgres（tmpfs 内存预演库）中真实执行建表/改表预演，生成可读的结构差异、SQL 预览与风险评级，交由有权限的管理员在可信界面确认后才原子提交并生成新版本，随时支持一键回退。",
          ],
          en: [
            "Forma models the admin system as three versioned contracts: Data (tables, fields, constraints), View (tables, filters, forms, widget bindings), and Action (persisted operations). AI never touches core styling or boilerplate—it only submits schema proposals.",
            "The Go Core Engine dry-runs every proposal against an isolated preview-postgres instance, surfaces diffs, SQL, and risk scores, and applies changes atomically only after authorized human approval—with one-click rollback.",
          ],
        },
      },
      {
        heading: {
          zh: "3. 区分「即时问答」与「功能固化」",
          en: "3. Separating Ad-Hoc ChatBI from Durable Capabilities",
        },
        paragraphs: {
          zh: [
            "不是每次对话都应该产生一个新页面。Forma 在底层清晰区分两类意图：像“统计本月各渠道订单额”这类临时查询，由 Go 校验编译后在独立 forma_readonly 只读池（上限 5 秒、500 行）执行，以 Generative UI 卡片直接呈现在对话流中；而高频刚需（如“增加 Excel 导出按钮”）则固化为受权限管控的版本化 Action。",
            "更重要的是，即使外部大模型完全断开，Forma 所有已发布的业务菜单、动态 CRUD、字段脱敏与导出能力依然 100% 正常运行——AI 是加速器，而不是单点故障。",
          ],
          en: [
            "Not every prompt deserves a permanent page. Ad-hoc analytics compile into constrained read-only queries on an isolated forma_readonly pool (5s / 500-row cap) and render as Generative UI inside the Copilot stream, while recurring needs become versioned, RBAC-protected Actions.",
            "Crucially, even if every LLM provider goes offline tomorrow, all published menus, CRUD workflows, field masking, and exports continue operating at 100%—AI is an accelerator, never a single point of failure.",
          ],
        },
      },
    ],
  },
  {
    slug: "spec-driven-development-with-ai-agents",
    publishedAt: "2026-12-16",
    readingMinutes: 5,
    tags: ["SDD", "AI Collaboration", "Engineering"],
    relatedProjectSlug: "ai-project-specs",
    title: {
      zh: "Spec-Driven Development：如何用冻结契约与跨会话 Handoff 驾驭 AI 协作开发",
      en: "Spec-Driven Development: Steering AI Agents with Frozen Contracts & Handoffs",
    },
    excerpt: {
      zh: "总结我在 Forma、Server Center 等实战中验证的 AI 协作开发工作流：为什么规划与代码物理隔离、契约先行能把多轮 AI 返工降到最低。",
      en: "Field-tested AI collaboration practices from Forma and Server Center—why separating executable specs from source repos eliminates multi-session drift.",
    },
    takeaways: {
      zh: [
        "规划文档与业务代码仓库物理隔离，将蓝图沉淀为长期可复用的工程资产",
        "先冻结数据库 Schema、Protobuf/OpenAPI 契约与不可违背的业务红线，再进入编码实现",
        "每个里程碑以自动化测试门禁验收并回写进度看板，实现多会话无损接力",
      ],
      en: [
        "Keep executable specs physically separated from source code so blueprints become durable assets",
        "Freeze DB schemas, Protobuf/OpenAPI contracts, and guardrails before writing implementation code",
        "Close every phase with automated verification gates and handoff ledgers for lossless multi-session continuity",
      ],
    },
    sections: [
      {
        heading: {
          zh: "1. 从「临时聊天写代码」升级为「规范驱动交付」",
          en: "1. Moving Beyond Ad-Hoc Prompting",
        },
        paragraphs: {
          zh: [
            "单文件脚本可以靠临时对话快速生成，但涉及多服务、跨语言、数据库迁移与权限审计的中大型全栈系统，一旦缺乏前置约束，AI 在第 5 轮对话中就很容易推翻第 1 轮确立的命名与边界。",
            "在 ai-project-specs 的实践中，我把所有架构设计、数据模型、接口契约与分阶段任务清单抽离到独立规划目录，让 AI 每次动手前都以同一份冻结基准为真相源。",
          ],
          en: [
            "Ad-hoc prompting works for throwaway scripts, but multi-service full-stack builds quickly degrade when round 5 contradicts conventions set in round 1.",
            "In ai-project-specs, architecture blueprints, frozen contracts, and phased checklists live independently from source code, giving every AI session the exact same source of truth.",
          ],
        },
      },
      {
        heading: {
          zh: "2. 契约 + 验收门禁：把主观审查变成确定性校验",
          en: "2. Contracts & Automated Gates Over Subjective Review",
        },
        paragraphs: {
          zh: [
            "最好的提示词不是堆砌形容词，而是可机读的契约与可执行的验证命令：Protobuf 的 buf breaking 检查、JSON Schema 校验、Go -race 并发测试以及端到端剧本。当每个阶段都绑定硬性验证门禁，AI 协作就从“碰运气”变成了稳定的工程流水线。",
          ],
          en: [
            "The strongest prompt is not verbose prose—it is machine-checked contracts and executable gates: buf breaking checks, JSON Schema validation, Go -race tests, and E2E scripts. Hard gates turn AI coding from guesswork into a deterministic pipeline.",
          ],
        },
      },
    ],
  },
  {
    slug: "zero-inbound-single-binary-ops-platform",
    publishedAt: "2026-12-08",
    readingMinutes: 5,
    tags: ["Go", "gRPC", "High Performance", "Data"],
    relatedProjectSlug: "server-center",
    title: {
      zh: "单二进制 + 零入站端口 gRPC/WSS：Server Center 轻量运维平台架构实践",
      en: "Single Binary & Zero-Inbound gRPC/WSS: Designing Server Center for Production Linux",
    },
    excerpt: {
      zh: "结合多年 PHP 与高并发队列治理经验，分享用 Go 1.24 构建轻量级运维管控平台的核心设计：反向长连接穿透、三级背压实时日志、离线 Cron 与纯 Go 安全解码 PHP 序列化队列。",
      en: "Architectural choices behind Server Center: reverse bidirectional gRPC/WSS, 3-tier backpressured logs, offline bbolt Cron, and safe pure-Go PHP queue decoding.",
    },
    takeaways: {
      zh: [
        "Agent 仅需出站连接即可完成全量进程、日志、Cron 与升级管控，大幅收敛宿主机攻击面",
        "高吞吐实时日志必须设计行截断、合包窗口与有界缓冲三级背压，避免拖垮业务节点",
        "结合 Go 单二进制与纯 Go php_serialize 安全解析，在零外部依赖下高效治理异构业务队列",
      ],
      en: [
        "Outbound-only agents dramatically reduce host attack surface across NAT and firewalled clusters",
        "Real-time log streaming requires 3-tier backpressure (line cap, batch window, bounded buffer) to protect production workloads",
        "Pure-Go RESP2 and zero-RCE php_serialize decoding unify heterogeneous queue inspection with zero runtime dependencies",
      ],
    },
    sections: [
      {
        heading: {
          zh: "1. 为什么坚持「零入站端口 + 单二进制」？",
          en: "1. Why Zero-Inbound + Single Binary?",
        },
        paragraphs: {
          zh: [
            "在多云与内网混合部署的生产环境中，给每台业务机器开管理端口、配防火墙白名单并维护复杂的运行时依赖，本身就是运维隐患。Server Center 采用 Agent 主动向 Center 建立双向 gRPC 流（严苛代理下自动降级 /grpc-ws），宿主机无需开放任何监听端口，且前端控制台直接通过 go:embed 编译进单一静态二进制，复制即跑。",
          ],
          en: [
            "Opening management ports and maintaining runtime dependencies on every production host creates unnecessary operational risk. Server Center agents dial outbound over bidirectional gRPC (with /grpc-ws fallback), keeping hosts completely closed while embedding the entire console inside one static Go binary.",
          ],
        },
      },
      {
        heading: {
          zh: "2. 来自十年高并发与队列治理的一线细节",
          en: "2. Production Details from 10+ Years of High-Throughput Ops",
        },
        paragraphs: {
          zh: [
            "结合我十余年 PHP 主力业务与大规模数据处理/队列治理的实战经验，生产现场最常见的问题是日志风暴与积压死信队列。因此我在 LogTailer 中实现了 16KB 单行截断、100ms/32KB 批封包与 128 批有界丢弃统计；在队列中心则用纯 Go 实现了零 RCE 风险的 php_serialize 解码器，可直接无损透视 Laravel 嵌套队列载荷并用 Redis Lua 原子重推死信。",
          ],
          en: [
            "Drawing from a decade of enterprise PHP and high-throughput queue operations, Server Center guards against log storms with 3-tier backpressure (16KB line truncation, 100ms/32KB batching, bounded drop stats) and inspects Laravel/Redis queues safely via a pure-Go zero-RCE php_serialize decoder with atomic Lua DLQ replay.",
          ],
        },
      },
    ],
  },
];

export const uiText = {
  zh: {
    langAttr: "zh-CN",
    ogLocale: "zh_CN",
    siteTitle: "skyshun · AI 全栈开发工程师 & AI 应用开发",
    siteDescription:
      "skyshun 个人官网 — 10+ 年全栈与高性能数据处理经验，PHP 为主力、Go/Python/TypeScript/Rust 多语言协同，专注以 Forma AI 为代表的 AI 原生应用与 AI 协作工程。",
    keywords:
      "skyshun, AI全栈开发工程师, AI应用开发, Forma AI, AI Agent, 全栈开发, PHP, Go, Python, TypeScript, Rust, Server Center, Spec-Driven Development",
    nav: {
      home: "首页",
      projects: "自研项目",
      notes: "架构思考",
      about: "关于我",
      askAi: "问问 AI 分身",
      langSwitch: "EN",
      langSwitchLabel: "Switch to English",
      themeToLight: "切换浅色模式",
      themeToDark: "切换暗黑模式",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单",
    },
    hero: {
      badge: "AI 全栈开发工程师 · AI 应用开发 · 中国江西",
      titleLine1: "十年全栈底盘，",
      titleLine2: "打造生产级 AI 原生应用。",
      subtitle:
        "10+ 年全栈架构、高性能服务与大规模数据梳理经验。以 PHP 企业级工程为主力根基，融合 Go、Python、TypeScript 与 Rust 多语言实战；当前聚焦 AI 协作开发与以 Forma AI 为旗舰方向的下一代企业级 AI 应用落地。",
      ctaPrimary: "和我的 AI 分身聊聊",
      ctaSecondary: "探索 Forma AI 与代表作",
      stats: [
        { value: "10+ 年", label: "全栈架构与高性能大数据梳理" },
        { value: "Forma AI", label: "旗舰 AI 原生元数据驱动底座" },
        { value: "PHP + 多语言", label: "Go · Python · TypeScript · Rust" },
        { value: "AI 协作", label: "Spec-Driven 规范驱动工程交付" },
      ],
    },
    sections: {
      flagshipEyebrow: "FLAGSHIP & OPEN SOURCE",
      flagshipTitle: "以 Forma AI 为核心的自研代表作",
      flagshipSubtitle:
        "聚焦自研开源工程成果，覆盖 AI 原生企业后台、分布式运维基建、AI 协作规范与 Rust 轻量跨端方案。",
      viewAllProjects: "查看全部项目",
      skillsEyebrow: "CAPABILITY MATRIX",
      skillsTitle: "AI 与全栈技术能力矩阵",
      skillsSubtitle:
        "所有能力均沉淀自十年生产系统与公开可验证的自研代码仓库。",
      notesEyebrow: "ENGINEERING NOTES",
      notesTitle: "架构笔记与工程方法论",
      notesSubtitle:
        "复盘我在 Forma AI、AI 协作规范驱动开发以及高并发运维平台中的关键设计取舍。",
      viewAllNotes: "阅读全部笔记",
      contactEyebrow: "GET IN TOUCH",
      contactTitle: "欢迎交流 AI 应用开发、全栈架构与开源共建",
      contactSubtitle:
        "无论是 AI Agent 系统设计、企业级全栈性能优化、大数据链路治理还是 Forma AI 交流，都欢迎直接邮件联系，或先向 AI 分身提问。",
      copyEmail: "复制邮箱",
      copied: "已复制邮箱",
      askAiBtn: "打开 AI 个人分身",
    },
    projects: {
      title: "自研项目与工程案例",
      subtitle:
        "当前聚焦自研核心开源项目（以 Forma AI 为旗舰主线），后续持续补充更多实战案例。",
      filterAll: "全部",
      filters: {
        ai: "AI 原生",
        fullstack: "全栈与运维",
        specs: "AI 工程方法论",
        desktop: "Rust 跨端",
      },
      flagshipBadge: "旗舰代表作",
      deepDive: "架构详情",
      sourceCode: "GitHub 源码",
      backToList: "返回自研项目",
      problemTitle: "解决的核心痛点",
      architectureTitle: "系统分层架构",
      highlightsTitle: "核心工程亮点",
      stackTitle: "技术栈组成",
      screenshotsTitle: "产品界面实拍",
      screenshotsHint: "点击任意截图可放大查看高清细节。",
      liveStatsLabel: "GitHub 实时状态",
    },
    notes: {
      title: "架构笔记与工程思考",
      subtitle: "沉淀 AI 原生应用架构、Spec-Driven Development 与高性能服务端工程实践。",
      readMore: "阅读全文",
      minRead: "分钟阅读",
      backToList: "返回笔记列表",
      takeawaysTitle: "核心要点",
      relatedProject: "关联自研项目",
    },
    about: {
      title: "关于 skyshun",
      subtitle: "AI 全栈开发工程师 · AI 应用开发 · 十年高性能全栈与大数据工程沉淀",
      roleTagsLabel: "核心标签",
      storyTitle: "个人经历与演进路径",
      pillarsTitle: "能力坐标与里程碑",
      principlesTitle: "工程原则",
      collabTitle: "技术交流与合作方向",
      collabSubtitle: "欢迎通过邮件、GitHub 或 X 建立连接，一起把 AI 变成可靠的生产系统。",
    },
    assistant: {
      title: "Ask SkyShun · AI 个人分身",
      subtitle: "基于真实履历与自研项目知识库流式解答",
      placeholder: "例如：Forma AI 解决了什么痛点？skyshun 的技术背景如何？",
      send: "发送",
      stop: "停止",
      clear: "清空",
      close: "关闭对话窗口",
      greeting:
        "你好！我是 skyshun 的 AI 个人分身。你可以直接问我关于 **Forma AI 旗舰项目**、**10+ 年全栈与高性能数据处理经验**、**Server Center**、技术栈或合作联系的任何问题。",
      suggestedLabel: "推荐快捷提问：",
      suggestedPrompts: [
        "重点介绍一下核心代表作 Forma AI",
        "skyshun 的 10+ 年全栈和大数据背景是怎样的？",
        "Server Center 和 AI Project Specs 有哪些亮点？",
        "如何联系 skyshun 探讨 AI 应用开发合作？",
      ],
      modeLive: "实时大模型流式驱动",
      modeFallback: "结构化知识引擎（零延迟离线模式）",
      sourcesLabel: "参考依据",
      shortcut: "Ctrl / ⌘ + K",
    },
    footer: {
      tagline: "AI 全栈开发工程师 · 用契约与架构把 AI 能力落到真实生产系统。",
      copyright: "skyshun. All rights reserved.",
    },
    notFound: {
      title: "页面未找到 (404)",
      description: "你访问的地址不存在或已迁移，可以返回首页或浏览自研项目。",
      backHome: "返回首页",
    },
  },
  en: {
    langAttr: "en",
    ogLocale: "en_US",
    siteTitle: "skyshun · AI Full-Stack Engineer & AI Application Developer",
    siteDescription:
      "Personal hub of skyshun — 10+ years of full-stack, high-performance service & big data engineering (PHP core + Go/Python/TypeScript/Rust), creator of Forma AI.",
    keywords:
      "skyshun, AI Full-Stack Engineer, AI Application Developer, Forma AI, AI Agent, PHP, Go, Python, TypeScript, Rust, Server Center, Spec-Driven Development",
    nav: {
      home: "Home",
      projects: "Projects",
      notes: "Notes",
      about: "About",
      askAi: "Ask AI Twin",
      langSwitch: "中文",
      langSwitchLabel: "切换到中文",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      badge: "AI Full-Stack Engineer · AI Application Developer · JiangXi, China",
      titleLine1: "A decade of full-stack depth,",
      titleLine2: "built for AI-native products.",
      subtitle:
        "10+ years designing high-performance backend services and large-scale data pipelines. Grounded in enterprise PHP and complemented by Go, Python, TypeScript, and Rust—now dedicated to AI-collaborative engineering and shipping production AI applications led by Forma AI.",
      ctaPrimary: "Chat with My AI Twin",
      ctaSecondary: "Explore Forma AI & Works",
      stats: [
        { value: "10+ Yrs", label: "Full-Stack & High-Throughput Data" },
        { value: "Forma AI", label: "Flagship Metadata-Driven AI Platform" },
        { value: "PHP + Polyglot", label: "Go · Python · TypeScript · Rust" },
        { value: "AI-Native", label: "Spec-Driven AI Engineering Workflow" },
      ],
    },
    sections: {
      flagshipEyebrow: "FLAGSHIP & OPEN SOURCE",
      flagshipTitle: "Self-Built Open-Source Works Led by Forma AI",
      flagshipSubtitle:
        "Original engineering repositories spanning AI-native enterprise platforms, distributed ops infrastructure, spec-driven workflows, and Rust desktop packaging.",
      viewAllProjects: "View all projects",
      skillsEyebrow: "CAPABILITY MATRIX",
      skillsTitle: "AI & Full-Stack Capability Matrix",
      skillsSubtitle:
        "Every skill is backed by a decade of production systems and verifiable open-source code.",
      notesEyebrow: "ENGINEERING NOTES",
      notesTitle: "Architecture Notes & Methodology",
      notesSubtitle:
        "Engineering trade-offs and lessons learned from Forma AI, Spec-Driven Development, and high-availability ops systems.",
      viewAllNotes: "Browse all notes",
      contactEyebrow: "GET IN TOUCH",
      contactTitle: "Open to AI Application Engineering, Architecture & Open Source",
      contactSubtitle:
        "Interested in AI Agent architecture, high-performance full-stack delivery, data pipeline governance, or Forma AI? Reach out via email or ask my AI Twin anytime.",
      copyEmail: "Copy Email",
      copied: "Email Copied",
      askAiBtn: "Launch AI Twin",
    },
    projects: {
      title: "Self-Built Projects & Architecture Cases",
      subtitle:
        "Focused on original open-source projects led by Forma AI, with room to expand future production case studies.",
      filterAll: "All",
      filters: {
        ai: "AI-Native",
        fullstack: "Full-Stack & Ops",
        specs: "AI Methodology",
        desktop: "Rust Desktop",
      },
      flagshipBadge: "Flagship",
      deepDive: "Deep Dive",
      sourceCode: "GitHub Repo",
      backToList: "Back to projects",
      problemTitle: "Core Problem Solved",
      architectureTitle: "Layered System Architecture",
      highlightsTitle: "Key Engineering Highlights",
      stackTitle: "Technology Stack",
      screenshotsTitle: "Product Screenshots",
      screenshotsHint: "Click any screenshot to inspect full-size details.",
      liveStatsLabel: "Live GitHub Status",
    },
    notes: {
      title: "Engineering Notes & Architecture",
      subtitle:
        "Field notes on AI-native platform architecture, Spec-Driven Development, and high-throughput backend systems.",
      readMore: "Read note",
      minRead: "min read",
      backToList: "Back to notes",
      takeawaysTitle: "Key Takeaways",
      relatedProject: "Related Project",
    },
    about: {
      title: "About skyshun",
      subtitle:
        "AI Full-Stack Engineer · AI Application Developer · 10+ Years in High-Performance Services & Data",
      roleTagsLabel: "Identity Tags",
      storyTitle: "Background & Evolution",
      pillarsTitle: "Engineering Pillars",
      principlesTitle: "Core Principles",
      collabTitle: "Collaboration & Exchange",
      collabSubtitle:
        "Reach out via email, GitHub, or X to build reliable, production-grade AI applications together.",
    },
    assistant: {
      title: "Ask SkyShun · AI Twin",
      subtitle: "Grounded strictly in skyshun's verified projects & experience",
      placeholder: "e.g. How does Forma AI work? What is skyshun's 10+ year stack?",
      send: "Send",
      stop: "Stop",
      clear: "Clear",
      close: "Close dialog",
      greeting:
        "Hi! I'm skyshun's AI Twin. Ask me about **Forma AI**, his **10+ years of full-stack & high-performance data experience**, **Server Center**, tech stack, or collaboration.",
      suggestedLabel: "Suggested prompts:",
      suggestedPrompts: [
        "Tell me about the flagship project Forma AI",
        "What is skyshun's 10+ year full-stack & data background?",
        "What makes Server Center and AI Project Specs stand out?",
        "How can I contact skyshun for AI collaboration?",
      ],
      modeLive: "Live LLM Streaming",
      modeFallback: "Structured Knowledge Engine (Instant Offline Mode)",
      sourcesLabel: "Sources",
      shortcut: "Ctrl / ⌘ + K",
    },
    footer: {
      tagline:
        "AI Full-Stack Engineer · Turning AI capabilities into reliable production systems.",
      copyright: "skyshun. All rights reserved.",
    },
    notFound: {
      title: "Page Not Found (404)",
      description:
        "The page you requested does not exist or has moved. Return home or explore the projects.",
      backHome: "Back to Home",
    },
  },
};

export function buildKnowledgeContext() {
  return [
    "# SkyShun Verified Profile Knowledge Base",
    `- Handle: ${profile.handle}`,
    `- Location: ${profile.location.zh} (${profile.location.en})`,
    `- Tags: ${profile.roleTags.zh.join(" / ")} | ${profile.roleTags.en.join(" / ")}`,
    `- GitHub: ${profile.githubUrl} (since ${profile.githubSince})`,
    `- X: ${profile.xUrl} (${profile.xHandle})`,
    `- Email: ${profile.email}`,
    "",
    "## Background",
    ...profile.storyParagraphs.zh.map((p) => `- ${p}`),
    "",
    "## Engineering Pillars",
    ...profile.pillars.map((p) => `- ${p.title.zh}: ${p.summary.zh} [${p.tags.join(", ")}]`),
    "",
    "## Skills",
    ...skillGroups.map((g) => `- ${g.title.zh}: ${g.items.join(", ")} (Proof: ${g.proofName})`),
    "",
    "## Self-Built Projects",
    ...projects.map(
      (p) =>
        `### ${p.name} (${p.slug})${p.flagship ? " [FLAGSHIP]" : ""}\n- Repo: ${p.githubUrl}\n- Tagline: ${p.tagline.zh}\n- Summary: ${p.summary.zh}\n- Stack: ${p.stack.join(", ")}\n- Highlights: ${p.highlights.zh.join(" ; ")}`,
    ),
    "",
    "## Engineering Notes",
    ...notes.map((n) => `- ${n.title.zh} (${n.publishedAt}): ${n.excerpt.zh}`),
    "",
    "## Collaboration",
    ...profile.collaborationAreas.zh.map((c) => `- ${c}`),
  ].join("\n");
}
