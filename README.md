# Portfolio

My personal portfolio, live at [srinidhiv.dev](https://srinidhiv.dev): a site showcasing my skills, experience and projects.

## Tech stack

React 19 · Vite 8 · SCSS · Context API · EmailJS (contact form) · Google Analytics 4 · GitHub Pages

## Getting started

Needs Node 24 (the version is pinned in `.nvmrc`; with nvm run `nvm use`).

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev            # http://localhost:3000
```

### Environment variables

| Variable                 | Used for                                   |
| ------------------------ | ------------------------------------------ |
| `VITE_EMAIL_SERVICE_ID`  | EmailJS service (contact form)             |
| `VITE_EMAIL_TEMPLATE_ID` | EmailJS template (contact form)            |
| `VITE_EMAIL_PUBLIC_KEY`  | EmailJS public key (contact form)          |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 (empty = analytics off) |

`.env` is git-ignored. For deploys, the same four names are stored as repository Actions secrets.

## Scripts

| Command                | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Start the dev server                                  |
| `npm run build`        | Production build into `dist/` (the three steps below) |
| `npm run build:client` | Bundle the site with Vite                             |
| `npm run build:server` | Bundle `src/prerender.jsx` for Node (temporary)       |
| `npm run build:pages`  | Write the prerendered HTML pages and `sitemap.xml`    |
| `npm run preview`      | Serve the production build                            |
| `npm run lint`         | ESLint                                                |
| `npm run format`       | Format everything with Prettier                       |
| `npm run format:check` | Check formatting (used in CI)                         |

## Project structure

```text
src/
  components/   reusable UI (header, nav, footer, quotes, carousel, ...)
  pages/        one component per section (Home, Experience, Projects)
  data/         content as plain data (projects, experience, quotes)
  contexts/     app state (visitor name, current page and navigation)
  hooks/        shared hooks
  constants/    shared constants (nav sections, site facts for SEO)
  utils/        helpers (analytics, routes, SEO head tags, logo geometry)
  styles/       SCSS: tokens, typography, mixins and one file per component
  prerender.jsx entry for the build-time rendering of each page
scripts/        prerender.js writes the HTML pages after the builds
assets-src/     original, uncompressed images (the site uses the WebP copies in src/assets)
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install, lint, format check, build, then deploy to GitHub Pages. Pull requests run the same checks without deploying. The custom domain is configured in the repository's Pages settings.
