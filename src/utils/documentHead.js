import { headTags } from "./seoHead.js";

// The tags headTags() writes for a page, except the structured data (the same on every page)
const MANAGED = [
  "meta[name='description']",
  "meta[name='robots']",
  "meta[name='author']",
  "meta[name='twitter:card']",
  "meta[property^='og:']",
  "link[rel='canonical']",
].join(",");

const selectorFor = ({ tag, attrs }) => {
  if (tag === "link") return `link[rel='${attrs.rel}']`;
  const key = attrs.name ? "name" : "property";
  return `meta[${key}='${attrs[key]}']`;
};

// Points the document head at a page. The prerendered HTML already has these tags, so on the
// first call nothing changes; after that it follows client-side navigation.
export const applyHead = (page) => {
  const wanted = new Set();

  for (const entry of headTags(page)) {
    if (entry.tag === "script") continue;
    if (entry.tag === "title") {
      document.title = entry.children;
      continue;
    }

    const selector = selectorFor(entry);
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement(entry.tag);
      document.head.append(element);
    }
    for (const [name, value] of Object.entries(entry.attrs)) element.setAttribute(name, value);
    wanted.add(element);
  }

  // Tags the page does not want (a 404 has no canonical or Open Graph tags)
  for (const element of document.head.querySelectorAll(MANAGED)) {
    if (!wanted.has(element)) element.remove();
  }
};
