import { PAGES } from "./site.js";

// Nav order. The first entry is the default section. Sections come from PAGES in site.js.
// To bring the resume back: add a page there and re-enable it in MainContent.jsx.
export const sections = PAGES.map((page) => page.section);
