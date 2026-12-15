# TypeScript বাংলা — static website

A fast, SEO-ready static edition of the **TypeScript বাংলা** book. Every lesson,
exercise, quiz, reference and policy page is pre-rendered as plain HTML, CSS and
JavaScript — no framework, no build step, no Node.js.

## Run it

The site is the repository root and uses only relative paths, so it works
anywhere.

- Open `index.html` directly in a browser, or
- Serve it with any static server:

```bash
python3 -m http.server 4321
# http://localhost:4321
```

Everything works offline (navigation, theme, reading size, table of contents,
copy buttons). In-book search needs HTTP because browsers block `fetch()` of
local files; double-clicking `index.html` still gives full navigation.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In **Settings → Pages**, set **Source** to **Deploy from a branch**.
3. Choose the `main` branch and the `/ (root)` folder, then save.

`CNAME` and `.nojekyll` at the root are used automatically. For a different
domain, edit `CNAME`; for a project site without a custom domain, delete it.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Home page |
| `lesson/` | One folder per lesson (40 lessons) |
| `lessons/` | Full table of contents |
| `about/`, `privacy/`, `terms/`, `licenses/`, `search/` | Supporting pages |
| `assets/` | CSS, JS, fonts and images |
| `search-index.json` | Client-side search data |
| `sitemap.xml`, `robots.txt` | SEO files |
| `manifest.webmanifest` | PWA manifest |
| `404.html` | Not-found page |

## Editing

Edit the HTML/CSS/JS directly; it is the source of truth. Each lesson is
`lesson/<slug>/index.html`, and shared assets live in `assets/`.

Asset links carry a cache-busting `?v=` query (currently `1.0.2`). When you
change `site.css` or `site.js`, bump that query on every page so returning
visitors do not keep running cached files.

## License

The book content and code are provided for educational use. Bundled font and
open-source notices are reproduced verbatim on the `licenses/` page and in
`LICENSE` / `assets/fonts/*-OFL.txt`.
