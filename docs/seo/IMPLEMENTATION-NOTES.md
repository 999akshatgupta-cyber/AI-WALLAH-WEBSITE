# SEO implementation notes (2026-08-07)

## What shipped

1. **Crawlable HTML** — semantic shell inside `#root` (nav/main/article/h1/footer + 200+ words) for non-JS crawlers; Playwright prerender after `vite build` for key routes when not on Vercel.
2. **`sitemap.xml` + `robots.txt` Sitemap line** + AI crawler allows + `llms.txt`.
3. **JSON-LD** Organization / WebSite / ProfessionalService / Person in `index.html`.
4. **Per-route titles, descriptions, canonicals** via `react-helmet-async` (`src/components/Seo.tsx`, `src/lib/seo.ts`).
5. **Dual H1 fixed** — intro “Hello” is no longer an `<h1>`.
6. **Stats** start at real values for crawlers, then animate on view.
7. **New pages** — `/solutions` hub + `/ai-for-ca-firms`, `/ai-for-coaching-institutes`, `/ai-for-customer-support` (answer-style content for AI/search).
8. **Nav/Footer** updated with Solutions links.
9. **LLM Scan fixes (2026-08-07)** — `Accept: text/markdown` → `/api/markdown`; `Content-Signal: ai-train=no, search=yes, ai-input=yes` in headers/meta/robots; meta description ≤160 chars.

## Skills used as playbooks

- `coreyhaines31/marketingskills` → `seo-audit`, `schema`, `ai-seo`
- Prior `AgriciDaniel/claude-seo` audit checklist in `docs/seo/FULL-AUDIT-REPORT.md`

## Verify after deploy

```bash
curl -sL https://aiwallah.in/sitemap.xml | head
curl -sL https://aiwallah.in/ | grep -o 'Automate up to 80' | head
curl -sL https://aiwallah.in/about | grep -o 'About AI WALLAH' | head
curl -sL https://aiwallah.in/ai-for-ca-firms | grep -o 'What is AI for CA firms' | head
```

Then submit sitemap in Google Search Console.
