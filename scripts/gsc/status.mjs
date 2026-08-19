/**
 * List Search Console properties, sitemaps, and recent search queries.
 */
import { getEnv, getWebmasters } from "./lib.mjs";

function ymd(d) {
  return d.toISOString().slice(0, 10);
}

async function main() {
  const { siteUrl } = getEnv();
  const webmasters = await getWebmasters();

  console.log("\n=== Search Console properties ===");
  const sites = await webmasters.sites.list();
  const entries = sites.data.siteEntry || [];
  if (!entries.length) {
    console.log("No properties found for this Google account.");
    console.log("Add https://aiwallah.in in Search Console first, then re-run.");
    return;
  }
  for (const s of entries) {
    console.log(`- ${s.siteUrl} (${s.permissionLevel})`);
  }

  const match =
    entries.find((s) => s.siteUrl === siteUrl) ||
    entries.find((s) => (s.siteUrl || "").includes("aiwallah.in"));

  if (!match) {
    console.log(`\nConfigured GSC_SITE_URL=${siteUrl} not in account list.`);
    console.log("Update GSC_SITE_URL in .env to one of the properties above.");
    return;
  }

  const property = match.siteUrl;
  console.log(`\n=== Using property: ${property} ===`);

  console.log("\n=== Sitemaps ===");
  try {
    const sm = await webmasters.sitemaps.list({ siteUrl: property });
    const list = sm.data.sitemap || [];
    if (!list.length) console.log("(none submitted yet)");
    for (const item of list) {
      console.log(
        `- ${item.path} | lastSubmitted=${item.lastSubmitted || "n/a"} | errors=${item.errors || 0} | warnings=${item.warnings || 0}`,
      );
    }
  } catch (e) {
    console.log("Could not list sitemaps:", e.message);
  }

  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 28);

  console.log(`\n=== Top queries (last 28 days: ${ymd(start)} → ${ymd(end)}) ===`);
  try {
    const analytics = await webmasters.searchanalytics.query({
      siteUrl: property,
      requestBody: {
        startDate: ymd(start),
        endDate: ymd(end),
        dimensions: ["query"],
        rowLimit: 25,
      },
    });
    const rows = analytics.data.rows || [];
    if (!rows.length) {
      console.log("No query data yet (common for new properties — wait for indexing).");
    } else {
      console.log("clicks | impressions | ctr | position | query");
      for (const r of rows) {
        const q = r.keys?.[0] || "";
        console.log(
          `${String(r.clicks ?? 0).padStart(6)} | ${String(r.impressions ?? 0).padStart(11)} | ${((r.ctr || 0) * 100).toFixed(1).padStart(5)}% | ${Number(r.position || 0).toFixed(1).padStart(6)} | ${q}`,
        );
      }
    }
  } catch (e) {
    console.log("Search analytics error:", e.message);
  }

  console.log(`\n=== Top pages (last 28 days) ===`);
  try {
    const analytics = await webmasters.searchanalytics.query({
      siteUrl: property,
      requestBody: {
        startDate: ymd(start),
        endDate: ymd(end),
        dimensions: ["page"],
        rowLimit: 15,
      },
    });
    const rows = analytics.data.rows || [];
    if (!rows.length) console.log("No page data yet.");
    for (const r of rows) {
      console.log(
        `${String(r.clicks ?? 0).padStart(6)} clicks | ${String(r.impressions ?? 0).padStart(6)} impr | ${r.keys?.[0]}`,
      );
    }
  } catch (e) {
    console.log("Page analytics error:", e.message);
  }
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
