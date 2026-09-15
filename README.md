# Alex Plyushchay

Portfolio: [https://the-speck.github.io/Portfolio/](https://the-speck.github.io/Portfolio/)

Astro one-pager for hiring managers. Source of truth for copy is the 2026 resume.

## Local

```bash
npm install
npm run dev
```

The dev server serves the site at `/Portfolio/` to match GitHub Pages.

## Deploy

Push to `master`. GitHub Actions builds and publishes the site.

First time only: in the GitHub repo, **Settings → Pages → Source → GitHub Actions**. The repo currently serves `master` from the root; this project needs Actions so the Astro `dist/` output is what visitors get.
