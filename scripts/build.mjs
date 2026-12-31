import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { notes, profile, projects, skillGroups, uiText } from "../src/data/site-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const assetsSrcDir = path.join(rootDir, "src", "assets");
const siteUrl = (process.env.SITE_URL || "https://skyshun-726978830177.asia-east1.run.app").replace(/\/+$/, "");

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function localizedPath(locale, subpath = "") {
  const clean = subpath.replace(/^\/+|\/+$/g, "");
  if (locale === "zh") {
    return clean ? `/${clean}/` : "/";
  }
  return clean ? `/en/${clean}/` : "/en/";
}

function fullUrl(routePath) {
  return `${siteUrl}${routePath}`;
}

function renderIcon(name) {
  const icons = {
    sparkles: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg>`,
    github: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`,
    arrowRight: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    external: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    sun: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    mail: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    copy: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    xClose: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    menu: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  };
  return icons[name] || "";
}

function renderLayout({
  locale,
  activeNav,
  subpath,
  title,
  description,
  ogType = "website",
  jsonLd = [],
  bodyHtml,
}) {
  const t = uiText[locale];
  const otherLocale = locale === "zh" ? "en" : "zh";
  const currentPath = localizedPath(locale, subpath);
  const zhPath = localizedPath("zh", subpath);
  const enPath = localizedPath("en", subpath);
  const canonicalUrl = fullUrl(currentPath);

  const navItems = [
    { id: "home", label: t.nav.home, href: localizedPath(locale) },
    { id: "projects", label: t.nav.projects, href: localizedPath(locale, "projects") },
    { id: "notes", label: t.nav.notes, href: localizedPath(locale, "notes") },
    { id: "about", label: t.nav.about, href: localizedPath(locale, "about") },
  ];

  const baseSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.displayName,
      alternateName: "SkyShun",
      url: fullUrl("/"),
      image: profile.avatarUrl,
      email: `mailto:${profile.email}`,
      jobTitle: locale === "zh" ? "AI 全栈开发工程师 / AI 应用开发" : "AI Full-Stack Engineer & AI Application Developer",
      address: {
        "@type": "PostalAddress",
        addressRegion: "JiangXi",
        addressCountry: "CN",
      },
      sameAs: [profile.githubUrl, profile.xUrl],
      knowsAbout: [
        "AI Application Development",
        "AI Agents",
        "Metadata-Driven Architecture",
        "PHP",
        "Go",
        "Python",
        "TypeScript",
        "Rust",
        "High-Performance Backend Services",
        "Large-Scale Data Processing",
      ],
    },
    ...jsonLd,
  ];

  const assistantConfig = JSON.stringify({
    locale,
    greeting: t.assistant.greeting,
    modeLive: t.assistant.modeLive,
    modeFallback: t.assistant.modeFallback,
    sourcesLabel: t.assistant.sourcesLabel,
    send: t.assistant.send,
    stop: t.assistant.stop,
    copied: t.sections.copied,
    copyEmail: t.sections.copyEmail,
  });

  return `<!DOCTYPE html>
<html lang="${t.langAttr}" data-locale="${locale}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light dark" />
  <script>
    try {
      var saved = localStorage.getItem("color-scheme");
      var meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) {
        meta.content = saved === "light" || saved === "dark" ? saved : "dark";
      }
    } catch (e) {}
  </script>
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="keywords" content="${esc(t.keywords)}" />
  <meta name="author" content="${esc(profile.displayName)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="zh-CN" href="${esc(fullUrl(zhPath))}" />
  <link rel="alternate" hreflang="en" href="${esc(fullUrl(enPath))}" />
  <link rel="alternate" hreflang="x-default" href="${esc(fullUrl(zhPath))}" />
  <meta property="og:type" content="${esc(ogType)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="skyshun" />
  <meta property="og:locale" content="${t.ogLocale}" />
  <meta property="og:image" content="${esc(fullUrl("/assets/og-card.svg"))}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:creator" content="${esc(profile.xHandle)}" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <link rel="stylesheet" href="/assets/styles.css" />
  <script type="application/ld+json">${JSON.stringify(baseSchemas)}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">${locale === "zh" ? "跳转到主要内容" : "Skip to main content"}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${localizedPath(locale)}" aria-label="skyshun home">
        <span class="brand-mark" aria-hidden="true">S</span>
        <span class="brand-text">skyshun</span>
        <span class="status-dot" title="${locale === "zh" ? "开放技术与 AI 合作交流" : "Open to technical & AI collaboration"}"></span>
      </a>

      <nav class="site-nav" aria-label="${locale === "zh" ? "主导航" : "Primary navigation"}">
        ${navItems
          .map(
            (item) =>
              `<a class="nav-link${activeNav === item.id ? " is-active" : ""}" href="${item.href}"${activeNav === item.id ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`,
          )
          .join("\n        ")}
      </nav>

      <div class="header-actions">
        <button type="button" class="btn btn-ai btn-sm" data-open-assistant>
          ${renderIcon("sparkles")}
          <span>${esc(t.nav.askAi)}</span>
          <kbd class="kbd">${esc(t.assistant.shortcut)}</kbd>
        </button>
        <a class="btn btn-ghost btn-sm" href="${localizedPath(otherLocale, subpath)}" hreflang="${otherLocale === "zh" ? "zh-CN" : "en"}" aria-label="${esc(t.nav.langSwitchLabel)}">${esc(t.nav.langSwitch)}</a>
        <button type="button" class="btn btn-icon" data-theme-toggle aria-label="${esc(t.nav.themeToLight)}">
          <span class="theme-icon-to-light">${renderIcon("sun")}<span class="sr-only">${esc(t.nav.themeToLight)}</span></span>
          <span class="theme-icon-to-dark">${renderIcon("moon")}<span class="sr-only">${esc(t.nav.themeToDark)}</span></span>
        </button>
        <a class="btn btn-icon" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer" aria-label="GitHub @skyshun">
          ${renderIcon("github")}
        </a>
        <button type="button" class="btn btn-icon mobile-menu-btn" data-mobile-menu-toggle aria-expanded="false" aria-controls="mobile-nav" aria-label="${esc(t.nav.menuOpen)}">
          ${renderIcon("menu")}
        </button>
      </div>
    </div>

    <nav id="mobile-nav" class="mobile-nav" hidden aria-label="${locale === "zh" ? "移动端导航" : "Mobile navigation"}">
      <div class="container mobile-nav-inner">
        ${navItems
          .map(
            (item) =>
              `<a class="mobile-nav-link${activeNav === item.id ? " is-active" : ""}" href="${item.href}">${esc(item.label)}</a>`,
          )
          .join("\n        ")}
        <button type="button" class="btn btn-ai mobile-ai-btn" data-open-assistant>
          ${renderIcon("sparkles")}
          <span>${esc(t.nav.askAi)}</span>
        </button>
      </div>
    </nav>
  </header>

  <main id="main-content" class="site-main">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <div class="brand-row">
          <span class="brand-mark" aria-hidden="true">S</span>
          <strong>skyshun</strong>
        </div>
        <p class="muted">${esc(t.footer.tagline)}</p>
      </div>
      <div class="footer-links">
        <a href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${profile.xUrl}" target="_blank" rel="noopener noreferrer">X (${esc(profile.xHandle)})</a>
        <a href="mailto:${profile.email}">${esc(profile.email)}</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <small>&copy; 2026 ${esc(t.footer.copyright)}</small>
    </div>
  </footer>

  <!-- Floating AI Twin Launcher -->
  <button type="button" class="fab-assistant" data-open-assistant aria-label="${esc(t.nav.askAi)}">
    ${renderIcon("sparkles")}
    <span>${esc(t.nav.askAi)}</span>
  </button>

  <!-- Ask SkyShun AI Twin Dialog -->
  <dialog id="ai-assistant-dialog" class="assistant-dialog" closedby="any" aria-labelledby="ai-dialog-title">
    <div class="assistant-shell">
      <header class="assistant-header">
        <div>
          <h1 id="ai-dialog-title" class="assistant-title">${renderIcon("sparkles")}<span>${esc(t.assistant.title)}</span></h1>
          <p class="assistant-subtitle">${esc(t.assistant.subtitle)}</p>
        </div>
        <div class="assistant-header-actions">
          <button type="button" class="btn btn-ghost btn-xs" data-assistant-clear>${esc(t.assistant.clear)}</button>
          <button type="button" class="btn btn-icon" data-assistant-close aria-label="${esc(t.assistant.close)}">
            ${renderIcon("xClose")}
          </button>
        </div>
      </header>

      <div class="assistant-status-bar">
        <span class="assistant-mode-pill" data-assistant-mode>${esc(t.assistant.modeFallback)}</span>
      </div>

      <div class="assistant-messages" data-assistant-messages aria-live="polite"></div>

      <div class="assistant-suggestions" data-assistant-suggestions>
        <span class="suggestions-label">${esc(t.assistant.suggestedLabel)}</span>
        <div class="suggestions-grid">
          ${t.assistant.suggestedPrompts
            .map((prompt) => `<button type="button" class="suggestion-chip" data-suggested-prompt="${esc(prompt)}">${esc(prompt)}</button>`)
            .join("\n          ")}
        </div>
      </div>

      <form class="assistant-form" data-assistant-form>
        <label class="sr-only" for="assistant-input">${esc(t.assistant.placeholder)}</label>
        <input
          id="assistant-input"
          name="prompt"
          type="text"
          maxlength="500"
          autocomplete="off"
          autofocus
          placeholder="${esc(t.assistant.placeholder)}"
          required
        />
        <button type="submit" class="btn btn-primary" data-assistant-submit>${esc(t.assistant.send)}</button>
      </form>
    </div>
  </dialog>

  <!-- Native Lightbox Dialog for Project Screenshots -->
  <dialog id="lightbox-dialog" class="lightbox-dialog" closedby="any" aria-labelledby="lightbox-caption">
    <div class="lightbox-shell">
      <div class="lightbox-bar">
        <p id="lightbox-caption" class="lightbox-caption" data-lightbox-caption></p>
        <button type="button" class="btn btn-icon" data-lightbox-close aria-label="${esc(t.assistant.close)}">
          ${renderIcon("xClose")}
        </button>
      </div>
      <div class="lightbox-stage">
        <img src="" alt="" data-lightbox-img />
      </div>
    </div>
  </dialog>

  <script id="site-config" type="application/json">${assistantConfig}</script>
  <script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

function renderProjectCard(project, locale, isBentoFeatured = false) {
  const t = uiText[locale];
  const detailHref = localizedPath(locale, `projects/${project.slug}`);
  return `
  <article class="card project-card${isBentoFeatured && project.flagship ? " is-flagship" : ""}" data-category="${project.category}" data-repo="${project.repoName}">
    <div class="project-card-top">
      <div class="tag-row">
        ${project.flagship ? `<span class="badge badge-ai">${esc(t.projects.flagshipBadge)}</span>` : ""}
        <span class="badge">${esc(project.categoryLabel[locale])}</span>
      </div>
      <span class="repo-meta" data-repo-meta="${project.repoName}">
        <span class="lang-pill">${esc(project.fallbackLanguage)}</span>
        <span class="meta-date">${esc(project.fallbackUpdatedAt)}</span>
      </span>
    </div>

    <h3 class="project-title"><a href="${detailHref}">${esc(project.name)}</a></h3>
    <p class="project-tagline">${esc(project.tagline[locale])}</p>
    ${
      project.coverImage
        ? `<a class="project-cover" href="${detailHref}" aria-label="${esc(project.name)}">
      <img src="${esc(project.coverImage)}" alt="${esc(project.name)} — ${esc(project.tagline[locale])}" loading="lazy" decoding="async" />
    </a>`
        : ""
    }
    <p class="project-summary">${esc(project.summary[locale])}</p>

    <ul class="metric-strip" aria-label="${locale === "zh" ? "项目关键指标" : "Project metrics"}">
      ${project.metrics
        .slice(0, isBentoFeatured ? 4 : 3)
        .map(
          (m) =>
            `<li><strong>${esc(m.value)}</strong><span>${esc(m.label[locale])}</span></li>`,
        )
        .join("")}
    </ul>

    <ul class="stack-pills">
      ${project.stack
        .slice(0, isBentoFeatured ? 6 : 5)
        .map((s) => `<li>${esc(s)}</li>`)
        .join("")}
    </ul>

    <div class="card-actions">
      <a class="btn btn-primary btn-sm" href="${detailHref}">
        <span>${esc(t.projects.deepDive)}</span>
        ${renderIcon("arrowRight")}
      </a>
      <a class="btn btn-secondary btn-sm" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">
        ${renderIcon("github")}
        <span>${esc(t.projects.sourceCode)}</span>
      </a>
    </div>
  </article>`;
}

function renderHomePage(locale) {
  const t = uiText[locale];
  const bodyHtml = `
    <section class="hero-section">
      <div class="container hero-inner">
        <p class="eyebrow-pill">
          <span class="pulse-dot" aria-hidden="true"></span>
          <span>${esc(t.hero.badge)}</span>
        </p>

        <h1 class="hero-title">
          <span>${esc(t.hero.titleLine1)}</span>
          <span class="gradient-text">${esc(t.hero.titleLine2)}</span>
        </h1>

        <p class="hero-subtitle">${esc(t.hero.subtitle)}</p>

        <div class="role-chip-row" aria-label="${esc(t.about.roleTagsLabel)}">
          ${profile.roleTags[locale].map((tag) => `<span class="role-chip">${esc(tag)}</span>`).join("")}
        </div>

        <div class="hero-cta">
          <button type="button" class="btn btn-ai btn-lg" data-open-assistant>
            ${renderIcon("sparkles")}
            <span>${esc(t.hero.ctaPrimary)}</span>
          </button>
          <a class="btn btn-secondary btn-lg" href="#featured-works">
            <span>${esc(t.hero.ctaSecondary)}</span>
            ${renderIcon("arrowRight")}
          </a>
        </div>

        <dl class="hero-stats">
          ${t.hero.stats
            .map(
              (item) => `
          <div class="stat-card">
            <dt>${esc(item.label)}</dt>
            <dd>${esc(item.value)}</dd>
          </div>`,
            )
            .join("")}
        </dl>
      </div>
    </section>

    <section id="featured-works" class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">${esc(t.sections.flagshipEyebrow)}</p>
            <h2 class="section-title">${esc(t.sections.flagshipTitle)}</h2>
            <p class="section-subtitle">${esc(t.sections.flagshipSubtitle)}</p>
          </div>
          <a class="section-link" href="${localizedPath(locale, "projects")}">
            <span>${esc(t.sections.viewAllProjects)}</span>
            ${renderIcon("arrowRight")}
          </a>
        </div>

        <div class="bento-grid">
          ${projects.map((p) => renderProjectCard(p, locale, true)).join("")}
        </div>
      </div>
    </section>

    <section class="section section-alt">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">${esc(t.sections.skillsEyebrow)}</p>
            <h2 class="section-title">${esc(t.sections.skillsTitle)}</h2>
            <p class="section-subtitle">${esc(t.sections.skillsSubtitle)}</p>
          </div>
        </div>

        <div class="skills-grid">
          ${skillGroups
            .map(
              (group) => `
          <article class="card skill-card accent-${group.accent}">
            <h3>${esc(group.title[locale])}</h3>
            <p class="muted">${esc(group.subtitle[locale])}</p>
            <ul class="stack-pills">
              ${group.items.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
            <a class="proof-link" href="${esc(group.proofUrl)}" target="_blank" rel="noopener noreferrer">
              ${renderIcon("github")}
              <span>${locale === "zh" ? "代表实证：" : "Verified in: "}${esc(group.proofName)}</span>
              ${renderIcon("external")}
            </a>
          </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="section-eyebrow">${esc(t.sections.notesEyebrow)}</p>
            <h2 class="section-title">${esc(t.sections.notesTitle)}</h2>
            <p class="section-subtitle">${esc(t.sections.notesSubtitle)}</p>
          </div>
          <a class="section-link" href="${localizedPath(locale, "notes")}">
            <span>${esc(t.sections.viewAllNotes)}</span>
            ${renderIcon("arrowRight")}
          </a>
        </div>

        <div class="notes-grid">
          ${notes
            .map(
              (note) => `
          <article class="card note-card">
            <div class="note-meta">
              <time datetime="${note.publishedAt}">${note.publishedAt}</time>
              <span>${note.readingMinutes} ${esc(t.notes.minRead)}</span>
            </div>
            <h3><a href="${localizedPath(locale, `notes/${note.slug}`)}">${esc(note.title[locale])}</a></h3>
            <p class="muted">${esc(note.excerpt[locale])}</p>
            <div class="tag-row">
              ${note.tags.map((tag) => `<span class="badge">${esc(tag)}</span>`).join("")}
            </div>
          </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="contact-banner">
          <div class="contact-copy">
            <p class="section-eyebrow">${esc(t.sections.contactEyebrow)}</p>
            <h2 class="section-title">${esc(t.sections.contactTitle)}</h2>
            <p class="section-subtitle">${esc(t.sections.contactSubtitle)}</p>
          </div>
          <div class="contact-actions">
            <button type="button" class="btn btn-ai btn-lg" data-open-assistant>
              ${renderIcon("sparkles")}
              <span>${esc(t.sections.askAiBtn)}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-lg" data-copy-email="${esc(profile.email)}">
              ${renderIcon("copy")}
              <span data-copy-label>${esc(t.sections.copyEmail)} (${esc(profile.email)})</span>
            </button>
            <a class="btn btn-ghost btn-lg" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">
              ${renderIcon("github")}
              <span>GitHub</span>
              ${renderIcon("external")}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    locale,
    activeNav: "home",
    subpath: "",
    title: t.siteTitle,
    description: t.siteDescription,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: t.siteTitle,
        url: fullUrl(localizedPath(locale)),
        inLanguage: t.langAttr,
      },
    ],
    bodyHtml,
  });
}

function renderProjectsListPage(locale) {
  const t = uiText[locale];
  const filterEntries = [
    { key: "all", label: t.projects.filterAll },
    { key: "ai", label: t.projects.filters.ai },
    { key: "fullstack", label: t.projects.filters.fullstack },
    { key: "specs", label: t.projects.filters.specs },
    { key: "desktop", label: t.projects.filters.desktop },
  ];

  const bodyHtml = `
    <section class="page-hero">
      <div class="container">
        <p class="section-eyebrow">OPEN SOURCE PORTFOLIO</p>
        <h1 class="page-title">${esc(t.projects.title)}</h1>
        <p class="page-subtitle">${esc(t.projects.subtitle)}</p>

        <div class="filter-bar" role="toolbar" aria-label="${locale === "zh" ? "按分类筛选项目" : "Filter projects by category"}">
          ${filterEntries
            .map(
              (f, idx) =>
                `<button type="button" class="filter-btn${idx === 0 ? " is-active" : ""}" data-project-filter="${f.key}" aria-pressed="${idx === 0 ? "true" : "false"}">${esc(f.label)}</button>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="projects-list-grid" data-projects-grid>
          ${projects.map((p) => renderProjectCard(p, locale, false)).join("")}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    locale,
    activeNav: "projects",
    subpath: "projects",
    title: `${t.projects.title} · skyshun`,
    description: t.projects.subtitle,
    bodyHtml,
  });
}

function renderProjectDetailPage(project, locale) {
  const t = uiText[locale];
  const bodyHtml = `
    <article class="detail-page">
      <header class="page-hero">
        <div class="container detail-container">
          <a class="back-link" href="${localizedPath(locale, "projects")}">&larr; ${esc(t.projects.backToList)}</a>
          <div class="tag-row">
            ${project.flagship ? `<span class="badge badge-ai">${esc(t.projects.flagshipBadge)}</span>` : ""}
            <span class="badge">${esc(project.categoryLabel[locale])}</span>
            <span class="repo-meta" data-repo-meta="${project.repoName}">
              <span class="lang-pill">${esc(project.fallbackLanguage)}</span>
              <span class="meta-date">${esc(project.fallbackUpdatedAt)}</span>
            </span>
          </div>
          <h1 class="page-title">${esc(project.name)}</h1>
          <p class="page-subtitle">${esc(project.tagline[locale])}</p>

          <div class="detail-actions">
            <a class="btn btn-primary" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">
              ${renderIcon("github")}
              <span>${esc(t.projects.sourceCode)}</span>
              ${renderIcon("external")}
            </a>
            <button type="button" class="btn btn-ai" data-open-assistant data-prefill-prompt="${esc(locale === "zh" ? `请详细介绍 ${project.name} 的架构设计与核心亮点` : `Tell me about ${project.name}'s architecture and highlights`)}">
              ${renderIcon("sparkles")}
              <span>${locale === "zh" ? `向 AI 提问 ${project.name}` : `Ask AI about ${project.name}`}</span>
            </button>
          </div>

          <dl class="detail-metrics">
            ${project.metrics
              .map(
                (m) => `
            <div class="stat-card">
              <dt>${esc(m.label[locale])}</dt>
              <dd>${esc(m.value)}</dd>
            </div>`,
              )
              .join("")}
          </dl>
        </div>
      </header>

      <div class="container detail-container detail-body">
        <section class="detail-section">
          <h2>${esc(t.projects.problemTitle)}</h2>
          <p class="lead-text">${esc(project.problemSolved[locale])}</p>
          <p>${esc(project.summary[locale])}</p>
        </section>

        <section class="detail-section">
          <h2>${esc(t.projects.architectureTitle)}</h2>
          <div class="arch-stack">
            ${project.architecture
              .map(
                (node) => `
            <div class="arch-layer">
              <h3>${esc(node.layer[locale])}</h3>
              <ul>
                ${node.items.map((item) => `<li>${esc(item)}</li>`).join("")}
              </ul>
            </div>`,
              )
              .join("")}
          </div>
        </section>

        <section class="detail-section">
          <h2>${esc(t.projects.highlightsTitle)}</h2>
          <ul class="highlight-list">
            ${project.highlights[locale].map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </section>

        <section class="detail-section">
          <h2>${esc(t.projects.stackTitle)}</h2>
          <ul class="stack-pills stack-pills-lg">
            ${project.stack.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </section>

        ${
          project.screenshotSlots.length > 0
            ? `
        <section class="detail-section">
          <h2>${esc(t.projects.screenshotsTitle)}</h2>
          <p class="muted">${esc(t.projects.screenshotsHint)}</p>
          <div class="screenshot-grid">
            ${project.screenshotSlots
              .map(
                (slot) => `
            <figure class="screenshot-slot">
              <button type="button" class="screenshot-trigger" data-lightbox-src="${esc(slot.src)}" data-lightbox-alt="${esc(slot.caption[locale])}">
                <img class="screenshot-img" src="${esc(slot.src)}" alt="${esc(slot.caption[locale])}" loading="lazy" decoding="async" />
              </button>
              <figcaption>${esc(slot.caption[locale])}</figcaption>
            </figure>`,
              )
              .join("")}
          </div>
        </section>`
            : ""
        }
      </div>
    </article>
  `;

  return renderLayout({
    locale,
    activeNav: "projects",
    subpath: `projects/${project.slug}`,
    title: `${project.name} · ${project.tagline[locale]} · skyshun`,
    description: project.summary[locale],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.summary[locale],
        codeRepository: project.githubUrl,
        programmingLanguage: project.stack,
        author: { "@type": "Person", name: profile.displayName },
      },
    ],
    bodyHtml,
  });
}

function renderNotesListPage(locale) {
  const t = uiText[locale];
  const bodyHtml = `
    <section class="page-hero">
      <div class="container">
        <p class="section-eyebrow">ENGINEERING NOTES</p>
        <h1 class="page-title">${esc(t.notes.title)}</h1>
        <p class="page-subtitle">${esc(t.notes.subtitle)}</p>
      </div>
    </section>

    <section class="section">
      <div class="container detail-container">
        <div class="notes-stack">
          ${notes
            .map(
              (note) => `
          <article class="card note-row-card">
            <div class="note-meta">
              <time datetime="${note.publishedAt}">${note.publishedAt}</time>
              <span>${note.readingMinutes} ${esc(t.notes.minRead)}</span>
            </div>
            <h2><a href="${localizedPath(locale, `notes/${note.slug}`)}">${esc(note.title[locale])}</a></h2>
            <p class="muted">${esc(note.excerpt[locale])}</p>
            <div class="note-row-footer">
              <div class="tag-row">
                ${note.tags.map((tag) => `<span class="badge">${esc(tag)}</span>`).join("")}
              </div>
              <a class="section-link" href="${localizedPath(locale, `notes/${note.slug}`)}">
                <span>${esc(t.notes.readMore)}</span>
                ${renderIcon("arrowRight")}
              </a>
            </div>
          </article>`,
            )
            .join("")}
        </div>
      </div>
    </section>
  `;

  return renderLayout({
    locale,
    activeNav: "notes",
    subpath: "notes",
    title: `${t.notes.title} · skyshun`,
    description: t.notes.subtitle,
    bodyHtml,
  });
}

function renderNoteDetailPage(note, locale) {
  const t = uiText[locale];
  const related = projects.find((p) => p.slug === note.relatedProjectSlug);
  const bodyHtml = `
    <article class="detail-page">
      <header class="page-hero">
        <div class="container prose-container">
          <a class="back-link" href="${localizedPath(locale, "notes")}">&larr; ${esc(t.notes.backToList)}</a>
          <div class="note-meta">
            <time datetime="${note.publishedAt}">${note.publishedAt}</time>
            <span>${note.readingMinutes} ${esc(t.notes.minRead)}</span>
          </div>
          <h1 class="page-title">${esc(note.title[locale])}</h1>
          <p class="page-subtitle">${esc(note.excerpt[locale])}</p>
          <div class="tag-row">
            ${note.tags.map((tag) => `<span class="badge">${esc(tag)}</span>`).join("")}
          </div>
        </div>
      </header>

      <div class="container prose-container detail-body">
        <aside class="callout-box">
          <h2>${esc(t.notes.takeawaysTitle)}</h2>
          <ul class="highlight-list">
            ${note.takeaways[locale].map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </aside>

        ${note.sections
          .map(
            (section) => `
        <section class="prose-section">
          <h2>${esc(section.heading[locale])}</h2>
          ${section.paragraphs[locale].map((p) => `<p>${esc(p)}</p>`).join("")}
        </section>`,
          )
          .join("")}

        ${
          related
            ? `
        <aside class="related-card">
          <div>
            <p class="section-eyebrow">${esc(t.notes.relatedProject)}</p>
            <h3>${esc(related.name)}</h3>
            <p class="muted">${esc(related.tagline[locale])}</p>
          </div>
          <a class="btn btn-primary btn-sm" href="${localizedPath(locale, `projects/${related.slug}`)}">
            <span>${esc(t.projects.deepDive)}</span>
            ${renderIcon("arrowRight")}
          </a>
        </aside>`
            : ""
        }
      </div>
    </article>
  `;

  return renderLayout({
    locale,
    activeNav: "notes",
    subpath: `notes/${note.slug}`,
    title: `${note.title[locale]} · skyshun`,
    description: note.excerpt[locale],
    ogType: "article",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: note.title[locale],
        description: note.excerpt[locale],
        datePublished: note.publishedAt,
        inLanguage: t.langAttr,
        author: { "@type": "Person", name: profile.displayName },
      },
    ],
    bodyHtml,
  });
}

function renderAboutPage(locale) {
  const t = uiText[locale];
  const bodyHtml = `
    <section class="page-hero">
      <div class="container detail-container">
        <div class="about-hero-row">
          <img class="avatar-lg" src="${profile.avatarUrl}" alt="skyshun avatar" width="88" height="88" loading="eager" decoding="async" />
          <div>
            <p class="section-eyebrow">${esc(profile.location[locale])} · GITHUB SINCE ${profile.githubSince}</p>
            <h1 class="page-title">${esc(t.about.title)}</h1>
            <p class="page-subtitle">${esc(t.about.subtitle)}</p>
          </div>
        </div>
        <div class="role-chip-row" aria-label="${esc(t.about.roleTagsLabel)}">
          ${profile.roleTags[locale].map((tag) => `<span class="role-chip">${esc(tag)}</span>`).join("")}
        </div>
      </div>
    </section>

    <div class="container detail-container detail-body">
      <section class="detail-section">
        <h2>${esc(t.about.storyTitle)}</h2>
        <div class="prose-flow">
          ${profile.storyParagraphs[locale].map((p) => `<p>${esc(p)}</p>`).join("")}
        </div>
      </section>

      <section class="detail-section">
        <h2>${esc(t.about.pillarsTitle)}</h2>
        <div class="timeline">
          ${profile.pillars
            .map(
              (pillar) => `
          <article class="card timeline-card">
            <p class="timeline-period">${esc(pillar.period[locale])}</p>
            <h3>${esc(pillar.title[locale])}</h3>
            <p class="muted">${esc(pillar.summary[locale])}</p>
            <ul class="stack-pills">
              ${pillar.tags.map((tag) => `<li>${esc(tag)}</li>`).join("")}
            </ul>
          </article>`,
            )
            .join("")}
        </div>
      </section>

      <section class="detail-section">
        <h2>${esc(t.about.principlesTitle)}</h2>
        <div class="principles-grid">
          ${profile.principles
            .map(
              (item) => `
          <article class="card">
            <h3>${esc(item.title[locale])}</h3>
            <p class="muted">${esc(item.description[locale])}</p>
          </article>`,
            )
            .join("")}
        </div>
      </section>

      <section class="detail-section">
        <div class="contact-banner">
          <div class="contact-copy">
            <h2>${esc(t.about.collabTitle)}</h2>
            <p class="muted">${esc(t.about.collabSubtitle)}</p>
            <ul class="highlight-list">
              ${profile.collaborationAreas[locale].map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="contact-actions">
            <button type="button" class="btn btn-secondary" data-copy-email="${esc(profile.email)}">
              ${renderIcon("mail")}
              <span data-copy-label>${esc(profile.email)}</span>
            </button>
            <a class="btn btn-primary" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">
              ${renderIcon("github")}
              <span>github.com/skyshun</span>
            </a>
            <a class="btn btn-ghost" href="${profile.xUrl}" target="_blank" rel="noopener noreferrer">
              <span>X ${esc(profile.xHandle)}</span>
              ${renderIcon("external")}
            </a>
          </div>
        </div>
      </section>
    </div>
  `;

  return renderLayout({
    locale,
    activeNav: "about",
    subpath: "about",
    title: `${t.about.title} · skyshun`,
    description: t.about.subtitle,
    bodyHtml,
  });
}

function renderNotFoundPage() {
  const t = uiText.zh;
  return renderLayout({
    locale: "zh",
    activeNav: "",
    subpath: "",
    title: `${t.notFound.title} · skyshun`,
    description: t.notFound.description,
    bodyHtml: `
      <section class="page-hero not-found">
        <div class="container">
          <p class="section-eyebrow">HTTP 404</p>
          <h1 class="page-title">${esc(t.notFound.title)}</h1>
          <p class="page-subtitle">${esc(t.notFound.description)}</p>
          <div class="hero-cta">
            <a class="btn btn-primary" href="/">${esc(t.notFound.backHome)}</a>
            <a class="btn btn-secondary" href="/en/">English Home</a>
          </div>
        </div>
      </section>
    `,
  });
}

async function writePage(routePath, html) {
  const rel = routePath === "/" ? "index.html" : path.join(routePath.replace(/^\/+|\/+$/g, ""), "index.html");
  const target = path.join(distDir, rel);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
}

async function main() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(path.join(distDir, "assets"), { recursive: true });
  await cp(assetsSrcDir, path.join(distDir, "assets"), { recursive: true });
  await cp(path.join(assetsSrcDir, "favicon.svg"), path.join(distDir, "favicon.svg"));

  const sitemapUrls = [];
  const today = new Date().toISOString().slice(0, 10);

  for (const locale of ["zh", "en"]) {
    const pages = [
      { route: localizedPath(locale), html: renderHomePage(locale), priority: "1.0" },
      { route: localizedPath(locale, "projects"), html: renderProjectsListPage(locale), priority: "0.9" },
      { route: localizedPath(locale, "notes"), html: renderNotesListPage(locale), priority: "0.8" },
      { route: localizedPath(locale, "about"), html: renderAboutPage(locale), priority: "0.8" },
    ];

    for (const project of projects) {
      pages.push({
        route: localizedPath(locale, `projects/${project.slug}`),
        html: renderProjectDetailPage(project, locale),
        priority: project.flagship ? "0.95" : "0.8",
      });
    }

    for (const note of notes) {
      pages.push({
        route: localizedPath(locale, `notes/${note.slug}`),
        html: renderNoteDetailPage(note, locale),
        priority: "0.75",
      });
    }

    for (const page of pages) {
      await writePage(page.route, page.html);
      sitemapUrls.push({ loc: fullUrl(page.route), lastmod: today, priority: page.priority });
    }
  }

  await writeFile(path.join(distDir, "404.html"), renderNotFoundPage(), "utf8");

  const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  await writeFile(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (entry) =>
      `  <url>\n    <loc>${esc(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <priority>${entry.priority}</priority>\n  </url>`,
  )
  .join("\n")}
</urlset>
`;
  await writeFile(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  console.log(`Built ${sitemapUrls.length} semantic HTML5 pages + sitemap.xml + robots.txt into dist/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
