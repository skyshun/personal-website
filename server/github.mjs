import { profile, projects } from "../src/data/site-data.mjs";

const CACHE_TTL_MS = 3_600_000; // 1 hour
let cache = {
  expiresAt: 0,
  payload: null,
};

function buildSnapshotPayload() {
  const repos = {};
  for (const p of projects) {
    repos[p.repoName] = {
      name: p.repoName,
      language: p.fallbackLanguage,
      stars: 0,
      pushedAt: p.fallbackUpdatedAt,
      url: p.githubUrl,
    };
  }
  return {
    source: "snapshot",
    handle: profile.handle,
    repos,
  };
}

export async function getGitHubStats() {
  const now = Date.now();
  if (cache.payload && now < cache.expiresAt) {
    return cache.payload;
  }

  const snapshot = buildSnapshotPayload();
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "skyshun-personal-website",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(
      `https://api.github.com/users/${profile.handle}/repos?per_page=100&sort=pushed`,
      { headers, signal: controller.signal },
    );
    clearTimeout(timer);

    if (!res.ok) {
      return snapshot;
    }

    const list = await res.json();
    const repoMap = { ...snapshot.repos };
    if (Array.isArray(list)) {
      for (const item of list) {
        if (item && repoMap[item.name]) {
          repoMap[item.name] = {
            name: item.name,
            language: item.language || repoMap[item.name].language,
            stars: Number(item.stargazers_count || 0),
            pushedAt: typeof item.pushed_at === "string" ? item.pushed_at.slice(0, 10) : repoMap[item.name].pushedAt,
            url: item.html_url || repoMap[item.name].url,
          };
        }
      }
    }

    const livePayload = {
      source: "github-api",
      handle: profile.handle,
      repos: repoMap,
    };
    cache = { expiresAt: now + CACHE_TTL_MS, payload: livePayload };
    return livePayload;
  } catch {
    return snapshot;
  }
}
