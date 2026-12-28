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

## Pages and SEO

The site is one scrolling page with three sections (about, experience, projects), plus a 404 page. `/experience/` and `/projects/` are real URLs that open the page at that section, and the address follows as you scroll. All three are rendered to plain HTML at build time (`npm run build`), so crawlers and link previews read the content without running JavaScript; their canonical address is `/`, which is the only one in `sitemap.xml`. `404.html` is what GitHub Pages serves for any other URL.

Each section has an entry in `PAGES` in `src/constants/site.js`: its URL, title and description. That list feeds the head tags (title, Open Graph, JSON-LD) and the nav tabs. To add a section, add an entry there and its component in `MainContent.jsx`. `public/` holds the static files: `robots.txt`, `og-image.png` (the link preview card) and the icons.

## Behaviour worth knowing

- **Intro:** the welcome animation plays on the first visit to `/` in a browser session, can be skipped (button or Esc), and never plays for visitors who prefer reduced motion. The page underneath is already in the HTML, so crawlers and no-JS visitors never wait for it.
- **Speech bubble:** six seconds into the home page, a bubble beside the photo asks what to call the visitor (until they skip or finish it). The name is kept in `localStorage` only and fills the greeting and the contact form.
- **Analytics:** GA4 is off without `VITE_GA_MEASUREMENT_ID`, on `localhost`, and for visitors who send Do Not Track or Global Privacy Control. One `page_view` is sent per visit and one `section_view` per section reached; the other custom events are `profile_click`, `project_link_click`, `gallery_open` and `contact_submit`. Mark the ones you care about as key events in GA, and in the data stream's enhanced measurement settings switch off "page changes based on browser history events", or scrolling counts as page views.
- **Contact form:** sent with EmailJS (rate limited to one message per 15 seconds, plus a hidden honeypot field for bots).
- **The trail:** the frame's left line doubles as a git branch (`src/hooks/useTrail.js`, `src/styles/Trail.scss`). It lights up to where the visitor is reading, and the section dividers are its commits. Any element with `data-node` inside `.journey` lights up with it.
- **Motion and accessibility:** entries below the fold ease in as they are scrolled to and the stars drift with the scroll; everything animated respects `prefers-reduced-motion` (see the end of `src/App.scss` and `SpaceBackground.scss`). The screenshot viewer is a native `<dialog>`, there is a skip link, and the site is checked with axe-core.
- **Fonts, icons and images:** Space Grotesk is self-hosted (`src/assets/fonts`) and the UI icons are inline Material Symbols (`src/components/Icon.jsx`), so neither needs a third-party request. Images are WebP; to add a screenshot, convert it (`cwebp -q 82 file.png -o file.webp`), put the WebP in `src/assets/project-images` and keep the original in `assets-src/`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install, lint, format check, build, then deploy to GitHub Pages. Pull requests run the same checks without deploying. The custom domain is configured in the repository's Pages settings.
