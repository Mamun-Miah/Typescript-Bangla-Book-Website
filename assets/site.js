(() => {
  "use strict";

  const root = document.documentElement;
  const baseMeta = document.querySelector('meta[name="tsb-base"]');
  const searchMeta = document.querySelector('meta[name="tsb-search-index"]');
  const basePath = baseMeta ? baseMeta.getAttribute("content") || "/" : "/";
  const searchIndexUrl = searchMeta ? searchMeta.getAttribute("content") || `${basePath}search-index.json` : `${basePath}search-index.json`;

  const banglaDigits = "০১২৩৪৫৬৭৮৯";
  const bn = (value) => String(value).replace(/\d/g, (d) => banglaDigits[Number(d)]);

  /* ----------------------------- theme ----------------------------- */

  const THEME_KEY = "tsb-theme";
  const READING_KEY = "tsb-reading";
  const readingSteps = ["normal", "large", "xlarge"];
  const readingLabels = { normal: "স্বাভাবিক", large: "বড়", xlarge: "আরও বড়" };

  function stored(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }

  function store(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* ignore */ }
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#17231c" : "#fafbf8");
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const dark = theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", dark ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন");
      button.setAttribute("title", dark ? "লাইট মোড" : "ডার্ক মোড");
    });
  }

  const savedTheme = stored(THEME_KEY);
  applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme());

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      store(THEME_KEY, next);
      applyTheme(next);
    });
  });

  let readingDialogEl = null;

  function syncReadingOptions(step) {
    if (!readingDialogEl) return;
    readingDialogEl.querySelectorAll("[data-reading-step]").forEach((option) => {
      const active = option.getAttribute("data-reading-step") === step;
      option.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function buildReadingDialog() {
    if (readingDialogEl) return readingDialogEl;
    const options = [
      { step: "normal", label: readingLabels.normal, sample: "16px" },
      { step: "large", label: readingLabels.large, sample: "18px" },
      { step: "xlarge", label: readingLabels.xlarge, sample: "20px" },
    ];
    const dialog = document.createElement("dialog");
    dialog.className = "reading-dialog";
    dialog.setAttribute("aria-labelledby", "reading-dialog-title");
    dialog.innerHTML = `
      <div class="reading-dialog-head">
        <h2 id="reading-dialog-title">লেখার আকার</h2>
        <button type="button" class="search-dialog-close" data-reading-close>বন্ধ</button>
      </div>
      <div class="reading-dialog-body">
        <p class="reading-dialog-hint">পাঠের লেখা আপনার সুবিধামতো ছোট বা বড় করে নিন।</p>
        <div class="reading-options" role="group" aria-labelledby="reading-dialog-title">
          ${options
            .map(
              (option) => `
            <button type="button" class="reading-option" aria-pressed="false" data-reading-step="${option.step}">
              <span class="reading-option-sample" aria-hidden="true" style="font-size:${option.sample}">Aa</span>
              <span class="reading-option-label">${option.label}</span>
              <span class="reading-option-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></span>
            </button>`,
            )
            .join("")}
        </div>
      </div>`;
    document.body.append(dialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelectorAll("[data-reading-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
    dialog.querySelectorAll("[data-reading-step]").forEach((option) => {
      option.addEventListener("click", () => {
        const step = option.getAttribute("data-reading-step");
        store(READING_KEY, step);
        applyReading(step);
        dialog.close();
      });
    });
    dialog.addEventListener("close", () => {
      document.querySelectorAll("[data-reading-toggle]").forEach((button) => {
        button.setAttribute("aria-expanded", "false");
      });
    });
    readingDialogEl = dialog;
    return dialog;
  }

  function openReadingDialog() {
    const dialog = buildReadingDialog();
    syncReadingOptions(root.dataset.reading || "normal");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.querySelectorAll("[data-reading-toggle]").forEach((button) => {
      button.setAttribute("aria-expanded", "true");
    });
    const selected = dialog.querySelector('[data-reading-step][aria-pressed="true"]');
    window.setTimeout(() => { if (selected) selected.focus(); }, 20);
  }

  function applyReading(step) {
    const safe = readingSteps.includes(step) ? step : "normal";
    root.dataset.reading = safe;
    document.querySelectorAll("[data-reading-toggle]").forEach((button) => {
      button.setAttribute("aria-label", `লেখার আকার: ${readingLabels[safe]}। পরিবর্তন করতে চাপুন।`);
      button.setAttribute("title", `লেখার আকার: ${readingLabels[safe]}`);
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-expanded", "false");
      const label = button.querySelector(".js-reading-label");
      if (label) label.textContent = readingLabels[safe];
    });
    syncReadingOptions(safe);
  }

  const savedReading = stored(READING_KEY);
  applyReading(savedReading || "normal");

  document.querySelectorAll("[data-reading-toggle]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openReadingDialog();
    });
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
      const saved = stored(THEME_KEY);
      if (saved !== "light" && saved !== "dark") applyTheme(event.matches ? "dark" : "light");
    });
  }

  /* -------------------------- mobile menu -------------------------- */

  const menuButton = document.querySelector("[data-menu-toggle]");
  if (menuButton) {
    const closeMenu = () => {
      document.body.removeAttribute("data-nav");
      menuButton.setAttribute("aria-expanded", "false");
    };
    menuButton.addEventListener("click", () => {
      const open = document.body.getAttribute("data-nav") === "open";
      if (open) closeMenu();
      else {
        document.body.setAttribute("data-nav", "open");
        menuButton.setAttribute("aria-expanded", "true");
      }
    });
    document.querySelectorAll(".site-nav a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("click", (event) => {
      if (document.body.getAttribute("data-nav") !== "open") return;
      if (event.target.closest(".site-header")) return;
      closeMenu();
    });
  }

  /* --------------------------- copy code --------------------------- */

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.getAttribute("data-copy"));
      if (!target) return;
      const lines = target.querySelectorAll(".code-line .lc");
      const text = lines.length
        ? Array.from(lines).map((line) => line.textContent || "").join("\n")
        : target.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        const label = button.querySelector(".js-copy-label");
        if (label) label.textContent = "কপি হয়েছে";
        button.classList.add("is-copied");
        window.setTimeout(() => {
          if (label) label.textContent = "কপি";
          button.classList.remove("is-copied");
        }, 2200);
      } catch {
        const label = button.querySelector(".js-copy-label");
        if (label) label.textContent = "কপি হয়নি";
      }
    });
  });

  /* ------------------------ reading progress ----------------------- */

  const progressBar = document.querySelector(".reading-progress");
  const article = document.querySelector("[data-article]");
  if (progressBar && article) {
    let ticking = false;
    const update = () => {
      const rect = article.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.4;
      const read = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      const ratio = total > 0 ? read / total : 0;
      progressBar.style.width = `${Math.min(ratio * 100, 100).toFixed(2)}%`;
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* --------------------------- active toc -------------------------- */

  const tocLinks = Array.from(document.querySelectorAll('.page-rail a[href^="#"]'));
  if (tocLinks.length) {
    const targets = tocLinks
      .map((link) => ({ link, target: document.getElementById(decodeURIComponent(link.getAttribute("href").slice(1))) }))
      .filter((item) => item.target);
    let ticking = false;
    const update = () => {
      let active = targets[0];
      for (const item of targets) {
        if (item.target.getBoundingClientRect().top <= 130) active = item;
      }
      targets.forEach((item) => {
        item.link.classList.toggle("active", item === active);
        if (item === active) item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      });
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
  }

  /* ----------------------------- search ---------------------------- */

  let indexPromise = null;

  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(searchIndexUrl, { credentials: "same-origin" })
        .then((response) => {
          if (!response.ok) throw new Error("Search index unavailable");
          return response.json();
        })
        .catch(() => []);
    }
    return indexPromise;
  }

  function normalize(value) {
    return String(value || "").toLocaleLowerCase();
  }

  function searchEntries(entries, query, limit) {
    const q = normalize(query).trim();
    if (!q) return [];
    const words = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const entry of entries) {
      const title = normalize(entry.title);
      const subtitle = normalize(entry.subtitle);
      const haystack = entry.text || "";
      let matched = true;
      let score = 0;
      for (const word of words) {
        if (!haystack.includes(word)) { matched = false; break; }
        if (title.includes(word)) score += 6;
        else if (subtitle.includes(word)) score += 3;
        else score += 1;
      }
      if (!matched) continue;
      if (title.startsWith(q)) score += 8;
      if (title === q) score += 20;
      scored.push({ entry, score });
    }
    scored.sort((a, b) => b.score - a.score || a.entry.order - b.entry.order);
    return scored.slice(0, limit || 20).map((item) => item.entry);
  }

  function resultMarkup(entry) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = basePath + entry.url;
    const title = document.createElement("div");
    title.className = "r-title";
    title.textContent = entry.title;
    const sub = document.createElement("div");
    sub.className = "r-sub";
    sub.textContent = entry.subtitle;
    const meta = document.createElement("div");
    meta.className = "r-meta";
    meta.textContent = `${entry.partTitle} · পাঠ ${bn(entry.order)} · ${bn(entry.duration)} মিনিট`;
    a.append(title, sub, meta);
    li.append(a);
    return li;
  }

  function renderResults(container, entries, query) {
    if (!container) return 0;
    container.replaceChildren();
    const results = searchEntries(entries, query, 30);
    for (const entry of results) container.append(resultMarkup(entry));
    return results.length;
  }

  const dialog = document.getElementById("search-dialog");
  const dialogInput = document.getElementById("search-dialog-input");
  const dialogResults = document.getElementById("search-dialog-results");
  const dialogTip = document.getElementById("search-dialog-tip");

  function openSearch() {
    if (!dialog) return;
    document.body.removeAttribute("data-nav");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    loadIndex();
    window.setTimeout(() => { if (dialogInput) dialogInput.focus(); }, 20);
  }

  document.querySelectorAll("[data-search-open]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openSearch();
    });
  });

  if (dialog) {
    dialog.querySelectorAll("[data-search-close]").forEach((button) => {
      button.addEventListener("click", () => dialog.close());
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    if (dialogInput && dialogResults) {
      let timer = 0;
      dialogInput.addEventListener("input", async () => {
        const query = dialogInput.value;
        if (dialogTip) dialogTip.hidden = !!query.trim();
        if (!query.trim()) { dialogResults.replaceChildren(); return; }
        window.clearTimeout(timer);
        timer = window.setTimeout(async () => {
          const entries = await loadIndex();
          renderResults(dialogResults, entries, query);
        }, 90);
      });
      dialogResults.addEventListener("click", (event) => {
        if (event.target.closest("a")) dialog.close();
      });
    }
  }

  /* ------------------------ search page ---------------------------- */

  const searchPageInput = document.getElementById("search-page-input");
  const searchPageResults = document.getElementById("search-page-results");
  const searchPageCount = document.getElementById("search-page-count");
  if (searchPageInput && searchPageResults) {
    let timer = 0;
    const params = new URLSearchParams(window.location.search);
    const initial = params.get("q") || "";
    if (initial) searchPageInput.value = initial;

    const run = async (query, updateUrl) => {
      const entries = await loadIndex();
      const count = renderResults(searchPageResults, entries, query);
      if (searchPageCount) {
        searchPageCount.textContent = query.trim()
          ? (count ? `${bn(count)}টি পাঠ পাওয়া গেছে` : "কোনো পাঠ পাওয়া যায়নি")
          : `বইয়ের ${bn(entries.length)}টি পাঠের ভেতরে খুঁজুন`;
      }
      if (updateUrl) {
        const next = new URL(window.location.href);
        if (query.trim()) next.searchParams.set("q", query);
        else next.searchParams.delete("q");
        window.history.replaceState(null, "", next);
      }
    };

    searchPageInput.addEventListener("input", () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => run(searchPageInput.value, true), 90);
    });
    run(initial, false);
  }

  /* --------------------------- keyboard ---------------------------- */

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
    if (event.key === "/" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k")) {
      if (!dialog) return;
      event.preventDefault();
      openSearch();
    }
  });

  /* ----------------------------- year ------------------------------ */

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = bn(new Date().getFullYear());
  });
})();
