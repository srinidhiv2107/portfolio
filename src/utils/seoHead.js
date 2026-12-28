import { SITE, PROFILES, PERSON } from "../constants/site.js";

const absolute = (path) => new URL(path, SITE.url).href;

const structuredData = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": `${SITE.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      url: `${SITE.url}/`,
      jobTitle: SITE.role,
      description: PERSON.description,
      worksFor: { "@type": "Organization", name: PERSON.employer },
      alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.university },
      knowsAbout: PERSON.knowsAbout,
      sameAs: Object.values(PROFILES),
    },
  ],
});

// Head tags for one URL as plain { tag, attrs, children } entries. The prerender step writes
// them into its HTML (renderHeadTags) and the browser keeps them current as the visitor moves
// between sections (documentHead.js). All section URLs serve the same page, so they share the
// canonical "/"; title, description and og:url stay per section for bookmarks and link previews.
export const headTags = ({ path, title, description, noindex }) => {
  const meta = (attrs) => ({ tag: "meta", attrs });
  if (noindex) {
    return [
      { tag: "title", children: title },
      meta({ name: "description", content: description }),
      meta({ name: "robots", content: "noindex, follow" }),
    ];
  }

  const url = absolute(path);
  return [
    { tag: "title", children: title },
    meta({ name: "description", content: description }),
    { tag: "link", attrs: { rel: "canonical", href: absolute("/") } },
    meta({ name: "robots", content: "index, follow, max-image-preview:large" }),
    meta({ name: "author", content: SITE.name }),
    meta({ property: "og:type", content: "website" }),
    meta({ property: "og:site_name", content: SITE.name }),
    meta({ property: "og:title", content: title }),
    meta({ property: "og:description", content: description }),
    meta({ property: "og:url", content: url }),
    meta({ property: "og:image", content: absolute(SITE.image.path) }),
    meta({ property: "og:image:width", content: String(SITE.image.width) }),
    meta({ property: "og:image:height", content: String(SITE.image.height) }),
    meta({ property: "og:image:alt", content: SITE.image.alt }),
    // X reads the og:* tags above for everything except the card type
    meta({ name: "twitter:card", content: "summary_large_image" }),
    {
      tag: "script",
      attrs: { type: "application/ld+json" },
      children: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
    },
  ];
};

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const renderHeadTags = (tags) =>
  tags
    .map(({ tag, attrs = {}, children }) => {
      const attributes = Object.entries(attrs)
        .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
        .join("");
      if (children === undefined) return `<${tag}${attributes} />`;
      // The JSON-LD text already has its "<" escaped, so it cannot close the script early
      const content = tag === "script" ? children : escapeHtml(children);
      return `<${tag}${attributes}>${content}</${tag}>`;
    })
    .join("\n    ");

export const sitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${absolute("/")}</loc></url>
</urlset>
`;
