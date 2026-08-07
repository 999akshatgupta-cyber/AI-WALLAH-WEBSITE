import { spawn } from "node:child_process";
import { copyFile, mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const port = 4179;
const base = `http://127.0.0.1:${port}`;

// Vercel build images lack Chromium system libs (e.g. libnspr4.so). Skip there so
// deploys never fail; local/CI machines with Playwright can still prerender.
if (process.env.VERCEL === "1" || process.env.SKIP_PRERENDER === "1") {
  console.log("Skipping prerender on this environment (VERCEL/SKIP_PRERENDER).");
  console.log("SEO still ships via sitemap, robots, JSON-LD, meta tags, and noscript.");
  process.exit(0);
}

const { chromium } = await import("playwright");

// Homepage is intentionally NOT prerendered: baking the full home HTML caused a
// flash of the tagline before the "Hello" intro on first load. Home still has
// schema + noscript in the Vite shell for crawlers; Google renders JS for `/`.
const routes = [
  "/about",
  "/projects",
  "/resume",
  "/contact",
  "/solutions",
  "/ai-for-ca-firms",
  "/ai-for-coaching-institutes",
  "/ai-for-customer-support",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForServer = async () => {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(base);
      if (res.ok || res.status === 404) return;
    } catch {
      // retry
    }
    await sleep(250);
  }
  throw new Error("Prerender server did not start");
};

const routeToFile = (route) => {
  if (route === "/") return path.join(dist, "index.html");
  return path.join(dist, route.replace(/^\//, ""), "index.html");
};

const shellPath = path.join(dist, "index.shell.html");
await copyFile(path.join(dist, "index.html"), shellPath);
const shellHtml = await readFile(shellPath, "utf8");

const server = spawn(
  "npx",
  ["--yes", "sirv", "dist", "--single", "--host", "127.0.0.1", "--port", String(port)],
  { cwd: root, stdio: "ignore", shell: true },
);

const rendered = new Map();

try {
  await waitForServer();
  const browser = await chromium.launch({ headless: true });

  for (const route of routes) {
    // Keep the SPA boot shell as index.html while capturing routes in memory
    await writeFile(path.join(dist, "index.html"), shellHtml, "utf8");

    const page = await browser.newPage();
    await page.goto(`${base}${route}`, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForSelector("#root h1", { timeout: 30000 });
    await page.waitForFunction(
      () => {
        const title = document.title || "";
        const rootText = document.getElementById("root")?.innerText || "";
        return title.length > 10 && rootText.length > 400;
      },
      { timeout: 30000 },
    );
    await sleep(700);

    rendered.set(route, await page.content());
    await page.close();
    console.log(`captured ${route}`);
  }

  await browser.close();

  // Restore the clean Vite shell for `/` (no prerendered home content)
  await writeFile(path.join(dist, "index.html"), shellHtml, "utf8");

  for (const route of routes) {
    const outFile = routeToFile(route);
    await mkdir(path.dirname(outFile), { recursive: true });
    await writeFile(outFile, rendered.get(route), "utf8");
    console.log(`wrote ${route} -> ${path.relative(root, outFile)}`);
  }

  await unlink(shellPath).catch(() => undefined);
  console.log("Prerender complete (homepage left as shell for intro UX)");
} finally {
  server.kill("SIGTERM");
}
