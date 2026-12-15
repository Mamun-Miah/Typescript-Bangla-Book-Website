# TypeScript বাংলা — static website

A fast, SEO-ready static edition of the **TypeScript বাংলা** book. Every lesson,
exercise, quiz, reference and policy page is pre-rendered as plain HTML, CSS and
JavaScript — no framework, no build step, no Node.js.

## Run it

The whole site lives in [`docs/`](docs/) and uses only relative paths, so it
works anywhere.

- Open `docs/index.html` directly in a browser, or
- Serve it with any static server:

```bash
python3 -m http.server 4321 --directory docs
# http://localhost:4321
```

Everything works offline (navigation, theme, reading size, table of contents,
copy buttons). In-book search needs HTTP because browsers block `fetch()` of
local files; double-clicking `index.html` still gives full navigation.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In **Settings → Pages**, set **Source** to **Deploy from a branch**.
3. Choose the `main` branch and the `/docs` folder, then save.

The included `docs/CNAME` and `docs/.nojekyll` are used automatically. For a
different domain, edit `docs/CNAME`; for a project site without a custom domain,
delete it.

## Structure

| Path | Purpose |
| --- | --- |
| `docs/` | The complete pre-rendered site (47 pages + `404.html`) |
| `docs/assets/` | CSS, JS, fonts and images |
| `docs/search-index.json` | Client-side search data |
| `docs/lesson/` | One folder per lesson |
| `docs/sitemap.xml`, `docs/robots.txt` | SEO files |
| `docs/manifest.webmanifest` | PWA manifest |

## Editing

Edit the HTML/CSS/JS in `docs/` directly; it is the source of truth. Each lesson
is `docs/lesson/<slug>/index.html`, and assets are shared from `docs/assets/`.

## License

The book content and code are provided for educational use. Bundled font and
open-source notices are reproduced verbatim on the `docs/licenses/` page and in
`LICENSE` / `docs/assets/fonts/*-OFL.txt`.
