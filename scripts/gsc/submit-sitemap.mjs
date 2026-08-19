/**
 * Submit https://aiwallah.in/sitemap.xml to Search Console.
 */
import { getEnv, getWebmasters } from "./lib.mjs";

async function main() {
  const { siteUrl } = getEnv();
  const webmasters = await getWebmasters();

  const sites = await webmasters.sites.list();
  const entries = sites.data.siteEntry || [];
  const match =
    entries.find((s) => s.siteUrl === siteUrl) ||
    entries.find((s) => (s.siteUrl || "").includes("aiwallah.in"));

  if (!match) {
    throw new Error(
      `Property ${siteUrl} not found on this Google account. Add/verify it in Search Console first.`,
    );
  }

  const property = match.siteUrl;
  const feedpath = "https://aiwallah.in/sitemap.xml";

  console.log(`Submitting sitemap for ${property}`);
  console.log(`Feed: ${feedpath}`);

  await webmasters.sitemaps.submit({
    siteUrl: property,
    feedpath,
  });

  console.log("Submitted. Listing sitemaps...");
  const sm = await webmasters.sitemaps.list({ siteUrl: property });
  for (const item of sm.data.sitemap || []) {
    console.log(`- ${item.path} | lastSubmitted=${item.lastSubmitted || "n/a"}`);
  }
}

main().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
