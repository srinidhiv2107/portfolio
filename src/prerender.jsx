import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { PAGES, NOT_FOUND } from "./constants/site.js";
import { pageFor } from "./utils/routes.js";
import { headTags, renderHeadTags } from "./utils/seoHead.js";

// Built by `npm run build:server` and used by scripts/prerender.js, which writes one HTML file
// per URL in `urls`.
export const urls = [...PAGES, NOT_FOUND].map((page) => page.path);

export const render = (url) => ({
  html: renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>,
  ),
  head: renderHeadTags(headTags(pageFor(url))),
});
