// Runs after the two builds (see package.json). Turns dist/index.html into one fully rendered
// HTML file per page, writes sitemap.xml, then removes the temporary server build.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { sitemapXml } from "../src/utils/seoHead.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const serverBuild = join(root, "dist-ssr");

const { urls, render } = await import(pathToFileURL(join(serverBuild, "prerender.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");

const ROOT = '<div id="root"></div>';
if (!template.includes(ROOT) || !template.includes("</head>")) {
  throw new Error("dist/index.html has no empty #root or no </head>; the prerender cannot fill it");
}

for (const url of urls) {
  const { html, head } = render(url);
  const page = template
    .replace("</head>", () => `    ${head}\n  </head>`)
    .replace(ROOT, () => `<div id="root">${html}</div>`);

  // "/projects/" becomes projects/index.html; "/404.html" stays 404.html
  const file = url.endsWith(".html") ? url.slice(1) : join(url.slice(1), "index.html");
  await mkdir(dirname(join(dist, file)), { recursive: true });
  await writeFile(join(dist, file), page);
  console.log(`prerendered ${url} -> dist/${file}`);
}

await writeFile(join(dist, "sitemap.xml"), sitemapXml());
await rm(serverBuild, { recursive: true });
