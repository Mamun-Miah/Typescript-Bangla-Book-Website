import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import QRCode from "qrcode";
import { join } from "node:path";

import { banglaNumber, bookParts, lessons, totalMinutes } from "../content/book";
import { getPrivacySections, getTermsSections, openSourceNotices } from "../content/legal";
import type { PublicationInfo } from "../content/publication";
import type { CodeLanguage, Lesson, LessonBlock } from "../content/types";

type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  author: string;
  email: string;
  repository: string;
  sourceRepository: string;
  version: string;
  language: string;
  locale: string;
  themeColor: string;
  backgroundColor: string;
  policyReviewedOn: string;
  targetAudience: string;
  androidPackage: string;
  playStoreUrl: string;
  playStorePackage: string;
  siteUrl: string;
  basePath: string;
};

const ROOT = process.cwd();
const DIST = join(ROOT, "dist");
const config = JSON.parse(readFileSync(join(ROOT, "site.config.json"), "utf8")) as SiteConfig;

/* ----------------------------- URLs ------------------------------ */

const repoSlug = process.env.GITHUB_REPOSITORY || config.repository;
const [repoOwner, repoName] = repoSlug.split("/");
const isUserPage = repoName.toLowerCase() === `${repoOwner.toLowerCase()}.github.io`;
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const cnamePath = join(ROOT, "CNAME");
const customDomain = existsSync(cnamePath) ? readFileSync(cnamePath, "utf8").trim() : "";
const defaultSiteUrl = customDomain
  ? `https://${customDomain}/`
  : `https://${repoOwner.toLowerCase()}.github.io${isUserPage ? "/" : `/${repoName}/`}`;
const rawSiteUrl = (process.env.SITE_URL || config.siteUrl || defaultSiteUrl).trim();
const siteUrl = rawSiteUrl.endsWith("/") ? rawSiteUrl : `${rawSiteUrl}/`;

const defaultBasePath = customDomain ? "/" : isGitHubActions && !isUserPage ? `/${repoName}/` : "/";
const rawBasePath = (process.env.SITE_BASE_PATH || config.basePath || defaultBasePath).trim();
const baseClean = rawBasePath.replace(/^\/+|\/+$/g, "");
const basePath = baseClean ? `/${baseClean}/` : "/";

const url = (path = "") => `${siteUrl}${path.replace(/^\/+/, "")}`;
const href = (path = "") => `${basePath}${path.replace(/^\/+/, "")}`;

const today = new Date().toISOString().slice(0, 10);

const playStoreQrSvg = await QRCode.toString(config.playStoreUrl, {
  type: "svg",
  margin: 4,
  width: 160,
  errorCorrectionLevel: "Q",
  color: { dark: "#253B2F", light: "#FFFFFF" },
});

/* ------------------------- publication/legal --------------------- */

const publication: PublicationInfo = {
  appName: config.name,
  version: config.version,
  publisherName: config.author,
  supportEmail: config.email,
  androidPackage: config.androidPackage,
  privacyPolicyUrl: null,
  targetAudience: config.targetAudience,
  policyReviewedOn: config.policyReviewedOn,
  configured: true,
};

/* ---------------------------- helpers ---------------------------- */

const escapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function esc(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (character) => escapeMap[character] ?? character);
}

function inline(text: string): string {
  return text
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`")) return `<code>${esc(part.slice(1, -1))}</code>`;
      if (part.startsWith("**") && part.endsWith("**")) return `<strong>${esc(part.slice(2, -2))}</strong>`;
      return esc(part);
    })
    .join("");
}

function stripInline(text: string): string {
  return text.replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

function normalize(value: string): string {
  return value.toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

function pageHref(path = ""): string {
  return href(path);
}

function partFor(lesson: Lesson) {
  return bookParts[lesson.part - 1];
}

function lessonPath(lesson: Lesson): string {
  return `lesson/${lesson.id}/`;
}

function lessonCanonical(lesson: Lesson): string {
  return url(lessonPath(lesson));
}

/* ----------------------------- icons ----------------------------- */

const iconPaths: Record<string, string> = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m18 15-6-6-6 6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  bulb: '<path d="M9 18h6M10 21h4M8.5 14a6 6 0 1 1 7 0c-.9.7-1.5 1.6-1.5 2.5h-4c0-.9-.6-1.8-1.5-2.5Z"/>',
  code: '<path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 6l-4 12"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  sparkles: '<path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 20h14"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
  leaf: '<path d="M20 4c-8 0-14 4-14 10a6 6 0 0 0 6 6c6 0 8-7 8-16Z"/><path d="M4 21c2-5 6-9 11-11"/>',
};

function icon(name: keyof typeof iconPaths | string, className = ""): string {
  return `<svg${className ? ` class="${className}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name] ?? ""}</svg>`;
}

/* ---------------------------- code ------------------------------- */

let codeId = 0;

const keywordSet = new Set([
  "const", "let", "var", "function", "return", "type", "interface", "extends", "implements",
  "class", "new", "if", "else", "throw", "async", "await", "import", "export", "from",
  "default", "readonly", "keyof", "typeof", "infer", "as", "satisfies", "unknown", "never",
  "string", "number", "boolean", "void", "true", "false", "null", "undefined", "private",
  "public", "protected", "static", "switch", "case", "break", "try", "catch", "finally", "in", "of",
]);

const tokenPattern = /(\/\/.*$|#[^\n]*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b(?:const|let|var|function|return|type|interface|extends|implements|class|new|if|else|throw|async|await|import|export|from|default|readonly|keyof|typeof|infer|as|satisfies|unknown|never|string|number|boolean|void|true|false|null|undefined|private|public|protected|static|switch|case|break|try|catch|finally|in|of)\b|\b\d+(?:\.\d+)?\b)/g;

function highlightLine(line: string, syntax: string): string {
  return line
    .split(tokenPattern)
    .map((token) => {
      if (!token) return "";
      const isComment = token.startsWith("//") || (syntax === "bash" && token.startsWith("#"));
      const isString = /^['"`]/.test(token);
      const isKeyword = keywordSet.has(token);
      const isNumber = /^\d+(?:\.\d+)?$/.test(token);
      if (isComment) return `<span class="tok-comment">${esc(token)}</span>`;
      if (isString) return `<span class="tok-string">${esc(token)}</span>`;
      if (isKeyword) return `<span class="tok-keyword">${esc(token)}</span>`;
      if (isNumber) return `<span class="tok-number">${esc(token)}</span>`;
      return esc(token);
    })
    .join("");
}

function syntaxFor(language: CodeLanguage | undefined, filename: string): string {
  if (language) return language;
  if (filename.endsWith(".tsx")) return "tsx";
  if (/\.[cm]?jsx?$/.test(filename)) return "javascript";
  if (filename.endsWith(".json")) return "json";
  return "typescript";
}

function badgeFor(syntax: string): string {
  if (syntax === "bash") return "&gt;_";
  if (syntax === "json") return "{ }";
  if (syntax === "javascript") return "JS";
  if (syntax === "tsx") return "TSX";
  return "TS";
}

function renderCode(block: Extract<LessonBlock, { kind: "code" }>): string {
  const syntax = syntaxFor(block.language, block.filename);
  const lines = block.code.replace(/\s+$/, "").split("\n");
  const id = `code-${++codeId}`;
  const body = lines
    .map((line) => `<span class="code-line"><span class="lc">${line ? highlightLine(line, syntax) : ""}</span></span>`)
    .join("");
  return `<div class="code-block">
  <div class="code-head">
    <span class="lang-badge">${badgeFor(syntax)}</span>
    <span class="code-filename">${esc(block.filename)}</span>
    <button class="copy-button" type="button" data-copy="${id}" aria-label="কোড কপি করুন: ${esc(block.filename)}">${icon("copy")}<span class="js-copy-label">কপি</span></button>
  </div>
  <pre><code id="${id}">${body}</code></pre>
</div>${block.caption ? `<p class="code-caption">${inline(block.caption)}</p>` : ""}`;
}

/* --------------------------- blocks ------------------------------ */

function renderBlock(block: LessonBlock): string {
  if (block.kind === "paragraph") return `<p>${inline(block.text)}</p>`;
  if (block.kind === "code") return renderCode(block);
  if (block.kind === "list") return `<ul>${block.items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
  return `<aside class="callout">${icon("bulb")}<div><span class="callout-title">${inline(block.title)}</span><p>${inline(block.text)}</p></div></aside>`;
}

function renderExercise(lesson: Lesson): string {
  const { exercise } = lesson;
  const language = exercise.language === "tsx" ? "tsx" : "typescript";
  const starter = exercise.starterCode
    ? renderCode({ kind: "code", code: exercise.starterCode, filename: language === "tsx" ? "practice.tsx" : "practice.ts", language })
    : "";
  const solution = renderCode({
    kind: "code",
    code: exercise.solution,
    filename: exercise.solutionFilename ?? (exercise.language === "tsx" ? "solution.tsx" : "solution.ts"),
    language: exercise.language,
  });
  return `<section class="exercise" id="exercise" aria-labelledby="exercise-title">
  <div class="eyebrow-row">${icon("code")}এবার আপনার পালা</div>
  <h2 id="exercise-title">${inline(exercise.title)}</h2>
  <div class="prose"><p>${inline(exercise.description)}</p>${starter}</div>
  <details class="solution">
    <summary>${icon("chevronDown")}সমাধান দেখুন</summary>
    ${solution}
    <div class="prose"><p>${inline(exercise.explanation)}</p></div>
  </details>
  <a class="playground-link" href="https://www.typescriptlang.org/play/" target="_blank" rel="noopener noreferrer">Playground-এ লিখুন ${icon("external")}</a>
</section>`;
}

function renderQuiz(lesson: Lesson): string {
  const { quiz } = lesson;
  const letters = ["ক", "খ", "গ", "ঘ", "ঙ", "চ"];
  return `<section class="quiz" id="quiz" aria-labelledby="quiz-title">
  <div class="eyebrow-row">${icon("target")}এক মিনিটের যাচাই</div>
  <h2 id="quiz-title">নিজেকে যাচাই করুন</h2>
  <p class="quiz-question">${inline(quiz.question)}</p>
  <ol class="quiz-options">
    ${quiz.options.map((option, index) => `<li><span class="letter">${letters[index] ?? index + 1}</span><span>${inline(option)}</span></li>`).join("")}
  </ol>
  <details class="quiz-answer">
    <summary>${icon("chevronDown")}সঠিক উত্তর দেখুন</summary>
    <p class="correct">সঠিক উত্তর: ${inline(quiz.options[quiz.answer])}</p>
    <p>${inline(quiz.explanation)}</p>
  </details>
</section>`;
}

/* -------------------------- page shell --------------------------- */

type PageOptions = {
  title: string;
  description: string;
  path: string;
  active?: string;
  bodyClass?: string;
  content: string;
  jsonLd?: unknown[];
  robots?: string;
  keywords?: string[];
  ogType?: string;
  image?: string;
  extraHead?: string;
};

const navItems = [
  { href: "", label: "বইয়ের শুরু", key: "home" },
  { href: "lessons/", label: "সব পাঠ", key: "lessons" },
  { href: "about/", label: "পরিচিতি", key: "about" },
  { href: "privacy/", label: "গোপনীয়তা", key: "privacy" },
];

function siteHeader(active?: string): string {
  const links = navItems
    .map((item) => `<a href="${pageHref(item.href)}"${active === item.key ? ' aria-current="page"' : ""}>${item.label}</a>`)
    .join("");
  return `<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="${pageHref()}" aria-label="${esc(config.name)} — প্রথম পাতা">
      <span class="brand-mark" aria-hidden="true">ts.</span>
      <span class="brand-copy">
        <span class="brand-title">TypeScript <span class="bn">বাংলা</span></span>
        <span class="brand-sub">${esc(config.tagline)}</span>
      </span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="প্রধান মেনু">${links}</nav>
    <div class="header-tools">
      <button class="icon-button" type="button" data-search-open aria-label="বইয়ের ভেতরে খুঁজুন" title="খুঁজুন ( / )">${icon("search")}</button>
      <button class="icon-button" type="button" data-theme-toggle aria-label="ডার্ক মোড চালু করুন" title="ডার্ক মোড" aria-pressed="false">${icon("sun", "theme-icon-sun")}${icon("moon", "theme-icon-moon")}</button>
      <button class="icon-button" type="button" data-reading-toggle aria-label="লেখার আকার বদলান" title="লেখার আকার"><span class="font-icon" aria-hidden="true">Aa</span></button>
      <button class="icon-button menu-button" type="button" data-menu-toggle aria-label="মেনু খুলুন" aria-expanded="false" aria-controls="site-nav">${icon("menu")}</button>
    </div>
  </div>
</header>`;
}

function siteFooter(): string {
  return `<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <span class="brand-mark" aria-hidden="true">ts.</span>
      <div>
        <span class="footer-title">TypeScript <span class="bn">বাংলা</span></span>
        <span class="footer-tag">${esc(config.tagline)} · সংস্করণ ${esc(config.version)}</span>
      </div>
    </div>
    <nav class="footer-links" aria-label="ফুটার লিংক">
      <a href="${pageHref("lessons/")}">সব পাঠ</a>
      <a href="${pageHref("search/")}">খুঁজুন</a>
      <a href="${pageHref("about/")}">বই ও প্রকাশক</a>
      <a href="${pageHref("privacy/")}">গোপনীয়তা নীতি</a>
      <a href="${pageHref("terms/")}">ব্যবহারের শর্ত</a>
      <a href="${pageHref("licenses/")}">লাইসেন্স</a>
      <a href="${esc(config.sourceRepository)}" target="_blank" rel="noopener noreferrer">সোর্স কোড</a>
    </nav>
    <div class="footer-app">
      <div class="footer-app-copy">
        <span class="footer-app-kicker">ANDROID APP</span>
        <span class="footer-app-title">বইটি এখন অ্যাপেও</span>
        <span class="footer-app-sub">Google Play থেকে ডাউনলোড করে অফলাইনে পড়ুন।</span>
      </div>
      <div class="footer-app-actions">
        <a class="play-link" href="${esc(config.playStoreUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Google Play থেকে ${esc(config.name)} অ্যাপ ডাউনলোড করুন">
          <span class="play-icon" aria-hidden="true"><span></span></span>
          <span class="play-link-copy"><span class="play-link-kicker">GET IT ON</span><span class="play-link-title">Google Play</span></span>
        </a>
        <a class="footer-qr" href="${esc(config.playStoreUrl)}" target="_blank" rel="noopener noreferrer" aria-label="QR স্ক্যান করে Google Play থেকে অ্যাপ ডাউনলোড করুন">
          <img src="${pageHref("assets/images/play-store-qr.svg")}" width="96" height="96" alt="Google Play থেকে ${esc(config.name)} অ্যাপ ডাউনলোডের QR কোড" loading="lazy">
          <span><strong>QR স্ক্যান করুন</strong><span>মোবাইল ক্যামেরা দিয়ে স্ক্যান করে অ্যাপ ইনস্টল করুন</span></span>
        </a>
      </div>
    </div>
    <p class="footer-note">
      <span>© <span data-year>২০২৬</span> ${esc(config.author)} · স্বতন্ত্র শিক্ষামূলক প্রকল্প</span>
      <span>Microsoft বা TypeScript টিমের অফিসিয়াল প্রকাশনা নয়।</span>
    </p>
  </div>
</footer>`;
}

function searchDialog(): string {
  return `<dialog class="search-dialog" id="search-dialog" aria-label="বইয়ের ভেতরে খুঁজুন">
  <div class="search-dialog-head">
    ${icon("search")}
    <input id="search-dialog-input" type="search" placeholder="পাঠ, বিষয় বা কোড খুঁজুন…" autocomplete="off" spellcheck="false" aria-label="পাঠ খুঁজুন">
    <button class="search-dialog-close" type="button" data-search-close>বন্ধ করুন</button>
  </div>
  <div class="search-dialog-body">
    <p class="search-tip" id="search-dialog-tip">বাংলা বা ইংরেজি শব্দ লিখুন। <kbd>Ctrl</kbd> + <kbd>K</kbd> দিয়েও সার্চ খুলতে পারেন।</p>
    <ul class="search-results" id="search-dialog-results"></ul>
  </div>
</dialog>`;
}

function earlyThemeScript(): string {
  return `<script>(function(){try{var t=localStorage.getItem('tsb-theme');var d=t==='dark'||(t!=='light'&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';var r=localStorage.getItem('tsb-reading');if(r==='large'||r==='xlarge')document.documentElement.dataset.reading=r;}catch(e){}})();</script>`;
}

function page(options: PageOptions): string {
  const canonical = url(options.path);
  const image = options.image || url("assets/images/og-cover.jpg");
  const jsonLd = (options.jsonLd || [])
    .map((item) => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`)
    .join("\n  ");
  const keywords = options.keywords?.length ? `<meta name="keywords" content="${esc(options.keywords.join(", "))}">` : "";
  return `<!doctype html>
<html lang="${esc(config.language)}" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ${earlyThemeScript()}
  <title>${esc(options.title)}</title>
  <meta name="description" content="${esc(options.description)}">
  <meta name="author" content="${esc(config.author)}">
  <meta name="robots" content="${esc(options.robots || "index,follow,max-image-preview:large,max-snippet:-1")}">
  ${keywords}
  <link rel="canonical" href="${esc(canonical)}">
  <link rel="alternate" hreflang="bn" href="${esc(canonical)}">
  <link rel="alternate" hreflang="x-default" href="${esc(canonical)}">
  <meta name="theme-color" content="${esc(config.backgroundColor)}">
  <meta name="color-scheme" content="light dark">
  <meta property="og:type" content="${esc(options.ogType || "website")}">
  <meta property="og:site_name" content="${esc(config.name)}">
  <meta property="og:locale" content="${esc(config.locale)}">
  <meta property="og:title" content="${esc(options.title)}">
  <meta property="og:description" content="${esc(options.description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(image)}">
  <meta property="og:image:alt" content="${esc(config.name)} — ${esc(config.tagline)}">
  <meta property="og:image:width" content="1024">
  <meta property="og:image:height" content="500">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(options.title)}">
  <meta name="twitter:description" content="${esc(options.description)}">
  <meta name="twitter:image" content="${esc(image)}">
  <link rel="icon" href="${pageHref("favicon.ico")}" sizes="any">
  <link rel="icon" type="image/png" sizes="16x16" href="${pageHref("assets/images/favicon-16x16.png")}">
  <link rel="icon" type="image/png" sizes="32x32" href="${pageHref("assets/images/favicon-32x32.png")}">
  <link rel="icon" type="image/png" sizes="48x48" href="${pageHref("assets/images/favicon-48x48.png")}">
  <link rel="apple-touch-icon" sizes="180x180" href="${pageHref("assets/images/apple-touch-icon.png")}">
  <link rel="manifest" href="${pageHref("manifest.webmanifest")}">
  <link rel="stylesheet" href="${pageHref("assets/site.css")}">
  <meta name="tsb-base" content="${esc(basePath)}">
  <meta name="tsb-search-index" content="${esc(href("search-index.json"))}">
  ${options.extraHead || ""}
  ${jsonLd}
</head>
<body class="${esc(options.bodyClass || "")}">
  <a class="skip-link" href="#main">মূল কন্টেন্টে যান</a>
  ${siteHeader(options.active)}
  ${options.content}
  ${siteFooter()}
  ${searchDialog()}
  <script src="${pageHref("assets/site.js")}" defer></script>
</body>
</html>`;
}

/* --------------------------- book nav ---------------------------- */

function bookNav(currentId?: string): string {
  const current = currentId ? lessons.find((lesson) => lesson.id === currentId) : undefined;
  return `<div class="sidebar-brand">
    <a class="brand" href="${pageHref()}" aria-label="${esc(config.name)} — প্রথম পাতা">
      <span class="brand-mark" aria-hidden="true">ts.</span>
      <span>
        <span class="sidebar-brand-title">TypeScript <span class="bn">বাংলা</span></span>
        <span class="sidebar-brand-sub">${esc(config.tagline)}</span>
      </span>
    </a>
  </div>
  <button class="sidebar-search" type="button" data-search-open>${icon("search")}<span>পাঠ খুঁজুন…</span><kbd>/</kbd></button>
  <div class="sidebar-label">সূচিপত্র <span>${banglaNumber(lessons.length)}টি পাঠ</span></div>
  <ul class="chapter-nav">
    ${bookParts.map((part) => {
      const partLessons = lessons.filter((lesson) => lesson.part === part.number);
      const open = !current || current.part === part.number || part.number === 1;
      return `<li>
        <details${open ? " open" : ""}>
          <summary><span class="pnum">${String(part.number).padStart(2, "0")}</span><span class="ptitle">${esc(part.title)}</span>${icon("chevronRight")}</summary>
          <ul>
            ${partLessons.map((lesson) => {
              const index = lessons.findIndex((item) => item.id === lesson.id) + 1;
              return `<li><a href="${pageHref(lessonPath(lesson))}"${lesson.id === currentId ? ' aria-current="page"' : ""}><span class="n">${String(index).padStart(2, "0")}</span><span>${esc(lesson.title)}</span></a></li>`;
            }).join("")}
          </ul>
        </details>
      </li>`;
    }).join("")}
  </ul>
  <div class="sidebar-footer">পড়ুন। লিখুন। বুঝুন। <a href="${pageHref("lessons/")}">সব পাঠ এক পাতায়</a>।</div>`;
}

/* --------------------------- home page --------------------------- */

function homePage(): string {
  const parts = bookParts
    .map((part) => {
      const partLessons = lessons.filter((lesson) => lesson.part === part.number);
      return `<article class="part-card">
        <div class="part-head"><span class="part-number">পর্ব ${String(part.number).padStart(2, "0")}</span></div>
        <h3 class="part-title">${esc(part.title)}</h3>
        <p class="part-desc">${esc(part.description)}</p>
        <ul class="lesson-list">
          ${partLessons.map((lesson) => {
            const index = lessons.findIndex((item) => item.id === lesson.id) + 1;
            return `<li><a href="${pageHref(lessonPath(lesson))}"><span class="lno">${String(index).padStart(2, "0")}</span><span>${esc(lesson.title)}</span><span class="ldur">${banglaNumber(lesson.duration)} মিনিট</span></a></li>`;
          }).join("")}
        </ul>
      </article>`;
    })
    .join("");

  const content = `<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">${banglaNumber(lessons.length)}টি পাঠ · ${banglaNumber(bookParts.length)}টি পর্ব · সম্পূর্ণ বাংলায়</p>
      <h1 id="hero-title"><span class="latin">TypeScript,</span><span class="accent">এবার বাংলায়।</span></h1>
      <p class="hero-lead">JavaScript-এর পরিচিত জগতে টাইপের নিরাপত্তা। ছোট ছোট বাস্তব উদাহরণ, অনুশীলন, কুইজ আর প্রজেক্ট ধরে ধরে শুরু থেকে দক্ষতার পথে এগোনোর একটি সম্পূর্ণ বাংলা বই।</p>
      <div class="hero-actions">
        <a class="button" href="${pageHref(lessonPath(lessons[0]))}">পড়া শুরু করি ${icon("arrowRight")}</a>
        <a class="text-link" href="${pageHref("lessons/")}">পুরো সূচিপত্র দেখুন ${icon("chevronRight")}</a>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div>
        <div class="hero-art-kicker">A book by ${esc(config.author)}</div>
        <div class="hero-art-title">TypeScript<br>বাংলায়</div>
        <div class="hero-art-sub">${esc(config.tagline)}</div>
      </div>
      <div class="hero-art-meta"><span>${banglaNumber(lessons.length)} LESSONS</span><span>${banglaNumber(bookParts.length)} PARTS</span><span>${banglaNumber(totalMinutes)} MIN</span></div>
    </div>
  </section>

  <div class="stats" aria-label="বইয়ের পরিসংখ্যান">
    <div class="stat"><div class="stat-value">${banglaNumber(lessons.length)}</div><div class="stat-label">বাংলা পাঠ, শুরু থেকে প্রজেক্ট পর্যন্ত</div></div>
    <div class="stat"><div class="stat-value">${banglaNumber(bookParts.length)}</div><div class="stat-label">সাজানো পর্ব, ধাপে ধাপে শেখার পথ</div></div>
    <div class="stat"><div class="stat-value">${banglaNumber(totalMinutes)}</div><div class="stat-label">মিনিটের পাঠ, নিজের গতিতে পড়ার জন্য</div></div>
    <div class="stat"><div class="stat-value">০</div><div class="stat-label">অ্যাকাউন্ট, বিজ্ঞাপন বা লগইনের ঝামেলা</div></div>
  </div>

  <section class="section-wrap" aria-labelledby="features-title">
    <div class="section-head"><h2 id="features-title">যেভাবে এই বই সাজানো</h2><p>প্রতিটি পাঠে ছোট গল্প বা বাস্তব সমস্যা দিয়ে শুরু, তারপর কোড, ব্যাখ্যা, মনে রাখার মতো পয়েন্ট, হাতে-কলমে অনুশীলন এবং এক মিনিটের কুইজ—যাতে পড়া মানে শুধু পড়ে যাওয়া না হয়।</p></div>
    <div class="feature-grid">
      <article class="feature"><div class="feature-icon">${icon("route")}</div><h3>শুরু থেকে সাজানো পথ</h3><p>ভাষার পরিচয় থেকে জেনেরিক, টাইপ ইঞ্জিনিয়ারিং, রানটাইম ভ্যালিডেশন এবং প্রোডাকশন প্রজেক্ট—৮টি পর্বে ${banglaNumber(lessons.length)}টি পাঠ।</p></article>
      <article class="feature"><div class="feature-icon">${icon("code")}</div><h3>চলমান বাস্তব কোড</h3><p>প্রতিটি ধারণার সাথে ছোট, পড়ার উপযোগী TypeScript, TSX, JSON ও Bash উদাহরণ—ফাইলের নাম, সিনট্যাক্স আর কপি বোতামসহ।</p></article>
      <article class="feature"><div class="feature-icon">${icon("target")}</div><h3>অনুশীলন ও কুইজ</h3><p>পাঠের শেষে নিজে লেখার অনুশীলন, ভাঁজ করা সমাধান এবং ব্যাখ্যাসহ কুইজ—যাতে বোঝাটা যাচাই করা যায়।</p></article>
      <article class="feature"><div class="feature-icon">${icon("layers")}</div><h3>বাংলায় গভীর বিষয়</h3><p>টাইপ সিস্টেম, জেনেরিক, কন্ডিশনাল টাইপ, ম্যাপড টাইপ, রানটাইম ভ্যালিডেশন ও পারফরম্যান্স—সহজ বাংলায়, কিন্তু গভীরতা ছাড়া নয়।</p></article>
      <article class="feature"><div class="feature-icon">${icon("bookmark")}</div><h3>পড়ার জন্য তৈরি</h3><p>পরিষ্কার টাইপোগ্রাফি, লাইট ও ডার্ক থিম, লেখার আকার বদলানোর সুবিধা এবং মোবাইল-ডেস্কটপে আরামদায়ক পাঠ।</p></article>
      <article class="feature"><div class="feature-icon">${icon("shield")}</div><h3>খোলা ও নিরাপদ</h3><p>কোনো অ্যাকাউন্ট, বিজ্ঞাপন, অ্যানালিটিক্স বা ট্র্যাকিং নেই। বইয়ের কোড ও নোটিসগুলো প্রকাশ্যে, নিজের গতিতে পড়ার জন্য।</p></article>
    </div>
  </section>

  <section class="section-wrap" id="roadmap" aria-labelledby="roadmap-title">
    <div class="section-head"><h2 id="roadmap-title">আপনার শেখার রোডম্যাপ</h2><p>শুরু করার জন্য প্রথম পাঠ বেছে নিন, অথবা পুরো সূচিপত্র দেখে নিজের মতো পথ সাজান। প্রতিটি পাঠ স্বাধীনভাবে পড়া যায়, তবে ধারাবাহিকভাবে এগোলে ধারণাগুলো আরও ভালোভাবে জোড়া লাগবে।</p></div>
    <div class="parts-grid">${parts}</div>
  </section>

  <section class="section-wrap" aria-labelledby="how-title">
    <div class="section-head"><h2 id="how-title">এই বইটি কীভাবে পড়বেন</h2><p>মুখস্থ করার চেয়ে বোঝা এবং নিজে কোড বদলে দেখাটাই এখানে মূল লক্ষ্য।</p></div>
    <div class="steps">
      <article class="step"><h3>গল্পটা পড়ুন</h3><p>প্রথমে পুরো পাঠটি গল্পের মতো পড়ে সমস্যা ও মূল ধারণাটি বুঝে নিন। কোড দেখে আউটপুট কী হতে পারে নিজে ভেবে দেখুন।</p></article>
      <article class="step"><h3>কোড বদলান</h3><p>উদাহরণে নিজের সংখ্যা, নাম বা টাইপ বসিয়ে চালান। কম্পাইলার কী বলছে সেটি পড়ে ভুল থেকে শিখুন।</p></article>
      <article class="step"><h3>নিজেকে যাচাই করুন</h3><p>অনুশীলন আগে নিজে লিখুন, তারপর সমাধান মিলিয়ে দেখুন। শেষে কুইজের উত্তর ও ব্যাখ্যা পড়ে বোঝাপড়া ঝালিয়ে নিন।</p></article>
    </div>
  </section>
</main>`;

  const bookLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: config.name,
    alternateName: "TypeScript বাংলা",
    description: config.description,
    inLanguage: config.language,
    bookFormat: "https://schema.org/EBook",
    author: { "@type": "Person", name: config.author },
    publisher: { "@type": "Person", name: config.author },
    url: siteUrl,
    sameAs: [config.playStoreUrl],
    numberOfPages: lessons.length,
    hasPart: lessons.map((lesson, index) => ({
      "@type": "Chapter",
      position: index + 1,
      name: lesson.title,
      url: lessonCanonical(lesson),
    })),
  };
  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: config.name,
    url: siteUrl,
    inLanguage: config.language,
    potentialAction: {
      "@type": "SearchAction",
      target: `${url("search/")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: config.name,
    description: config.description,
    inLanguage: config.language,
    operatingSystem: "Android",
    applicationCategory: "EducationalApplication",
    applicationSubCategory: "Programming",
    installUrl: config.playStoreUrl,
    downloadUrl: config.playStoreUrl,
    softwareVersion: config.version,
    author: { "@type": "Person", name: config.author },
    publisher: { "@type": "Person", name: config.author },
    offers: { "@type": "Offer", price: "0", priceCurrency: "BDT" },
  };

  return page({
    title: `${config.name} | ${config.tagline}`,
    description: config.description,
    path: "",
    active: "home",
    bodyClass: "page-home",
    content,
    jsonLd: [bookLd, websiteLd, appLd],
    keywords: ["TypeScript বাংলা", "TypeScript বই", "বাংলায় TypeScript", "TypeScript tutorial Bangla", "JavaScript", "টাইপস্ক্রিপ্ট"],
  });
}

/* -------------------------- lesson page -------------------------- */

function lessonPage(lesson: Lesson): string {
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const part = partFor(lesson);
  const previous = index > 0 ? lessons[index - 1] : undefined;
  const next = index < lessons.length - 1 ? lessons[index + 1] : undefined;

  const sections = lesson.sections
    .map((section, sectionIndex) => `<section class="lesson-section" id="${esc(section.id)}" aria-labelledby="${esc(section.id)}-title">
      <div class="section-heading"><span class="num">${String(sectionIndex + 1).padStart(2, "0")}</span><h2 id="${esc(section.id)}-title">${esc(section.title)}</h2></div>
      <div class="prose">${section.blocks.map(renderBlock).join("\n")}</div>
    </section>`)
    .join("\n");

  const railAnchors = [
    ...lesson.sections.map((section) => ({ id: section.id, title: section.title })),
    { id: "takeaways", title: "মনে রাখার মতো" },
    { id: "exercise", title: "হাতে-কলমে অনুশীলন" },
    { id: "quiz", title: "নিজেকে যাচাই করুন" },
  ];

  const article = `<article class="article" data-article>
    <div class="breadcrumb">
      <a href="${pageHref()}">বই</a>${icon("chevronRight")}
      <a href="${pageHref("lessons/")}">${esc(part.title)}</a>${icon("chevronRight")}
      <span aria-current="page">পাঠ ${banglaNumber(index + 1)}</span>
    </div>
    <header class="lesson-hero">
      <span class="lesson-level"><span class="dot"></span>${esc(lesson.level)}<span class="sep">/</span><span class="part-label">পর্ব ${banglaNumber(String(lesson.part).padStart(2, "0"))} · ${esc(part.title)}</span></span>
      <h1 class="lesson-title">${esc(lesson.title)}</h1>
      <p class="lesson-sub">${esc(lesson.subtitle)}</p>
      <div class="lesson-meta">
        <span class="meta-item">${icon("clock")}${banglaNumber(lesson.duration)} মিনিট পড়া</span>
        <span class="divider" aria-hidden="true"></span>
        <span class="meta-item">${icon("book")}${banglaNumber(index + 1)} / ${banglaNumber(lessons.length)} পাঠ</span>
        <span class="divider" aria-hidden="true"></span>
        <span class="meta-item">${icon("layers")}${esc(part.title)}</span>
      </div>
    </header>

    <aside class="objectives" aria-labelledby="objectives-title">
      <h2 id="objectives-title">${icon("target")}এই পাঠে যা শিখবেন</h2>
      <ul>${lesson.objectives.map((objective) => `<li>${icon("check")}<span>${inline(objective)}</span></li>`).join("")}</ul>
    </aside>

    ${sections}

    <section class="takeaways" id="takeaways" aria-labelledby="takeaways-title">
      <h2 id="takeaways-title">${icon("bookmark")}মনে রাখার মতো</h2>
      <ol>${lesson.takeaways.map((takeaway, takeawayIndex) => `<li><span class="n">${banglaNumber(takeawayIndex + 1)}.</span><span>${inline(takeaway)}</span></li>`).join("")}</ol>
    </section>

    ${renderExercise(lesson)}
    ${renderQuiz(lesson)}

    <section class="references" aria-labelledby="references-title">
      <h2 id="references-title">আরও গভীরে পড়তে</h2>
      <ul>${lesson.references.map((reference) => `<li><a href="${esc(reference.url)}" target="_blank" rel="noopener noreferrer">${esc(reference.label)} ${icon("external")}</a></li>`).join("")}</ul>
    </section>

    <nav class="lesson-nav" aria-label="পাঠের নেভিগেশন">
      ${previous ? `<a href="${pageHref(lessonPath(previous))}" rel="prev">${icon("arrowLeft")}<span><span class="dir">আগের পাঠ</span><span class="ttl">${esc(previous.title)}</span></span></a>` : "<span></span>"}
      ${next ? `<a class="next" href="${pageHref(lessonPath(next))}" rel="next"><span><span class="dir">পরের পাঠ</span><span class="ttl">${esc(next.title)}</span></span>${icon("arrowRight")}</a>` : ""}
    </nav>

    <footer class="article-foot">
      <span>শেখা হোক নিজের ভাষায়। · <a href="${pageHref("privacy/")}">গোপনীয়তা নীতি</a> · <a href="${pageHref("about/")}">বইয়ের তথ্য</a></span>
      <a href="#main">উপরে ফিরুন ↑</a>
    </footer>
  </article>`;

  const content = `<main id="main">
  <div class="reading-progress" aria-hidden="true"></div>
  <div class="lesson-shell">
    <aside class="book-sidebar" aria-label="বইয়ের সূচিপত্র">${bookNav(lesson.id)}</aside>
    <div>
      <details class="mobile-toc"><summary>${icon("book")}সূচিপত্র ও অন্য পাঠ</summary><div class="toc-panel">${bookNav(lesson.id)}</div></details>
      ${article}
    </div>
    <aside class="page-rail" aria-label="এই পাতায়">
      <h2>এই পাতায়</h2>
      <ul>${railAnchors.map((anchor) => `<li><a href="#${esc(anchor.id)}">${esc(anchor.title)}</a></li>`).join("")}</ul>
    </aside>
  </div>
</main>`;

  const learningResourceLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.subtitle,
    inLanguage: config.language,
    learningResourceType: "Lesson",
    educationalLevel: lesson.level,
    timeRequired: `PT${lesson.duration}M`,
    url: lessonCanonical(lesson),
    mainEntityOfPage: lessonCanonical(lesson),
    dateModified: today,
    author: { "@type": "Person", name: config.author },
    publisher: { "@type": "Person", name: config.author },
    isPartOf: {
      "@type": "Book",
      name: config.name,
      url: siteUrl,
    },
    teaches: lesson.objectives,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "প্রথম পাতা", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "সব পাঠ", item: url("lessons/") },
      { "@type": "ListItem", position: 3, name: lesson.title, item: lessonCanonical(lesson) },
    ],
  };

  return page({
    title: `${lesson.title} — ${part.title} | ${config.name}`,
    description: lesson.subtitle,
    path: lessonPath(lesson),
    active: "lessons",
    bodyClass: "page-lesson",
    content,
    jsonLd: [learningResourceLd, breadcrumbLd],
    keywords: [lesson.title, lesson.level, part.title, "TypeScript বাংলা", ...lesson.objectives.slice(0, 2)],
    ogType: "article",
  });
}

/* ------------------------- lessons index ------------------------- */

function lessonsIndexPage(): string {
  const parts = bookParts
    .map((part) => {
      const partLessons = lessons.filter((lesson) => lesson.part === part.number);
      return `<section class="part-card" aria-labelledby="part-${part.number}">
        <div class="part-head"><span class="part-number">পর্ব ${String(part.number).padStart(2, "0")}</span></div>
        <h2 class="part-title" id="part-${part.number}">${esc(part.title)}</h2>
        <p class="part-desc">${esc(part.description)} · ${banglaNumber(partLessons.length)}টি পাঠ</p>
        <ul class="lesson-list">
          ${partLessons.map((lesson) => {
            const index = lessons.findIndex((item) => item.id === lesson.id) + 1;
            return `<li><a href="${pageHref(lessonPath(lesson))}"><span class="lno">${String(index).padStart(2, "0")}</span><span>${esc(lesson.title)}<span class="part-desc" style="display:block;margin-top:2px">${esc(lesson.level)} · ${esc(lesson.subtitle.slice(0, 72))}${lesson.subtitle.length > 72 ? "…" : ""}</span></span><span class="ldur">${banglaNumber(lesson.duration)} মিনিট</span></a></li>`;
          }).join("")}
        </ul>
      </section>`;
    })
    .join("");

  const content = `<main id="main">
  <header class="page-hero">
    <div class="page-hero-inner">
      <div class="breadcrumb"><a href="${pageHref()}">বই</a>${icon("chevronRight")}<span aria-current="page">সব পাঠ</span></div>
      <h1>সব পাঠ</h1>
      <p class="lead">${banglaNumber(lessons.length)}টি পাঠ, ${banglaNumber(bookParts.length)}টি পর্বে সাজানো। যেকোনো পাঠ থেকে শুরু করতে পারেন—প্রতিটি পাঠে বাস্তব কোড, অনুশীলন ও কুইজ রয়েছে।</p>
      <div class="meta"><span>${banglaNumber(totalMinutes)} মিনিট</span><span>শুরুর পাঠ থেকে প্রজেক্ট</span><span>সম্পূর্ণ বাংলায়</span></div>
    </div>
  </header>
  <section class="section-wrap" aria-label="বইয়ের সূচিপত্র">
    <div class="parts-grid">${parts}</div>
  </section>
</main>`;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "প্রথম পাতা", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "সব পাঠ", item: url("lessons/") },
    ],
  };
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${config.name} — সব পাঠ`,
    numberOfItems: lessons.length,
    itemListElement: lessons.map((lesson, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: lesson.title,
      url: lessonCanonical(lesson),
    })),
  };

  return page({
    title: `সব পাঠ — ${banglaNumber(lessons.length)}টি বাংলা TypeScript পাঠ | ${config.name}`,
    description: `TypeScript বাংলা বইয়ের সম্পূর্ণ সূচিপত্র: ${banglaNumber(lessons.length)}টি পাঠ, ${banglaNumber(bookParts.length)}টি পর্ব, ${banglaNumber(totalMinutes)} মিনিট। শুরু থেকে টাইপ ইঞ্জিনিয়ারিং ও প্রজেক্ট পর্যন্ত।`,
    path: "lessons/",
    active: "lessons",
    bodyClass: "page-lessons",
    content,
    jsonLd: [breadcrumbLd, itemListLd],
    keywords: ["TypeScript বাংলা সূচিপত্র", "TypeScript পাঠ", "বাংলা টাইপস্ক্রিপ্ট বই"],
  });
}

/* --------------------------- info pages -------------------------- */

function infoPage(options: {
  path: string;
  active: string;
  title: string;
  description: string;
  body: string;
  jsonLd?: unknown[];
  robots?: string;
  keywords?: string[];
}): string {
  const content = `<main id="main">
  <header class="page-hero">
    <div class="page-hero-inner">
      <div class="breadcrumb"><a href="${pageHref()}">বই</a>${icon("chevronRight")}<span aria-current="page">${esc(options.title)}</span></div>
      <h1>${esc(options.title)}</h1>
      <p class="lead">${esc(options.description)}</p>
    </div>
  </header>
  <div class="info-shell"><article class="info-article">${options.body}</article></div>
</main>`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "প্রথম পাতা", item: siteUrl },
      { "@type": "ListItem", position: 2, name: options.title, item: url(options.path) },
    ],
  };
  return page({
    title: `${options.title} | ${config.name}`,
    description: options.description,
    path: options.path,
    active: options.active,
    bodyClass: "page-info",
    content,
    jsonLd: [...(options.jsonLd || []), breadcrumbLd],
    robots: options.robots,
    keywords: options.keywords,
  });
}

function legalSectionsHtml(sections: ReturnType<typeof getPrivacySections>): string {
  return sections
    .map((section) => `<section class="info-section" id="${esc(section.id)}"${section.english ? ' lang="en"' : ""}>
      <h2>${esc(section.title)}</h2>
      ${section.paragraphs.map((paragraph) => `<p${section.english ? ' class="english"' : ""}>${inline(paragraph)}</p>`).join("")}
    </section>`)
    .join("");
}

function aboutPage(): string {
  const body = `<section class="info-section">
    <h2>এই বই / The Book</h2>
    <p>${esc(config.name)}: ${banglaNumber(lessons.length)}টি বাংলা পাঠ, বাস্তব কোড উদাহরণ, অনুশীলন ও কুইজ নিয়ে তৈরি একটি স্বতন্ত্র শিক্ষামূলক বই। এতে কোনো অ্যাকাউন্ট, বিজ্ঞাপন, অ্যানালিটিক্স বা ইন-অ্যাপ পেমেন্ট নেই।</p>
    <p>এটি Microsoft বা TypeScript টিমের অফিসিয়াল বই, স্পনসরকৃত পণ্য বা সার্টিফিকেশন প্রোগ্রাম নয়। বইয়ের কোডগুলো শেখার উদ্দেশ্যে তৈরি; প্রোডাকশনে ব্যবহারের আগে নিজস্ব পরীক্ষা ও নিরাপত্তা যাচাই করে নেওয়া জরুরি।</p>
    <p class="english" lang="en">Independent educational reader with bundled lessons. No accounts, ads, analytics or paid services. Existing software and font copyright notices remain with their respective holders.</p>
  </section>
  <section class="info-section">
    <h2>সংস্করণ ও প্রকাশক / Version And Publisher</h2>
    <p>বই / Book: ${esc(config.name)}</p>
    <p>সংস্করণ / Version: ${esc(config.version)}</p>
    <p>প্রকাশক / Publisher: ${esc(config.author)}</p>
    <p>Android package: ${esc(config.androidPackage)}</p>
    <p>লক্ষ্য পাঠক / Intended audience: ${esc(config.targetAudience)}</p>
    <p>নীতি পর্যালোচনা / Policy review: ${esc(config.policyReviewedOn)}</p>
  </section>
  <section class="info-section">
    <h2>নীতিমালা ও স্বীকৃতি / Policies And Notices</h2>
    <div class="info-actions">
      <a href="${pageHref("privacy/")}">গোপনীয়তা নীতি / Privacy Policy ${icon("chevronRight")}</a>
      <a href="${pageHref("terms/")}">ব্যবহারের শর্ত / Terms Of Use ${icon("chevronRight")}</a>
      <a href="${pageHref("licenses/")}">লাইসেন্স ও স্বীকৃতি / Licenses ${icon("chevronRight")}</a>
    </div>
  </section>
  <section class="info-section">
    <h2>যোগাযোগ / Contact</h2>
    <p>যেকোনো সহায়তা, মতামত বা গোপনীয়তা-সংক্রান্ত প্রশ্নের জন্য প্রকাশকের ইমেইল ঠিকানায় যোগাযোগ করতে পারেন। নিচের লিংকে চাপলে আপনার ইমেইল অ্যাপ খুলবে; আপনি নিজে পাঠালে তবেই ইমেইল যাবে।</p>
    <div class="info-actions"><a href="mailto:${esc(config.email)}">${icon("external")}${esc(config.email)}</a></div>
    <p class="english" lang="en">Privacy and support contact: ${esc(config.email)}. Tapping this link opens your email app; an email is sent only if you choose to send it.</p>
  </section>
  <section class="info-section">
    <h2>ব্রাউজারে সংরক্ষিত তথ্য / Local Browser Preferences</h2>
    <p>এই ওয়েবসাইট আপনার পড়ার সুবিধার জন্য শুধু থিম (লাইট/ডার্ক) এবং লেখার আকারের পছন্দ আপনার ব্রাউজারের লোকাল স্টোরেজে রাখে। এই তথ্য কোনো সার্ভারে পাঠানো হয় না এবং কোনো অ্যাকাউন্ট তৈরি করা হয় না। ব্রাউজারের সাইট ডেটা মুছে ফেললে বা প্রাইভেট উইন্ডো বন্ধ করলে এই পছন্দগুলো মুছে যেতে পারে।</p>
    <p class="english" lang="en">This static website stores only your theme and text-size preference in your browser's local storage. No account is created and no preference is sent to a server.</p>
  </section>
  <div class="info-callout">
    <p>সব পাঠ, কোড ও নোটিস এই সাইটে স্থিরভাবে প্রকাশিত। কোনো পাঠে ভুল চোখে পড়লে বা মতামত থাকলে উপরের ইমেইলে জানাতে পারেন।</p>
  </div>`;

  return infoPage({
    path: "about/",
    active: "about",
    title: "বই ও প্রকাশক / About",
    description: "TypeScript বাংলা বই, এর প্রকাশক, সংস্করণ, নীতিমালা ও যোগাযোগের তথ্য। About the book, publisher, version and policies.",
    body,
    keywords: ["TypeScript বাংলা বই", "Mamun Miah", "বাংলা প্রোগ্রামিং বই", "About TypeScript Bangla"],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: `বই ও প্রকাশক | ${config.name}`,
        url: url("about/"),
        inLanguage: config.language,
        mainEntity: {
          "@type": "Book",
          name: config.name,
          author: { "@type": "Person", name: config.author },
          inLanguage: config.language,
          numberOfPages: lessons.length,
        },
      },
    ],
  });
}

function privacyPage(): string {
  const sections = getPrivacySections(publication);
  const body = `${legalSectionsHtml(sections)}
  <section class="info-section" id="contact">
    <h2>যোগাযোগ / Contact</h2>
    <p>গোপনীয়তা-সংক্রান্ত প্রশ্ন বা অনুরোধের জন্য প্রকাশকের ইমেইল ঠিকানায় যোগাযোগ করুন।</p>
    <div class="info-actions"><a href="mailto:${esc(config.email)}">${icon("external")}${esc(config.email)}</a></div>
    <p class="english" lang="en">Privacy and support contact: ${esc(config.email)}. This is an independent educational project.</p>
  </section>`;
  return infoPage({
    path: "privacy/",
    active: "privacy",
    title: "গোপনীয়তা নীতি / Privacy Policy",
    description: "ডিভাইসে সংরক্ষিত পড়ার অগ্রগতি, ক্লিপবোর্ড, বাইরের লিংক এবং তথ্য মুছে ফেলার নিয়ম। Local reading data, clipboard, external links and deletion.",
    body,
    keywords: ["গোপনীয়তা নীতি", "Privacy Policy", "TypeScript বাংলা"],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `গোপনীয়তা নীতি | ${config.name}`,
        url: url("privacy/"),
        inLanguage: config.language,
        dateModified: config.policyReviewedOn,
      },
    ],
  });
}

function termsPage(): string {
  const sections = getTermsSections(publication);
  return infoPage({
    path: "terms/",
    active: "terms",
    title: "ব্যবহারের শর্ত / Terms Of Use",
    description: "স্বতন্ত্র শিক্ষামূলক বই হিসেবে ব্যবহার, উদাহরণ কোডের সীমাবদ্ধতা ও প্রযোজ্য লাইসেন্স। Independent educational use, example limitations and applicable licenses.",
    body: legalSectionsHtml(sections),
    keywords: ["ব্যবহারের শর্ত", "Terms of Use", "TypeScript বাংলা"],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `ব্যবহারের শর্ত | ${config.name}`,
        url: url("terms/"),
        inLanguage: config.language,
      },
    ],
  });
}

function licensesPage(): string {
  const body = `<section class="info-section">
    <h2>লাইসেন্স নোটিস সম্পর্কে / About These Notices</h2>
    <p>এই পাতায় প্রজেক্টের মূল MIT লাইসেন্স, ব্যবহৃত Manrope, Noto Sans Bengali ও Noto Serif Bengali ফন্টের পূর্ণাঙ্গ OFL লাইসেন্স এবং ব্যবহৃত React ও React Native প্যাকেজের MIT লাইসেন্স নোটিসগুলো হুবহু দেওয়া হয়েছে।</p>
    <p>প্রতিটি ওপেন সোর্স সফটওয়্যার ও ফন্টের কপিরাইট এবং লাইসেন্স সংশ্লিষ্ট মূল নির্মাতাদের অধীনেই সংরক্ষিত।</p>
    <p class="english" lang="en">These are selected, verbatim notices from the repository and installed direct packages. Each open-source component and font retains its own applicable copyright and license.</p>
  </section>
  ${openSourceNotices
    .map((notice) => `<section class="license-block">
      <h2>${esc(notice.name)} / ${esc(notice.license)}</h2>
      <p class="license-source">Source: ${esc(notice.source)}</p>
      <pre class="license-text">${esc(notice.text)}</pre>
    </section>`)
    .join("")}`;
  return infoPage({
    path: "licenses/",
    active: "about",
    title: "লাইসেন্স ও স্বীকৃতি / Licenses",
    description: "প্রজেক্টের মূল MIT লাইসেন্স, ব্যবহৃত তিনটি ফন্টের OFL লাইসেন্স এবং React ও React Native-এর কপিরাইট নোটিস। Bundled copyright and open-source license notices.",
    body,
    keywords: ["লাইসেন্স", "Licenses", "MIT", "SIL OFL", "TypeScript বাংলা"],
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: `লাইসেন্স ও স্বীকৃতি | ${config.name}`,
        url: url("licenses/"),
        inLanguage: config.language,
      },
    ],
  });
}

/* --------------------------- search page ------------------------- */

function searchPage(): string {
  const content = `<main id="main">
  <header class="page-hero">
    <div class="page-hero-inner">
      <div class="breadcrumb"><a href="${pageHref()}">বই</a>${icon("chevronRight")}<span aria-current="page">খুঁজুন</span></div>
      <h1>বইয়ের ভেতরে খুঁজুন</h1>
      <p class="lead">পাঠের নাম, বিষয়, সংজ্ঞা বা ব্যাখ্যা দিয়ে ${banglaNumber(lessons.length)}টি পাঠের ভেতরে খুঁজুন। বাংলা বা ইংরেজি—দুটোতেই লিখতে পারেন।</p>
    </div>
  </header>
  <div class="search-shell">
    <label class="search-field">
      ${icon("search")}
      <span class="visually-hidden">পাঠ খুঁজুন</span>
      <input id="search-page-input" type="search" placeholder="যেমন: জেনেরিক, narrowing, Promise, tsconfig…" autocomplete="off" spellcheck="false">
    </label>
    <p class="search-count" id="search-page-count" aria-live="polite">বইয়ের ${banglaNumber(lessons.length)}টি পাঠের ভেতরে খুঁজুন</p>
    <ul class="search-results" id="search-page-results"></ul>
    <noscript><p class="search-empty">সার্চ চালাতে জাভাস্ক্রিপ্ট প্রয়োজন। <a href="${pageHref("lessons/")}">সব পাঠের সূচিপত্র দেখুন</a>।</p></noscript>
  </div>
</main>`;
  return page({
    title: `খুঁজুন | ${config.name}`,
    description: `${config.name} বইয়ের ${banglaNumber(lessons.length)}টি পাঠের ভেতরে বিষয় ও পাঠ খুঁজুন।`,
    path: "search/",
    active: "lessons",
    bodyClass: "page-search",
    content,
    robots: "noindex,follow",
    keywords: ["TypeScript বাংলা সার্চ", "পাঠ খুঁজুন"],
  });
}

/* ----------------------------- 404 ------------------------------- */

function notFoundPage(): string {
  const content = `<main id="main">
  <div class="not-found">
    <div class="code" aria-hidden="true">404</div>
    <h1>পাতাটি খুঁজে পাওয়া যায়নি</h1>
    <p>লিংকটি হয়তো বদলে গেছে, নয়তো ঠিকানায় ছোট একটি ভুল আছে। বইয়ের সূচিপত্র থেকে পছন্দের পাঠে ফিরে যান।</p>
    <div class="hero-actions" style="justify-content:center">
      <a class="button" href="${pageHref()}">প্রথম পাতায় যান ${icon("arrowRight")}</a>
      <a class="text-link" href="${pageHref("lessons/")}">সব পাঠ দেখুন ${icon("chevronRight")}</a>
    </div>
  </div>
</main>`;
  return page({
    title: `পাতাটি পাওয়া যায়নি | ${config.name}`,
    description: "অনুরোধ করা পাতাটি পাওয়া যায়নি। বইয়ের সূচিপত্র থেকে পাঠ বেছে নিন।",
    path: "404.html",
    bodyClass: "page-404",
    content,
    robots: "noindex,follow",
    jsonLd: [],
  });
}

/* --------------------------- artifacts --------------------------- */

function searchIndex(): string {
  const entries = lessons.map((lesson, index) => {
    const part = partFor(lesson);
    const text = normalize([
      lesson.title,
      lesson.subtitle,
      lesson.id.replace(/-/g, " "),
      lesson.level,
      part.title,
      part.description,
      ...lesson.objectives,
      ...lesson.sections.flatMap((section) => [
        section.title,
        ...section.blocks.flatMap((block) => {
          if (block.kind === "paragraph" || block.kind === "callout") return [stripInline(block.text)];
          if (block.kind === "list") return block.items.map(stripInline);
          return [];
        }),
      ]),
      ...lesson.takeaways,
      lesson.exercise.title,
      stripInline(lesson.exercise.description),
      lesson.quiz.question,
      ...lesson.quiz.options,
      lesson.quiz.explanation,
    ].join(" "));
    return {
      order: index + 1,
      id: lesson.id,
      title: lesson.title,
      subtitle: lesson.subtitle,
      part: lesson.part,
      partTitle: part.title,
      level: lesson.level,
      duration: lesson.duration,
      url: pageHref(lessonPath(lesson)),
      text,
    };
  });
  return JSON.stringify(entries);
}

function sitemap(): string {
  const entries: { path: string; priority: string; changefreq: string; lastmod: string }[] = [
    { path: "", priority: "1.0", changefreq: "monthly", lastmod: today },
    { path: "lessons/", priority: "0.9", changefreq: "monthly", lastmod: today },
    ...lessons.map((lesson) => ({
      path: lessonPath(lesson),
      priority: "0.8",
      changefreq: "yearly",
      lastmod: today,
    })),
    { path: "about/", priority: "0.5", changefreq: "yearly", lastmod: today },
    { path: "privacy/", priority: "0.4", changefreq: "yearly", lastmod: config.policyReviewedOn },
    { path: "terms/", priority: "0.4", changefreq: "yearly", lastmod: today },
    { path: "licenses/", priority: "0.3", changefreq: "yearly", lastmod: today },
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((entry) => `  <url>
    <loc>${esc(url(entry.path))}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`).join("\n")}
</urlset>
`;
}

function manifest(): string {
  return JSON.stringify({
    name: config.name,
    short_name: config.shortName,
    description: config.description,
    lang: config.language,
    dir: "ltr",
    start_url: basePath,
    scope: basePath,
    display: "standalone",
    background_color: config.backgroundColor,
    theme_color: config.themeColor,
    icons: [
      {
        src: href("assets/images/icon-192.png"),
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: href("assets/images/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: href("assets/images/icon-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  });
}

/* ----------------------------- build ----------------------------- */

function write(path: string, contents: string) {
  const full = join(DIST, path);
  mkdirSync(join(full, ".."), { recursive: true });
  writeFileSync(full, contents, "utf8");
}

function build() {
  codeId = 0;
  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(DIST, { recursive: true });

  cpSync(join(ROOT, "assets"), join(DIST, "assets"), { recursive: true });
  cpSync(join(ROOT, "static", "site.css"), join(DIST, "assets", "site.css"));
  cpSync(join(ROOT, "static", "site.js"), join(DIST, "assets", "site.js"));
  cpSync(join(ROOT, "favicon.ico"), join(DIST, "favicon.ico"));
  write("assets/images/play-store-qr.svg", playStoreQrSvg);

  write("index.html", homePage());
  write("lessons/index.html", lessonsIndexPage());
  for (const lesson of lessons) write(join(lessonPath(lesson), "index.html"), lessonPage(lesson));
  write("about/index.html", aboutPage());
  write("privacy/index.html", privacyPage());
  write("terms/index.html", termsPage());
  write("licenses/index.html", licensesPage());
  write("search/index.html", searchPage());
  write("404.html", notFoundPage());
  write("search-index.json", searchIndex());
  write("sitemap.xml", sitemap());
  write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${url("sitemap.xml")}\n`);
  write("manifest.webmanifest", manifest());
  write(".nojekyll", "");
  if (customDomain) write("CNAME", `${customDomain}\n`);

  const pageCount = 7 + lessons.length;
  console.log(`Built ${pageCount} HTML pages + sitemap, robots, search index and manifest.`);
  console.log(`Site URL : ${siteUrl}`);
  console.log(`Base path: ${basePath}`);
  console.log(`Output   : ${DIST}`);
}

build();

if (process.argv.includes("--watch")) {
  const { watch } = await import("node:fs");
  let timer: ReturnType<typeof setTimeout> | undefined;
  const rebuild = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      try { build(); } catch (error) { console.error(error); }
    }, 150);
  };
  for (const target of [
    join(ROOT, "content"),
    join(ROOT, "static"),
    join(ROOT, "assets"),
    join(ROOT, "site.config.json"),
  ]) {
    watch(target, { recursive: true }, rebuild);
  }
  console.log("Watching content, static, assets and site.config.json for changes…");
}
