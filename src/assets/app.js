(() => {
  const configEl = document.getElementById("site-config");
  const config = configEl ? JSON.parse(configEl.textContent || "{}") : { locale: "zh" };

  /* --------------------------------------------------------------------------
     1. Dark/Light Theme Toggle (Modern Web Guidance: meta[name="color-scheme"])
     -------------------------------------------------------------------------- */
  const colorMeta = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.querySelector("[data-theme-toggle]");

  function getRenderedScheme() {
    const metaVal = colorMeta?.content;
    if (metaVal === "dark" || metaVal === "light") return metaVal;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyScheme(value) {
    if (!colorMeta) return;
    colorMeta.content = value === "light" || value === "dark" ? value : "light dark";
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // Storage blocked; still apply in memory.
      }
      applyScheme(target);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyScheme(event.newValue || "dark");
    }
  });

  /* --------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     -------------------------------------------------------------------------- */
  const mobileBtn = document.querySelector("[data-mobile-menu-toggle]");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute("aria-expanded", String(isHidden));
    });
  }

  /* --------------------------------------------------------------------------
     3. Project Category Filter (Progressive Enhancement)
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll("[data-project-filter]");
  const projectsGrid = document.querySelector("[data-projects-grid]");
  if (filterButtons.length > 0 && projectsGrid) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.getAttribute("data-project-filter");
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        projectsGrid.querySelectorAll("[data-category]").forEach((card) => {
          const match = category === "all" || card.getAttribute("data-category") === category;
          card.hidden = !match;
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. Copy Email Buttons
     -------------------------------------------------------------------------- */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;
      const labelEl = btn.querySelector("[data-copy-label]");
      const originalText = labelEl ? labelEl.textContent : "";
      try {
        await navigator.clipboard.writeText(email);
        if (labelEl) {
          labelEl.textContent = `${config.copied || "Copied"} (${email})`;
          setTimeout(() => {
            labelEl.textContent = originalText;
          }, 2200);
        }
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  /* --------------------------------------------------------------------------
     5. Hydrate Live GitHub Repo Metadata (Non-blocking with static fallback)
     -------------------------------------------------------------------------- */
  const repoMetaNodes = document.querySelectorAll("[data-repo-meta]");
  if (repoMetaNodes.length > 0) {
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.repos) return;
        repoMetaNodes.forEach((node) => {
          const repoName = node.getAttribute("data-repo-meta");
          const info = repoName ? data.repos[repoName] : null;
          if (!info) return;
          node.textContent = "";
          const lang = document.createElement("span");
          lang.className = "lang-pill";
          lang.textContent = info.language || "Code";
          const stars = document.createElement("span");
          stars.textContent = `★ ${info.stars}`;
          const pushed = document.createElement("span");
          pushed.className = "meta-date";
          pushed.textContent = info.pushedAt;
          node.append(lang, stars, pushed);
        });
      })
      .catch(() => {
        // Keep static HTML5 snapshot silently.
      });
  }

  /* --------------------------------------------------------------------------
     5b. Native <dialog> Lightbox for Project Screenshots
     -------------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox-dialog");
  if (lightbox instanceof HTMLDialogElement) {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outsideLightbox = (event) => {
        const rect = lightbox.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      lightbox.addEventListener("pointerdown", (e) => {
        pressedOutside = outsideLightbox(e);
      });
      lightbox.addEventListener("pointerup", (e) => {
        if (pressedOutside && outsideLightbox(e)) lightbox.close();
      });
    }

    const lbImg = lightbox.querySelector("[data-lightbox-img]");
    const lbCaption = lightbox.querySelector("[data-lightbox-caption]");
    const lbClose = lightbox.querySelector("[data-lightbox-close]");

    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-lightbox-src") || "";
        const alt = trigger.getAttribute("data-lightbox-alt") || "";
        if (lbImg instanceof HTMLImageElement) {
          lbImg.src = src;
          lbImg.alt = alt;
        }
        if (lbCaption) lbCaption.textContent = alt;
        if (!lightbox.open) lightbox.showModal();
      });
    });

    lbClose?.addEventListener("click", () => lightbox.close());
  }

  /* --------------------------------------------------------------------------
     6. Native <dialog> AI Personal Twin (SSE Streaming + Safari closedby fallback)
     -------------------------------------------------------------------------- */
  const dialog = document.getElementById("ai-assistant-dialog");
  if (!(dialog instanceof HTMLDialogElement)) return;

  // Fallback for browsers without native closedby="any" (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    });
  }

  const messagesEl = dialog.querySelector("[data-assistant-messages]");
  const modePillEl = dialog.querySelector("[data-assistant-mode]");
  const formEl = dialog.querySelector("[data-assistant-form]");
  const inputEl = dialog.querySelector("#assistant-input");
  const submitBtn = dialog.querySelector("[data-assistant-submit]");
  const closeBtn = dialog.querySelector("[data-assistant-close]");
  const clearBtn = dialog.querySelector("[data-assistant-clear]");

  let history = [];
  let activeController = null;

  function renderRichText(container, text) {
    // Safe DOM rendering supporting **bold** without innerHTML XSS risk
    container.textContent = "";
    const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        const strong = document.createElement("strong");
        strong.textContent = part.slice(2, -2);
        container.appendChild(strong);
      } else {
        container.appendChild(document.createTextNode(part));
      }
    }
  }

  function appendMessage(role, text, sources = []) {
    const bubble = document.createElement("div");
    bubble.className = `chat-msg ${role}`;
    const body = document.createElement("div");
    renderRichText(body, text);
    bubble.appendChild(body);

    if (sources.length > 0) {
      appendSources(bubble, sources);
    }

    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return { bubble, body };
  }

  function appendSources(bubble, sources) {
    const existing = bubble.querySelector(".chat-sources");
    if (existing) existing.remove();
    if (!sources || sources.length === 0) return;

    const wrap = document.createElement("div");
    wrap.className = "chat-sources";
    const prefix = document.createElement("span");
    prefix.textContent = `${config.sourcesLabel || "Sources"}:`;
    wrap.appendChild(prefix);

    const localePrefix = config.locale === "en" ? "/en" : "";
    for (const slug of sources) {
      const link = document.createElement("a");
      link.className = "chat-source-link";
      if (slug === "about") {
        link.href = `${localePrefix}/about/`;
        link.textContent = "about";
      } else {
        link.href = `${localePrefix}/projects/${slug}/`;
        link.textContent = slug;
      }
      wrap.appendChild(link);
    }
    bubble.appendChild(wrap);
  }

  function resetConversation() {
    if (activeController) {
      activeController.abort();
      activeController = null;
    }
    history = [];
    messagesEl.textContent = "";
    appendMessage("assistant", config.greeting || "Hi! Ask me about skyshun.");
  }

  resetConversation();

  // Check health endpoint once to show live vs fallback indicator accurately
  fetch("/api/health")
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data && modePillEl) {
        modePillEl.textContent = data.aiMode === "live" ? config.modeLive : config.modeFallback;
      }
    })
    .catch(() => {});

  function openAssistant(prefill = "") {
    if (mobileNav && !mobileNav.hidden) {
      mobileNav.hidden = true;
      mobileBtn?.setAttribute("aria-expanded", "false");
    }
    if (!dialog.open) {
      dialog.showModal();
    }
    if (prefill && inputEl) {
      inputEl.value = prefill;
      inputEl.focus();
    }
  }

  document.querySelectorAll("[data-open-assistant]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const prefill = trigger.getAttribute("data-prefill-prompt") || "";
      openAssistant(prefill);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => dialog.close());
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => resetConversation());
  }

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) {
        dialog.close();
      } else {
        openAssistant();
      }
    }
  });

  async function sendQuestion(question) {
    const trimmed = question.trim();
    if (!trimmed) return;

    if (activeController) {
      activeController.abort();
      activeController = null;
    }

    appendMessage("user", trimmed);
    history.push({ role: "user", content: trimmed });
    if (history.length > 12) {
      history = history.slice(-12);
    }

    const { bubble, body } = appendMessage("assistant", "...");
    let accumulated = "";
    let sources = [];

    const controller = new AbortController();
    activeController = controller;
    if (submitBtn) submitBtn.textContent = config.stop || "Stop";

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale: config.locale || "zh",
          messages: history,
        }),
        signal: controller.signal,
      });

      if (response.status === 429) {
        const errData = await response.json().catch(() => ({}));
        renderRichText(body, errData.error || "Rate limit exceeded. Please try again shortly.");
        return;
      }

      if (!response.ok || !response.body) {
        renderRichText(body, "Unable to process request right now. Please try again.");
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const frames = buffer.split("\n\n");
        buffer = frames.pop() || "";

        for (const frame of frames) {
          let eventType = "message";
          let dataStr = "";
          for (const line of frame.split("\n")) {
            if (line.startsWith("event:")) eventType = line.slice(6).trim();
            if (line.startsWith("data:")) dataStr += line.slice(5).trim();
          }
          if (!dataStr) continue;

          try {
            const payload = JSON.parse(dataStr);
            if (eventType === "meta") {
              if (modePillEl && payload.mode) {
                modePillEl.textContent = payload.mode === "live" ? config.modeLive : config.modeFallback;
              }
              if (Array.isArray(payload.sources)) {
                sources = payload.sources;
              }
            } else if (eventType === "delta" && typeof payload.text === "string") {
              accumulated += payload.text;
              renderRichText(body, accumulated);
              messagesEl.scrollTop = messagesEl.scrollHeight;
            }
          } catch {
            // Ignore malformed SSE chunk
          }
        }
      }

      if (accumulated) {
        history.push({ role: "assistant", content: accumulated });
        appendSources(bubble, sources);
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        renderRichText(
          body,
          config.locale === "en"
            ? "Connection interrupted. Please retry or email 1223469134@qq.com."
            : "当前连接中断，请重试或直接发邮件至 1223469134@qq.com。",
        );
      }
    } finally {
      activeController = null;
      if (submitBtn) submitBtn.textContent = config.send || "Send";
    }
  }

  dialog.querySelectorAll("[data-suggested-prompt]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.getAttribute("data-suggested-prompt");
      if (prompt) sendQuestion(prompt);
    });
  });

  if (formEl && inputEl) {
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      if (activeController) {
        activeController.abort();
        return;
      }
      const value = inputEl.value;
      inputEl.value = "";
      sendQuestion(value);
    });
  }
})();
