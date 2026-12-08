// Gives every route its own static HTML head (title, description, canonical, Open Graph),
// so crawlers that read HTML before running JS see the right page, not a copy of the homepage.
// Runs after `vite build` (and after prerender, whose fuller output it leaves alone).
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const seoSrc = await readFile(path.join(root, "src/lib/seo.ts"), "utf8");
const SITE_URL = seoSrc.match(/SITE_URL = "([^"]+)"/)[1];
const pages = [...seoSrc.matchAll(/path: "([^"]+)",\s*title: "([^"]+)",\s*description:\s*"([^"]+)"/g)]
  .map(([, p, title, description]) => ({ path: p, title, description }));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const shell = await readFile(path.join(dist, "index.html"), "utf8");
let written = 0;
for (const page of pages) {
  if (page.path === "/") continue;
  const out = path.join(dist, page.path.slice(1), "index.html");
  if (existsSync(out)) continue; // prerendered locally: already has the full page
  const url = SITE_URL + page.path;
  const t = esc(page.title), d = esc(page.description);
  const html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description"\s+content=")[^"]*"/, `$1${d}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${t}"`)
    .replace(/(<meta property="og:description"\s+content=")[^"]*"/, `$1${d}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${t}"`)
    .replace(/(<meta name="twitter:description"\s+content=")[^"]*"/, `$1${d}"`);
  if (!html.includes(`href="${url}"`)) throw new Error(`canonical not set for ${page.path}`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html, "utf8");
  written += 1;
}
console.log(`route-heads: wrote ${written} route pages (${pages.length - 1} routes).`);
