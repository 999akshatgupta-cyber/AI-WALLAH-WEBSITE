# AI WALLAH — Full SEO + AI Search Audit

**Site:** https://aiwallah.in  
**Date:** 2026-08-07  
**Method:** Claude SEO skill framework (technical, content/E-E-A-T, schema, sitemap, GEO/AI search, on-page, images)  
**Industry detected:** Agency / professional services (AI consulting for Indian SMEs)  
**Scope:** Live site + local source. No code changes in this phase.

**Data limits this run:**
- PageSpeed Insights API: quota exceeded (no CWV field/lab scores)
- Firecrawl: credits exhausted (used browser + raw HTTP instead)

---

## Executive summary

| Metric | Score |
|--------|------:|
| **SEO Health Score** | **39 / 100** |
| Technical SEO | 35 / 100 |
| Content quality (when JS runs) | 55 / 100 |
| On-page SEO | 40 / 100 |
| Schema / structured data | 0 / 100 |
| Performance (CWV) | n/a (API blocked) |
| AI search readiness (GEO) | 25 / 100 |
| Images | 70 / 100 |

**Why impressions are low (root cause):**  
AI WALLAH is a **client-only Vite/React SPA**. The HTML Googlebot / many AI crawlers download contains an empty `<div id="root"></div>` and roughly **~6 indexable words**. Almost all meaning lives behind JavaScript. That alone explains weak classic SEO *and* weak AI-search citability — before keywords, content, or schema.

---

## What’s working

1. **HTTPS + HSTS** on Vercel (`strict-transport-security` present).
2. **Basic meta present** in `index.html`: title, description, Open Graph, Twitter cards.
3. **`robots.txt` exists** and allows crawling (`User-agent: *` → `Allow: /`).
4. **Human-facing copy is strong** once JS renders: clear positioning for Indian SMEs, real project examples, founder + contact paths (E-E-A-T foundations).
5. **Images in the rendered DOM** currently have alt text (0 missing alt on homepage sample).
6. **Internal navigation** covers Home / About / Projects / Founder / Contact.

---

## Critical findings (fix first)

### C1. Client-side SPA: crawlers see almost no content
**Observation:** Raw HTML for `/` is ~1.8KB with empty `#root`. Static word count ≈ 6.  
**Impact:** Google may eventually render JS, but many AI crawlers **do not execute JS**. ChatGPT/Perplexity/training crawlers often see a blank brand shell.  
**How we’d know this failed:** View-source / `curl` still shows empty root; AI answers never cite page passages.  
**Leading indicator:** Indexed text length in GSC URL Inspection / “view crawled page” > 500 words of real copy.  
**Fix direction (later, with your approval):** prerender/SSR (Astro/Next), or prerender critical routes + noscript fallbacks — not a meta-tag tweak.

### C2. Soft 404: `/sitemap.xml` returns HTML homepage
**Observation:** `https://aiwallah.in/sitemap.xml` returns `index.html` (SPA rewrite), not XML. No real sitemap file in `public/`.  
**Impact:** Search engines cannot discover a clean URL list; sitemap submissions in GSC will fail or mislead.  
**How we’d know this failed:** Fetching `/sitemap.xml` still starts with `<!doctype html>`.  
**Leading indicator:** Valid XML sitemap with all 5 routes listed; GSC “Sitemaps” status = Success.  
**Fix direction:** Add `public/sitemap.xml` + reference it in `robots.txt`. Confirm Vercel serves the file before the SPA catch-all.

### C3. No Schema.org / JSON-LD
**Observation:** 0 `application/ld+json` blocks on live homepage (raw + rendered).  
**Impact:** Weaker entity understanding (Organization, ProfessionalService, Person/founder). Hurts both classic rich understanding and AI entity linking.  
**How we’d know this failed:** Rich Results Test / schema validator still empty.  
**Leading indicator:** Organization + Person schema validating with no critical errors.  
**Fix direction:** Add Organization + WebSite + Person (Akshat) JSON-LD; optionally ProfessionalService. Do **not** add FAQPage for Google rich results (retired May 2026).

---

## High findings

### H1. Same document title + meta description on every route
**Observation:** `/`, `/about`, `/projects`, `/resume`, `/contact` all ship  
`AI WALLAH | Custom AI Workflows` + the same generic description.  
**Impact:** No unique SERP snippet per intent; About/Projects compete with Home for the same title.  
**Falsifiability:** Each route has a unique `<title>` and meta description matching its H1.  
**Fix direction:** Per-route head management (`react-helmet-async` or prerendered heads).

### H2. Dual H1 on homepage
**Observation:** Rendered homepage has two H1s: `Hello` (intro overlay) and the tagline.  
**Impact:** Dilutes the primary topic signal; intro H1 is not the brand message.  
**Falsifiability:** Exactly one H1 = tagline; intro uses a non-H1 element.  
**Fix direction:** Change intro “Hello” from `<h1>` to `<p>`/`<div>`.

### H3. Meta description does not match current positioning
**Observation:** Meta still says “mid-market businesses” / “Custom AI workflows”. Live hero says “Automate up to 80%…”, badge says “AI for Indian SMEs”.  
**Impact:** SERP snippet under-sells the real message; mismatch for AI summarizers that prefer title/meta.  
**Falsifiability:** Meta description mirrors homepage promise + India SME audience in ≤155 chars.

### H4. No canonical URLs
**Observation:** No `<link rel="canonical">` on any checked route.  
**Impact:** Weaker consolidation of `aiwallah.in` vs `www` / trailing-slash variants.  
**Falsifiability:** Every indexable page has a self-canonical absolute URL.

### H5. AI crawler / GEO: content not server-visible
**Observation (GEO):**  
- Citability of live passages is decent *after* JS (clear claims, examples).  
- But **technical accessibility for AI crawlers fails** because content is JS-gated.  
- `/llms.txt` also soft-404s to HTML (optional file; Google ignores it — do not treat as a ranking lever).  
- `robots.txt` allows all bots (good) but does not declare Sitemap.  
**GEO readiness score: 25 / 100** (content quality when rendered ≠ crawlability).  
**Falsifiability:** Non-JS fetch of `/` returns the tagline + at least one citable 134–167 word answer block in plain HTML.

### H6. Thin topical authority / no indexable content engine
**Observation:** Site is brochure + projects + founder. No blog/resources answering buyer questions (“AI for CA firms India”, “automate coaching institute reporting”, etc.).  
**Impact:** Few query surfaces → few impressions. Brand mentions elsewhere matter more for AI citations than on-site alone, but on-site still needs crawlable answers.  
**Falsifiability:** 3–5 crawlable answer pages targeting real buyer questions, each with unique title/H1.

---

## Medium findings

### M1. Homepage section duplication
“What we build” and “Core capabilities” both cover Intelligent Automation / Data / Customer Interaction. Fine for humans; dilutes unique topical blocks for crawlers.

### M2. Metric consistency risk (trust)
Hero: “up to **80%**”. Stats: “**60%** time saved”. Not a crawl bug, but hurts E-E-A-T if a buyer/AI compares both. Align framing (ceiling vs average) in copy.

### M3. OG image filename
`brand%20logo2.png` works but is messy. Prefer a dedicated 1200×630 `og-image.png` without spaces.

### M4. Intro overlay as first content
First H1 users and some renderers encounter is “Hello”, not the offer. Already covered under dual H1; also delays the primary message for assistive/AI summary paths.

### M5. Animated stats start at 0
Count-up depends on IntersectionObserver. A non-interactive snapshot can show “0+ / 0%”. Prefer SSR static final numbers, animate as progressive enhancement.

### M6. Name collision
Unrelated education brands also use “AI Wallah”. Differentiating copy (“AI WALLAH — custom AI systems for Indian SMEs / NITK”) in titles and Organization schema `alternateName` / `description` helps entity disambiguation.

---

## Low findings

- No `hreflang` (OK — single-language India English site).
- No FAQ schema (correct not to chase FAQ rich results post–May 2026).
- Local SEO / GBP not audited deeply (optional later if you want map pack).
- Backlink / brand-mention graph not measured (needs Ahrefs/DataForSEO later).

---

## Category breakdown

### Technical SEO — 35/100
| Check | Status |
|-------|--------|
| HTTPS / HSTS | Pass |
| robots.txt present + allow | Pass |
| Sitemap valid XML | **Fail** (HTML soft 404) |
| Canonical | **Fail** |
| Indexable HTML body | **Fail** (JS-only) |
| SPA rewrite traps (`/sitemap.xml`, `/llms.txt`) | **Fail** |
| Security headers (basic) | Partial (HSTS yes) |

### On-page — 40/100
| Check | Status |
|-------|--------|
| Unique titles per route | **Fail** |
| Unique meta descriptions | **Fail** |
| Single clear H1 | **Fail** (homepage) |
| Heading hierarchy (H2/H3) | Pass (structure exists) |
| Internal links | Pass (basic) |

### Schema — 0/100
None detected. Recommended: `Organization`, `WebSite`, `Person` (founder), optional `ProfessionalService`.

### Content / E-E-A-T — 55/100
| Signal | Status |
|--------|--------|
| Clear who / what / for whom | Strong (About) |
| Founder page + contact | Present |
| Real project proof | Present (Projects) |
| Dates / last-updated | Missing |
| Primary-source citations | Light |
| Depth for search queries | Thin (no resources hub) |

### Images — 70/100
Alts present on homepage sample; large PNGs in `/projects` and `/builds` — later: compression / WebP, named files, OG asset cleanup.

### AI search (GEO) — 25/100
| Factor | Score note |
|--------|------------|
| Passage citability (post-JS) | Moderate–good |
| Question-based headings | Weak |
| SSR / non-JS access | **Critical fail** |
| Entity schema | Missing |
| Brand mentions off-site | Not measured this run |
| llms.txt | Missing (optional; not a Google lever) |

---

## Prioritized action plan (for your approval — not implemented)

| Priority | Action | Effort | Depends on | Expected effect |
|----------|--------|--------|------------|-----------------|
| 1 | Make key pages crawlable without JS (prerender/SSR or static HTML snapshots for `/`, `/about`, `/projects`, `/contact`, `/resume`) | High | — | Unblocks Google + AI crawlers |
| 2 | Ship real `sitemap.xml` + `Sitemap:` line in `robots.txt`; fix soft 404 | Low | Vercel static file routing | Clean discovery |
| 3 | Add Organization + Person + WebSite JSON-LD | Low | Accurate NAP/social URLs | Entity clarity |
| 4 | Unique title + meta per route | Medium | Head manager or prerender | Better SERP CTR |
| 5 | Fix dual H1 (intro Hello → non-H1) | Low | — | Cleaner topical signal |
| 6 | Rewrite meta to match India SME + tagline | Low | Copy sign-off | Snippet alignment |
| 7 | Align 80% vs 60% messaging | Low | Your preference | Trust |
| 8 | 3–5 answer pages (CA firms, coaching, support agents, “what we do”) | Medium–High | Content | Impressions growth |
| 9 | Optional `llms.txt` for non-Google AI tools | Low | After SSR | Nice-to-have only |
| 10 | GSC + Bing Webmaster + IndexNow | Low | Your Google account | Measurement |

**Do not do (noise / revert risk):**
- Keyword-stuffed homepage rewrite
- FAQPage schema for Google rich results
- Treating `llms.txt` as a ranking silver bullet
- Ecommerce / multi-location / hreflang packages
- Invented case studies or fake metrics

---

## Suggested implementation phases (after you say go)

**Phase A — Safe static wins (low revert risk)**  
Sitemap, robots Sitemap line, JSON-LD, dual-H1 fix, meta copy refresh, canonical tags (if we can inject heads).

**Phase B — Crawlability (highest impact)**  
Prerender or migrate critical routes so non-JS fetches see real copy. This is the real fix for “AI can’t read us.”

**Phase C — Growth content**  
Small set of answer pages + internal links from Home/About/Projects.

---

## How to verify later

1. `curl -sL https://aiwallah.in/ | wc -w` → should jump from ~6 to hundreds.  
2. `curl -sL https://aiwallah.in/sitemap.xml | head` → should show `<?xml`.  
3. Google Rich Results / Schema validator → Organization + Person.  
4. GSC → Coverage + Impressions trend over 28 days.  
5. Manual AI check: ask ChatGPT/Perplexity “What does AI WALLAH do?” and see if they cite aiwallah.in.

---

## Appendix — Evidence snapshot (2026-08-07)

- Raw `/` HTML: empty `#root`, title/meta only, no JSON-LD, no canonical.  
- `/about` document title: same as home.  
- Rendered home H1s: `Hello` + `Automate up to 80%…`.  
- `/sitemap.xml` and `/llms.txt`: return homepage HTML.  
- `robots.txt`: allows Googlebot/Bingbot/* ; no Sitemap directive.  
- Homepage rendered body text length ≈ 6.5k chars (JS-on).  
- Image alts: 0 missing in homepage sample (13 images).

---

*Audit only. No website files were modified for SEO in this phase.*
