import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isLiveAiConfigured, streamAssistantResponse } from "./assistant.mjs";
import { getGitHubStats } from "./github.mjs";
import { SlidingWindowLimiter } from "./rate-limit.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' https://avatars.githubusercontent.com data:; connect-src 'self'; font-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
};

const limiter = new SlidingWindowLimiter({
  maxPerMinute: Number(process.env.ASSISTANT_RPM_LIMIT || 10),
  maxPerHour: Number(process.env.ASSISTANT_RPH_LIMIT || 40),
});

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 16_384) {
  let total = 0;
  const chunks = [];
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      throw Object.assign(new Error("Payload too large"), { statusCode: 413 });
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Invalid JSON body"), { statusCode: 400 });
  }
}

function validateAssistantPayload(body) {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }
  const locale = body.locale === "en" ? "en" : "zh";
  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 12) {
    return { error: "Messages must contain 1 to 12 entries." };
  }

  const sanitized = [];
  for (const item of body.messages) {
    if (!item || typeof item !== "object") {
      return { error: "Invalid message item." };
    }
    if (item.role !== "user" && item.role !== "assistant") {
      return { error: "Only user and assistant roles are permitted." };
    }
    if (typeof item.content !== "string") {
      return { error: "Message content must be a string." };
    }
    const content = item.content.trim();
    if (content.length === 0 || content.length > 500) {
      return { error: "Message content must be between 1 and 500 characters." };
    }
    sanitized.push({ role: item.role, content });
  }

  if (!sanitized.some((m) => m.role === "user")) {
    return { error: "At least one user message is required." };
  }

  return { locale, messages: sanitized };
}

function resolveStaticFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  // Normalize and prevent directory traversal
  const normalized = path.posix.normalize(decoded);
  if (normalized.includes("..")) return null;

  const candidates = [];
  if (normalized === "/") {
    candidates.push(path.join(distDir, "index.html"));
  } else {
    const cleanRel = normalized.replace(/^\/+/, "");
    candidates.push(path.join(distDir, cleanRel));
    candidates.push(path.join(distDir, cleanRel, "index.html"));
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(distDir)) continue;
    if (existsSync(resolved) && statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const method = req.method || "GET";
    const parsedUrl = new URL(req.url || "/", "http://localhost");
    const pathname = parsedUrl.pathname;

    // 1. Health endpoint for Google Cloud Run Startup/Liveness probes
    if (pathname === "/api/health" && method === "GET") {
      return sendJson(res, 200, {
        status: "ok",
        service: "skyshun-personal-website",
        aiMode: isLiveAiConfigured() ? "live" : "fallback",
        timestamp: new Date().toISOString(),
      });
    }

    // 2. Cached GitHub metadata endpoint
    if (pathname === "/api/github" && method === "GET") {
      const stats = await getGitHubStats();
      return sendJson(res, 200, stats, {
        "Cache-Control": "public, max-age=300",
      });
    }

    // 3. AI Personal Twin streaming SSE endpoint
    if (pathname === "/api/assistant" && method === "POST") {
      const ip = getClientIp(req);
      const rate = limiter.check(ip);
      if (!rate.allowed) {
        return sendJson(
          res,
          429,
          { error: "Too many requests. Please wait a moment before trying again." },
          { "Retry-After": String(rate.retryAfterSeconds) },
        );
      }

      try {
        const body = await readJsonBody(req);
        const validated = validateAssistantPayload(body);
        if (validated.error) {
          return sendJson(res, 400, { error: validated.error });
        }
        return await streamAssistantResponse({
          req,
          res,
          messages: validated.messages,
          locale: validated.locale,
        });
      } catch (err) {
        return sendJson(res, err.statusCode || 400, {
          error: err.message || "Bad request",
        });
      }
    }

    if (method !== "GET" && method !== "HEAD") {
      return sendJson(res, 405, { error: "Method Not Allowed" });
    }

    // 4. Static HTML5 & asset serving
    const filePath = resolveStaticFile(pathname);
    if (filePath) {
      const ext = path.extname(filePath).toLowerCase();
      const isHtml = ext === ".html";
      const cacheControl = isHtml
        ? "public, max-age=300, stale-while-revalidate=86400"
        : "public, max-age=86400";

      res.writeHead(200, {
        ...SECURITY_HEADERS,
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": cacheControl,
      });
      if (method === "HEAD") {
        res.end();
        return;
      }
      createReadStream(filePath).pipe(res);
      return;
    }

    // 5. Friendly HTML5 404 page
    const notFoundPath = path.join(distDir, "404.html");
    if (existsSync(notFoundPath)) {
      res.writeHead(404, {
        ...SECURITY_HEADERS,
        "Content-Type": "text/html; charset=utf-8",
      });
      if (method === "HEAD") {
        res.end();
        return;
      }
      createReadStream(notFoundPath).pipe(res);
      return;
    }

    sendJson(res, 404, { error: "Not Found" });
  });
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const port = Number(process.env.PORT || 8080);
  const host = process.env.HOSTNAME || "0.0.0.0";
  const server = createAppServer();
  server.listen(port, host, () => {
    console.log(
      `skyshun personal website listening on http://${host}:${port} (AI mode: ${isLiveAiConfigured() ? "live" : "fallback"})`,
    );
  });
}
