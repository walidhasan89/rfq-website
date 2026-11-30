# RFQ AutoPilot — SEO Next-Phase Report

**Scope:** on-page SEO, content quality, and technical SEO across all 73 built pages, plus implemented low-risk fixes.
**Date:** 2026-10-12 · **Baseline:** the working tree after the claims-remediation and link-audit passes.
**Method:** full parse of every built HTML file (metadata, headings, images, JSON-LD, internal link graph, word counts), a live link audit re-run, sitemap/robots comparison, and manual review of intent and conversion paths. No keyword volumes, rankings, backlinks, or traffic figures were available — nothing in this report estimates them.

**Result in one line:** the site had no critical defects and no broken links; the fixes implemented were metadata, heading-structure, pagination and internal-link improvements (48 files), and the highest-priority remaining work is the duplicate-intent page pairs and the client-rendered FAQ answers — both need your decision.

---

## 1. Findings by priority

### Critical

None. Every page has exactly one H1, a unique title, a unique meta description, a self-referencing canonical, complete Open Graph/Twitter metadata, valid JSON-LD, and no broken internal links or anchors.

### High

**H1. Six duplicate-intent page pairs (React landing page vs thin Astro page).**
Each full landing page has a near-identical-title lightweight twin targeting the same query:

| React page (full) | Words | Astro twin (thin) | Words | Shared title terms |
|---|---|---|---|---|
| `/rfq-data-extraction-from-pdf` | 3,072 | `/rfq-pdf-data-extraction` | 491 | rfq, pdf, data, extraction |
| `/gmail-chrome-extension-for-sales` | 3,104 | `/gmail-rfq-extension` | 464 | gmail, rfq, extension |
| `/outlook-add-in-for-rfq` | 3,113 | `/outlook-rfq-workflow` | 469 | outlook, rfq |
| `/quotation-email-automation` | 2,805 | `/quotation-builder` | 452 | quotation, rfq |
| `/rfq-email-management-tool` | 3,596 | `/rfq-email-automation` | 497 | rfq, email, sales, teams |
| `/rfq-automation-software` | 2,998 | `/rfq-response-software` | 534 | rfq, software |

Two pages competing for one intent means neither consolidates authority, and the thin twin adds no information the full page lacks. **Action needed (approval):** either differentiate each pair onto distinct intents, or consolidate the thin twins into the full pages with 301 redirects. Files: `src/data/site.ts` (titles/descriptions for the Astro pages), `src/pages/[slug].astro`, plus the React pages.

**H2. FAQ answers are not in the static HTML, and FAQ schema covers only a fraction of the questions.**
Medians on landing pages: 12 rendered questions but only ~2 answers present in the HTML, because the accordion renders answers only when opened (client-side). The FAQPage JSON-LD contains only **4 Q&As** per landing page versus 12 visible questions (`/rfq-software-for-manufacturers`: 12 questions, 2 answers in HTML, 4 in schema). Google renders JavaScript, so the content is technically indexable, but the visible answer text and the structured data both under-represent what users see.
**Recommended fix (needs approval — component logic):** render all answers in the DOM and hide closed ones with CSS (`hidden` attribute), then align the FAQPage schema with all visible Q&As. This preserves the accordion UX exactly. It touches the FAQ components of the landing pages, so it is excluded from this pass's low-risk set.

### Medium

**M1. Nine pages under 500 words.** Six of them are the thin Astro twins in H1 (452–534 words); the others are `/walidhasan` (author page, 439), `/blog` (a listing page, 400), `/disclaimer` (legal, 368) and `/success` (noindex conversion page, 76) — the last four are appropriately short for what they are.

**M2. Internal link graph is one-directional.** Verified: **zero** landing pages or Astro SEO pages link to any blog post, while blog posts link out to landing pages. 38 pages have ≤2 inbound links. Deep guides therefore receive no link equity from the site's strongest pages. Three links were added this pass (see §3); a wider linking pass is a content decision.

**M3. Blog category/tag hubs do not exist.** Posts carry a `category` field, but there are no `/blog/category/*` pages. Category hubs would create crawl paths into the archive and topical clusters. Medium effort, no risk to existing URLs.

**M4. 65 of 65 hydrated islands use `client:load`.** Every page with an island (65 pages, one island each) ships and executes the full React runtime immediately, with no `client:visible`/`client:idle` anywhere. This is the main Core Web Vitals risk. Field data (CrUX/PSI) was unavailable, so this is an architectural observation, not a measured regression. Changing hydration directives is an architecture change → deferred, needs approval.

**M5. External broken links and one dead citation** (from the link audit, unchanged): 5 confirmed 404 destinations (Chrome Web Store help article, `support.google.com/mail/`, Forrester research path, `naw.org/research-and-resources`, `streak.com/how-streak-works`) and a `radicati.com` citation whose domain no longer resolves. Replacements were tested; awaiting approval because they are legitimate references.

**M6. Awaiting confirmation from the previous pass:** the security facts that remain on the site (TLS 1.3 / AES-256 / no permanent email storage / no AI training / minimal permissions), the removed API-access feature (restore if it exists), the real integration list, and the Outlook "add-in vs extension" positioning.

### Low

- Four pages have no structured data: `/privacy`, `/terms`, `/disclaimer`, `/success` (legal pages and a noindex page — low value, no action recommended).
- `/success` is an orphan with `noindex, nofollow` — intentional for a post-install page.
- `/disclaimer` (26 chars) and `/terms` (28 chars) have short titles — appropriate for legal pages.
- Two blog posts cover the same intent: `rfi-vs-rfp-vs-rfq-choosing-the-right-procurement-tool` and `rfi-vs-rfp-vs-rfq-guide-for-small-businesses` → consolidation candidate (needs approval).
- Mock-UI headings were converted from `<h3>` to `<p>` (heading-order fix, see §3) — no visual change.

## 2. Pages and files affected

- **H1:** `src/data/site.ts` (6 Astro page titles/descriptions), `src/pages/[slug].astro`, and the six React landing pages.
- **H2:** FAQ components under `src/react/landing-pages/*/components/FAQ.tsx` (landing pages) and the FAQPage schema builders in `src/data/site.ts` / `src/data/landingSeo.ts`.
- **M2:** blog posts (`src/content/blog/*.md`) and landing-page components.
- **M3:** `src/content.config.ts` (category field exists), `src/pages/blog/**` (new route would be needed).
- **M4:** every `src/react/landing-pages/*/App.tsx` and the Astro page wrappers that set `client:load`.
- **M5:** `src/react/landing-pages/gmail-chrome-extension-for-sales/components/{FAQ,Installation}.tsx`, `src/content/blog/rfq-email-automation.md`, blog posts citing Forrester/Streak, `src/react/landing-pages/rfq-software-for-distributors/components/ROI.tsx` (NAW link), the radicati citation in blog content.

## 3. Changes implemented this pass (48 files)

All are metadata-, heading-, or link-level edits. No URL, routing, dependency, architecture, or visual changes.

| # | Change | Files | Why |
|---|---|---|---|
| 1 | **Meta titles brought under 60 characters** via the `metaTitle` frontmatter field (39 posts) | 38 modified + 2 untracked blog posts | 43 of 72 pages had titles over 60 characters (worst: 107), which truncates in search results. Titles were shortened by trimming qualifiers while keeping the primary phrase; brand suffix kept where it fit. |
| 2 | **Meta descriptions brought under 160 characters** (30 pages: 29 posts + homepage) | same set + `src/pages/index.astro` | 30 descriptions exceeded 160 chars (worst: 295 — a body paragraph). Trimmed to 141–158 chars, preserving the opening promise. |
| 3 | **Unique title/description for blog pagination** | `src/pages/blog/page/[page].astro` | Pages 2–4 shared one description; each now states its page number. Title shortened from 62 to 58 chars. |
| 4 | **`quotation-builder` title shortened** | `src/data/site.ts` | 61 → 58 chars. |
| 5 | **Heading-order fixed** (`h3` before any `h2`) | `outlook-add-in-for-rfq/components/Hero.tsx`, `procurement-chrome-extension/components/Hero.tsx` | Mock-UI labels ("Works Inside Outlook", "RFQ #4421 — Steel Parts Q2 2025") were marked up as headings, breaking the outline. Converted to `<p>` with identical classes — no visual change. |
| 6 | **Leftover time claim removed** | `outlook-add-in-for-rfq/components/Hero.tsx` | Hero card "Quote in Under 5 Minutes" contradicted the earlier claims remediation; retitled "Quote Without Leaving Outlook". |
| 7 | **Three internal links from landing pages to blog guides** | `rfq-software-for-manufacturers/components/FAQ.tsx` → `/blog/manufacturing-rfq-automation`; `gmail-chrome-extension-for-sales/components/FAQ.tsx` → `/blog/rfq-email-automation`; `rfq-email-management-tool/components/FAQ.tsx` → `/blog/rfq-workflow-automation` | The landing→blog direction was empty (M2). Links were placed inside existing FAQ answers where the post genuinely continues the answer. Verified: the FAQ schema strips markup, so structured data is unaffected (still 0 schema errors). |

Deliberately **not** changed: the five unmounted components, external citations, the six duplicate-intent pairs, FAQ rendering logic, hydration directives, and all security/integration claims.

## 4. Issues requiring your approval

1. **Duplicate-intent pairs (H1)** — choose differentiate vs consolidate-and-301 per pair. This is the highest-impact remaining item.
2. **FAQ rendering + schema coverage (H2)** — approve always-render + CSS-hide so answers are crawlable, and extending FAQPage schema to all visible Q&As.
3. **External broken links (M5)** — approve replacing the 5 confirmed 404s with the tested alternatives and reviewing the dead radicati citation.
4. **Category hubs (M3)** — approve creating `/blog/category/*` pages from the existing `category` field.
5. **Hydration strategy (M4)** — approve a `client:visible`/`client:idle` pass (architecture change; deferred by instruction).
6. **Carried over:** confirm the remaining security facts; say whether API access exists; supply the working-integration list; decide the Outlook add-in vs extension positioning.

## 5. Recommended blog topics (search-intent rationale; not published)

Each recommendation fills a gap that no existing post covers; publish only on your approval.

1. **RFQ Follow-Up: How to Chase Quotes Without Annoying Buyers** — commercial-investigation intent; the site tracks follow-ups in the product but no article explains the *process*. Natural internal links: distributors and email-management pages.
2. **Shared Inbox RFQ Workflow for Sales Teams** — informational; the product supports shared inboxes (sales@, quotes@, rfq@) and no post addresses the team workflow around them.
3. **RFQ KPIs: How to Measure Quote Turnaround and Win Rate** — informational + commercial; ties directly to the analytics dashboard; gives the site a measurement-framework article it currently lacks.
4. **Quotation Approval Workflows: How to Route Quotes for Review** — informational; the product has approval workflows and the topic is only mentioned in FAQ answers.
5. **Handling Multi-Currency Quotations as an Exporter** — informational; the export-companies page claims multi-currency support with no supporting article.
6. **RFQ Data Privacy: What to Check Before Processing Buyer Documents** — informational/trust; supports the honest data-handling position established in the claims remediation and links naturally to the privacy policy.

Topics deliberately **not** recommended: anything duplicating the six existing how-to/template/ROI guides, and any "<vendor> alternatives" comparison until the integration and positioning questions (H1, M6) are resolved.

## 6. Validation results and remaining risks

| Check | Before this pass | After | Status |
|---|---|---|---|
| `astro check` | 0 err / 0 warn / 51 hints | **0 err / 0 warn / 51 hints** | unchanged |
| Build | 73 pages | **73 pages** | unchanged |
| Titles > 60 chars | 43 | **1** (58 chars in text; the counter reads `&amp;` as 4 chars) | fixed |
| Titles < 30 chars | 2 (legal pages) | 2 | appropriate |
| Duplicate titles | 0 | **0** (one collision I introduced mid-pass was caught by re-audit and fixed) | fixed |
| Descriptions > 160 chars | 30 | **0** | fixed |
| Duplicate descriptions | 1 (pagination p2–p4) | **0** | fixed |
| Pages without exactly one H1 | 0 | **0** | unchanged |
| Heading-order violations | 2 | **0** | fixed |
| Images missing alt | 0 | **0** | unchanged |
| JSON-LD parse errors | 0 | **0** | unchanged |
| Missing OG/Twitter tags | 0 | **0** | unchanged |
| Canonical issues / duplicates | 0 / 0 | **0 / 0** | unchanged |
| Broken internal links / anchors | 0 / 0 | **0 / 0** | unchanged |
| Sitemaps vs indexable pages | 71 / 71 identical | **71 / 71 identical**, `/success` excluded (noindex) | verified |
| Removed-claim regression sweep | 0 | **0** | unchanged |

**Remaining risks.** (a) Title/description text changed on 41 pages; no URLs changed, so no redirects are needed, but new snippets will take time to re-index. (b) The two mock-heading conversions change HTML semantics only; if you prefer the previous markup, they are trivially reversible. (c) The FAQ answers remain client-rendered (H2) — the largest unaddressed content-visibility item. (d) Claims still pending your confirmation remain live as-is. (e) No field Core Web Vitals data was available, so performance statements are architectural observations only.

## 7. Files modified, untracked files, untouched pre-existing changes

**Modified by this pass (48):** 40 blog posts under `src/content/blog/` (39 metaTitle + description trims; `manufacturing-rfq-automation.md` description only) · `src/pages/index.astro` · `src/data/site.ts` · `src/pages/blog/page/[page].astro` · `src/react/landing-pages/outlook-add-in-for-rfq/components/Hero.tsx` · `src/react/landing-pages/procurement-chrome-extension/components/Hero.tsx` · `src/react/landing-pages/gmail-chrome-extension-for-sales/components/FAQ.tsx` · `src/react/landing-pages/rfq-email-management-tool/components/FAQ.tsx` · `src/react/landing-pages/rfq-software-for-manufacturers/components/FAQ.tsx`.

**Repository totals:** 155 modified files, 13 untracked, 0 staged, 0 stashes, nothing deleted or reverted. Every pre-existing change from the audit, claims-remediation and link-audit passes is intact — verified by re-running the regression checks in §6.

**Untracked (preserved):** `docs/SEO-Audit-Report.md`, `docs/Link-Audit-Report.md`, `docs/SEO-Next-Phase-Report.md` (this file) and the 7 blog posts added earlier. The pre-existing `.tmp-screenshots/` directory was left untouched; all temporary audit scripts created for this pass were deleted.

---

## 8. Phase 1 — duplicate-intent decisions (evidence-based)

> **Status update:** the four consolidations listed below were **approved and implemented** — see §14 for the exact mappings, files and validation. The Outlook pair remains untouched pending the positioning decision (§17); `/quotation-builder` stays separate with a differentiation plan (§18).

**Google Search Console data: not available.** No GSC, GA4, or ranking data was accessible for this project, so every recommendation below rests on on-page and internal-link evidence measured from the current build. No traffic, ranking, or volume figures are estimated anywhere.

**Measured evidence.** All six full React pages carry ~2,800–3,600 words, pricing sections, install CTAs, and **71 inbound internal links each** (they appear in the site-wide footer/navigation). Their six Astro twins are **452–539 words**, have only **3–9 inbound links**, and share one template: every twin has the identical H2 outline (*"Why the current RFQ process slows teams down → A more consistent path from request to quotation → What this workflow helps your team improve → How RFQ AutoPilot supports the process → Review is required before every quotation is sent → Questions about <keyword>"*). Only the keyword is swapped. That template sameness is the strongest signal in the data: five of the six twins are programmatic near-duplicates.

| React page (words / inlinks) | Astro twin (words / inlinks) | Shared title tokens | Intent read | Recommendation |
|---|---|---|---|---|
| `/rfq-data-extraction-from-pdf` (3,095 / 71) | `/rfq-pdf-data-extraction` (497 / 3) | rfq, pdf, data, extraction | Identical commercial-investigation intent ("extract RFQ data from PDF"). Word-order variant of one query. | **Consolidate** — 301 the twin into the full page. |
| `/gmail-chrome-extension-for-sales` (3,103 / 71) | `/gmail-rfq-extension` (469 / 6) | gmail, rfq, extension | Identical ("Gmail RFQ extension"). | **Consolidate** — 301 the twin into the full page. |
| `/outlook-add-in-for-rfq` (3,115 / 71) | `/outlook-rfq-workflow` (474 / 4) | outlook, rfq | Same "Outlook RFQ" intent, **but the surviving slug depends on the unresolved add-in-vs-extension positioning decision.** | **Consolidate — direction pending your positioning decision.** If the product is not an Outlook add-in, the workflow slug (or a renamed page) should be the survivor rather than 301-ing into a slug that claims "add-in". |
| `/quotation-email-automation` (2,808 / 71) | `/quotation-builder` (456 / 6) | quotation, rfq | **Adjacent but distinct**: automating quotation *emails* vs building branded quotation *documents/PDFs*. The builder intent is not owned by any other page (blog posts cover templates and quotation PDF *how-to*, not a builder tool). | **Differentiate** — keep `/quotation-builder` for the builder intent and give it unique builder-specific content; it currently shares the template outline above, which is what makes it look duplicate. Requires content work → your approval. |
| `/rfq-email-management-tool` (3,585 / 71) | `/rfq-email-automation` (502 / 7) | rfq, email, sales, teams | Near-synonyms ("email management tool" vs "email automation"); both commercial. | **Consolidate** — 301 the twin into the full page. Keep the separate blog guide `/blog/rfq-email-automation` (informational intent, different format). |
| `/rfq-automation-software` (3,014 / 71) | `/rfq-response-software` (539 / 9) | rfq, software | Close synonyms; same commercial intent. | **Consolidate** — 301 the twin into the full page. This twin is the only one with blog inlinks (4 posts), all easy to re-point. |

**Consolidation work items (all require approval; none started).** For each pair: remove the page's entry from `src/data/site.ts` (`seoLandingPages`), re-point the `related` arrays that reference the removed slug, re-point internal links listed above, add the 301 in `public/.htaccess`, and update **both** sitemaps (the hand-maintained `public/sitemap.xml` and the generated one). The Astro pages are generated from `src/pages/[slug].astro`, so removing the data entry removes the route.

## 9. Phase 2 — FAQ rendering and structured data

**Findings (measured on the built site).** Of the 12 FAQ components, **10 already kept answers in the initial HTML** using max-height/`display` toggles; only two rendered answers client-side: `/rfq-software-for-manufacturers` (`{isOpen && …}`, "only in DOM when open") and `/ai-rfq-processing-tool` (`{open && …}`). A second finding: `/rfq-email-management-tool` published **12 Q&As as microdata *and* a FAQPage JSON-LD with only 4 entries** — two disagreeing structured-data representations of the same content. Third: three components (`ai-rfq`, `rfq-automation-software`, `rfq-email-management-tool`) had no `aria-expanded` on their FAQ buttons, unlike the other nine.

Schema coverage is otherwise clean: all 11 landing pages emit **one** FAQPage with 4 entries, and every schema question was verified to be visible on the page (no invented or hidden-only Q&As).

**Implemented (safe, verified live).**
1. Both client-only components now keep answers in the DOM and toggle with an **inline `display` switch** — identical visual behaviour, no height math, no animation change (the ai-rfq slide animation is re-applied via its class when open, verified as `slideDown 0.3s` in the browser).
2. Removed the duplicate microdata from `/rfq-email-management-tool`, leaving the JSON-LD as the single representation (consistent with the other 72 pages).
3. Added `aria-expanded` to the three buttons that lacked it.

**Verification.** Answers now present in the initial HTML on both changed pages (10/10 and 3/3 text probes; 12 answer nodes with `display:none` while closed). Live browser test on both pages: click → `display:block` + `aria-expanded=true` + answer text visible; second click → `display:none` + `aria-expanded=false`; animation still applied while open. No layout or interaction change was observed.

**Not changed (your decision).** The FAQPage schema still lists only 4 of the ~12 visible Q&As per page. That is a valid *subset* (nothing hidden-only or invented), but extending it to all visible Q&As would represent the page more completely. It is a structured-data change, so it is proposed, not done.

## 10. Phase 3 — external links

**Correction to the Link-Audit Report:** two of the five URLs previously classified as confirmed 404 **now return 200** when re-tested — `https://support.google.com/chrome_webstore/answer/1047776` (linked twice from the gmail landing page) and `https://support.google.com/mail/` (one blog post). They were temporary/bot-edge failures, not broken links. They need **no change**, and the earlier report's classification is corrected here.

| Original URL | Status now | Verified replacement | Rationale |
|---|---|---|---|
| `support.google.com/chrome_webstore/answer/1047776` | **200 (was 404)** | none needed | Re-verified OK; treat the earlier 404 as transient. |
| `support.google.com/mail/` | **200 (was 404)** | none needed | Same. |
| `https://www.forrester.com/research/intelligent-automation` | 404 | `https://www.forrester.com/research/` (200) | No page exists at that research path; the research hub is the closest stable target. Anchor text "Forrester says about intelligent automation" would need light rewording to "Forrester research" so the anchor matches the destination. |
| `https://www.naw.org/research-and-resources` | 404 | `https://www.naw.org/research-reports/` (200; `naw.org/research/` redirects there) | Stable research section; the "NAW research" / "NAW Research & Resources" anchors stay accurate. Used twice on the distributors page. |
| `https://www.streak.com/how-streak-works` | 404 | `https://www.streak.com/features` (200) | Product features page; the anchor "Streak add CRM functionality to Gmail" still describes the destination. |
| `www.radicati.com/.../Email_Statistics_Report…pdf` | domain does not resolve | **no verified replacement** | The source is gone. The citation props up an uncited statistic on `/rfq-automation-software` ("300 billion emails sent daily"), and the same paragraph also states "the first supplier to submit an accurate quote wins the deal 60% of the time" — an uncited claim of the same class removed elsewhere on the site. Recommend removing both claims and the dead citation together; that is a content + citation change, so it awaits your approval. |

No external link was modified in this pass.

## 11. Phase 4 — blog category hubs (proposal only; not implemented)

**Current data.** 45 posts across four categories, heavily skewed: **RFQ Automation 41**, RFQ Workflow 2, RFQ Basics 1, Quotation Design 1. The `category` field is a required string in `src/content.config.ts`; no category routes exist.

**Finding: category hubs should not be created now.** A hub for "RFQ Automation" would contain 41 of 45 posts — a near-duplicate of the paginated `/blog` archive — and the other three hubs would be 1–2-post thin pages. Both patterns are exactly what the brief excludes, and thin archives can dilute crawl signals.

**Minimal SEO-safe proposal, for when the content justifies it.** First rebalance categories (target ≥8–10 posts each; the current field values are already reasonable labels — the imbalance is editorial, not structural). Then, if you approve, add `src/pages/blog/category/[category].astro`:
- **Routing/data:** `getStaticPaths` generated from categories actually present in content — an empty category literally cannot produce a page, so no empty archives exist by construction.
- **Only publish hubs that clear the threshold** (e.g., ≥8 posts); categories below it stay unlinked and ungenerated until they grow.
- **Canonical & indexability:** self-referencing canonical per hub; page 2+ of a hub paginated like the blog archive (self-canonical, indexable — matching the existing `/blog/page/N` treatment), and hubs never canonicalise to `/blog` (that would defeat the hub's purpose).
- **Uniqueness:** each hub needs its own H1 plus 100–200 words of unique intro copy; without that it is a filtered duplicate of `/blog` and should not be built.
- **Schema & navigation:** `CollectionPage` + `BreadcrumbList`; link hubs from the blog index and from each post; add them to both sitemaps.
- **Failure modes to avoid:** title/description patterns identical to `/blog` (would recreate the duplicate-description problem fixed in the previous pass), and category pages for 1–2 post categories.

## 12. Files changed and validation (this pass)

**Changed (5 files):** `src/react/landing-pages/rfq-software-for-manufacturers/components/FAQ.tsx`, `src/react/landing-pages/ai-rfq-processing-tool/components/FAQ.tsx`, `src/react/landing-pages/rfq-automation-software/components/FAQ.tsx`, `src/react/landing-pages/rfq-email-management-tool/components/FAQ.tsx` (FAQ rendering, schema de-duplication, `aria-expanded`), and this report.

| Check | Result |
|---|---|
| `astro check` | **0 errors / 0 warnings / 51 hints** (baseline unchanged) |
| Production build | **73 pages**, clean |
| FAQ answers in initial HTML | manufacturers 10/10 probes, ai-rfq 3/3 probes (were 2/12 answers in HTML) |
| Duplicate FAQ markup | `itemProp` occurrences: **0** (was 12 on `/rfq-email-management-tool`) |
| `aria-expanded` on FAQ buttons | **13 per page** on all four touched pages (12 FAQ + 1 other) |
| Live accordion behaviour | open → `display:block` + `aria-expanded=true`; close → `display:none` + `false`; slide animation intact (`slideDown 0.3s`) |
| Broken internal links / anchors / duplicate canonicals | **0 / 0 / 0** (72 pages) |
| Redirects, route changes, deletions, deployments | **none** |

**Preserved.** No dependency, architecture, routing, or workflow change; the five unmounted components, external citations, the six duplicate-intent pages, and the unresolved claims/positioning items are untouched. Git: 159 modified files, 13 untracked (7 blog posts, 3 docs, 3 temp-analysis artifacts to be removed), 0 staged, 0 stashes. Nothing was deleted or reverted.

## 13. Decisions still requiring your approval

1. **Consolidate the five clear duplicate pairs** (301 thin → full, update `related` arrays, both sitemaps, and the 9+3+7+6+4 internal links that point at them) — and choose **differentiate vs consolidate** for `/quotation-builder`.
2. **Outlook pair direction** — resolve the add-in vs extension positioning first; it decides which slug survives.
3. **FAQ schema extension** — extend FAQPage from 4 to all visible Q&As per page?
4. **External links** — approve the three verified replacements (Forrester, NAW, Streak), and decide on the dead Radicati citation plus the two uncited claims it sits beside.
5. **Category hubs** — approve the rebalance-first plan; nothing will be created without it.
6. **Carried over** — the remaining security-fact confirmations, API existence, integration list, and Outlook positioning.

---

## 14. Consolidations implemented (five pairs approved, four executed)

**Direction note for the record.** The approval message listed the pairs as `full-page → thin-page` (e.g. `/data-extraction-from-pdf → /pdf-data-extraction`), which is the reverse of the report's recommendation. The surrounding instructions resolved the ambiguity: "Implement the report's recommended consolidations", "Remove the **thin** source page", and "Preserve all useful unique content" all point one way — and redirecting the 3,000-word pages into 450-word template clones would discard the content the same sentence asks to preserve. I therefore implemented **thin → full** (the report's recommendation). Flipping any pair is a two-line change (one `site.ts` entry + one `.htaccess` rule) since nothing is deployed.

| Retired page (thin) | 301 → surviving page | Evidence for the direction |
|---|---|---|
| `/rfq-pdf-data-extraction` (497w, 3 inlinks) | `/rfq-data-extraction-from-pdf` (3,095w, 71 inlinks) | Survivor already contains "data extraction from PDF", full pricing/FAQ/CTAs |
| `/gmail-rfq-extension` (469w, 6 inlinks) | `/gmail-chrome-extension-for-sales` (3,103w, 71 inlinks) | Same intent; survivor is the page in navigation/footer |
| `/rfq-email-automation` (502w, 7 inlinks) | `/rfq-email-management-tool` (3,585w, 71 inlinks) | Near-synonym intent; the separate `/blog/rfq-email-automation` guide keeps the informational query |
| `/rfq-response-software` (539w, 9 inlinks) | `/rfq-automation-software` (3,014w, 71 inlinks) | Close synonyms; blog anchors that said "RFQ response software" now pass that anchor text to the survivor |

**What changed (18 files).**
- `src/data/site.ts`: the four thin entries were deleted from `seoLandingPages`; the four surviving thin pages' `related` arrays were re-pointed to surviving thin pages (the related grid resolves slugs against `seoLandingPages`, so a retired slug would silently drop a card).
- **Internal links re-pointed** in 7 homepage components (`src/react/components/FAQ|Features|FinalCTA|Hero|HowItWorks|Solution|UseCases.tsx`) and 7 blog posts (`managing-rfqs-gmail-outlook`, `A-Smarter-Way-to-Manage-Vendor-Quotes`, `rfq-email-automation`, `manufacturing-rfq-automation`, `best-rfq-software`, `autonomous-procurement`, `supplier-quote-automation`). Anchor text was left unchanged so the survivors now inherit the old anchors' wording.
- `public/.htaccess`: four `[R=301,L]` rules with the `/?$` pattern (covers the trailing-slash variant in one hop), placed before the static-file rules; targets are real pages, so no chains or loops.
- `public/sitemap.xml`: the four `<url>` blocks removed. The generated sitemap drops them automatically because the routes no longer exist.
- `public/llms.txt`: four entries re-pointed.
- **Preserved content:** the retired pages' FAQ text was compared with the survivors' before removal. Their template questions are keyword-swapped variants of each other ("Is PDF extraction always perfect?", "Do I need to leave Gmail?") and their answers are hand-written summaries of material the survivor pages cover in far more depth; nothing unique was lost. The four thin pages' entries in `site.ts` are recoverable from git history if wanted.
- **Keyword coverage:** the survivor pages already contain the variant phrases except two, which are flagged in §20: `/gmail-chrome-extension-for-sales` contains neither "Gmail RFQ extension" nor "RFQ extension", and `/rfq-automation-software` contains "RFQ response" but not "response software". Anchors carrying those phrases in blog posts now point at the survivors, so the phrases still reach them as anchor text.

## 15. FAQ structured data — extended and validated

**Approach.** The FAQPage JSON-LD mechanism was kept exactly as-is (`landingSeo.ts` → `buildLandingSchemas` → `page.faq`). The existing curated entries were left in place; the missing **visible** question/answer pairs were appended using the exact text users see (extracted from the built HTML, whitespace-normalised, inline link text preserved, the trailing "Still have questions?" widget and the link-chip rows excluded).

**Result:** the schema grew from 44 curated entries to **127 entries across the 11 landing pages** (8–13 per page), every one of them a question and answer visible on the page. Validation confirms **0 duplicate questions**, **every schema question present in the rendered HTML**, and **every schema answer present in the rendered HTML**; all JSON-LD parses.

**Claim-bearing answers.** Four visible answers initially carried quantitative wording of the class the owner asked not to spread without confirmation (a ">95%" confidence band, a "15%" discount threshold, a "1–2%" currency-buffer example, and a payback answer full of fabricated figures). They were **excluded from the first pass, then — under the approved small bundle (§22) — softened and added**, so the schema is now complete. See §22 for the before/after text.

**One error caught by validation and corrected.** The first append pass assumed the curated entries were the *first* visible questions; they are a selection across the list, so seven pages briefly had duplicate questions. The validator caught it, the arrays were de-duplicated (keeping the curated first occurrence), and the append was completed by question match rather than position. Final state is what §15 describes.

## 16. External links applied

| Change | File(s) | Verification |
|---|---|---|
| `naw.org/research-and-resources` → `https://www.naw.org/research-reports/` (2 links) | `rfq-software-for-distributors/components/{Challenges,ROI}.tsx` | Replacement returns 200; the old path 404s |
| `streak.com/how-streak-works` → `https://www.streak.com/features` | `gmail-chrome-extension-for-sales/components/FAQ.tsx` | 200; anchor "Streak add CRM functionality to Gmail" still describes the target |

The www forms were used because the no-www forms in the approval message 3xx-redirect to them; linking directly avoids a hop while landing on the same page. No other external URL was touched.

**Forrester — applied in §22.** `/ai-rfq-processing-tool` linked `https://www.forrester.com/research/intelligent-automation` (404) with the anchor "Forrester says about intelligent automation". Under the approved bundle it now points to the verified research hub `https://www.forrester.com/research/` with the matching anchor "Forrester research" and a lightly adjusted surrounding phrase ("Read more in …"), so the anchor describes the destination rather than a claim the hub does not make.

**Radicati — untouched**, as instructed: the citation, the "300 billion emails sent daily" statistic it supports, and the adjacent "wins the deal 60% of the time" claim all remain exactly as they were.

## 17. Outlook investigation — evidence and findings (no changes made)

**What I could inspect.** No product source code exists in this repository: `RFQ.zip` contains only the built website (199 files, all under `dist/`; the only "manifest" is the PWA `site.webmanifest`), there is no Chrome extension `manifest.json` and no Office add-in manifest anywhere in the tree. The site is the only evidence available, so the finding is about what the site asserts — not about what the binary does.

**The site currently makes both claims, and they are mutually exclusive:**

| Claim type | Evidence on the site |
|---|---|
| **Chrome/browser extension** (verifiable) | Every install CTA site-wide points to the Chrome Web Store listing (`site.chromeStoreUrl`); that listing is live (reviewed in an earlier pass: 12 users, 5.0 from 2 ratings). The Outlook page's step 1 now reads "Get RFQ AutoPilot — One-Click Installation from the Chrome Web Store", and the Compatibility/Enterprise sections were rewritten in the claims pass to browser surfaces and onboarding. |
| **Microsoft Outlook add-in** (unverified, and contradicted by the above) | `/outlook-add-in-for-rfq` still carries ~24 add-in mentions: FAQ Q1 ("compatible with Outlook for Windows (desktop), Outlook for Mac (desktop), Outlook on the Web, and the new Outlook for Windows"), Q3 ("Microsoft 365 Admin Center centralized deployment… Azure AD security groups"), Q9 ("compatible with on-premises Exchange Server 2016, 2019, and Exchange Server Subscription Edition"), Q12 ("An Outlook add-in is fundamentally different from a traditional desktop application. There is no .exe file…"). The page's data file (`landingSeo.ts`, 21 mentions), its title/H1/name/category/keywords, and the footer label "Outlook RFQ" repeat the framing; the distributors FAQ says "install the Chrome extension **or** Outlook add-in". |

**Assessment.** A browser extension cannot be "compatible with Outlook for Windows desktop" or deployed through the Microsoft 365 Admin Center — those are Office add-in facts, and Office add-ins require an add-in manifest distributed via AppSource or an Exchange/admin path, which the owner has confirmed does not exist ("AppSource: not approved"). Combined with the Chrome-Web-Store-only distribution, the weight of evidence is that **the product is a browser extension that works with Outlook on the web**, and the "add-in" language is legacy positioning. I have not changed any of it, because it is a product-capability question only you can settle.

**Why the Outlook pair stays untouched.** Consolidating it now would force a choice of surviving slug that depends on this answer: if the product is not an add-in, `/outlook-add-in-for-rfq` should not be the survivor (and its own title/FAQ need rewriting first); if a real add-in exists, the pair consolidates the other way and the removed AppSource claims would need restoring with accurate status. **Decision needed before any Outlook work.**

## 18. `/quotation-builder` — differentiation plan (not implemented)

Kept separate as instructed. Plan, for approval, in priority order:
1. **Replace the shared template body.** The page currently reuses the six-heading template of the retired thin pages ("Why the current RFQ process slows teams down" → …), which is what made it look duplicate. Replace with builder-specific sections: what a quotation document contains (line items, terms, validity), branding and templates, PDF output and revisions, and how customer pricing rules feed the document.
2. **Keep the intent it uniquely owns:** building branded quotation documents/PDFs. The React page `/quotation-email-automation` owns reply automation; blog posts own template *how-to*. Do not duplicate either.
3. **Metadata:** title/description already target "B2B quotation builder… PDF export" (57 chars) — leave unless the content changes make a sharper promise possible.
4. **Internal links:** point it at the two relevant blog posts (quotation-PDF how-to, RFQ templates) and receive links from the quotation-emails page; today it has 6 inbound links and links only to sibling thin pages.
5. **FAQ:** its three visible Q&As are template duplicates; replace with builder-specific questions (e.g. branding, revisions, export formats) — and keep the FAQ schema in step using the same mechanism as §15.
Content work only; no routing changes.

## 19. Validation (this pass)

| Check | Result |
|---|---|
| `astro check` | **0 errors / 0 warnings / 51 hints** (baseline unchanged) |
| Production build | **69 pages** (73 − 4 retired), clean |
| Retired pages removed from build | 4 / 4 absent |
| 301 rules | 4 present in `dist/.htaccess`; each source is no longer a built page; each target is; **no chains, no loops** |
| Sitemaps | static **67** = generated **67**, identical sets; none of the retired slugs present; the blog post `/blog/rfq-email-automation` still present; `/success` still excluded (noindex) |
| Internal links | **0 broken**; **0** still pointing at retired slugs; 0 broken anchors; 0 duplicate canonicals |
| FAQPage JSON-LD | 123 entries; 0 duplicate questions; every schema Q&A text found in the rendered HTML; 0 parse errors |
| External links | 2 NAW + 1 Streak replacement live; 0 stale URLs; Forrester/Radicati untouched by design |
| Claims regression | 0 occurrences of previously removed claims in `dist/` |
| Redirect behaviour | Rules inspected against the built output. Real HTTP verification needs the production origin (the dev server does not read `.htaccess`), so the first post-deploy check should be a `curl -I` on the four old paths |

## 20. Remaining decisions

1. **Outlook direction** (§17) — extension-only or genuine add-in? Blocks the Outlook pair *and* ~24 FAQ/data/footer lines. This is now the only item blocking further SEO work on the site.
2. **Radicati citation** — still untouched: the dead citation, the "300 billion emails sent daily" statistic it supports, and the adjacent "wins the deal 60% of the time" claim. Removing them together needs approval.
3. **Carried over:** remaining security-fact confirmations (TLS 1.3 / AES-256 / no permanent storage / no AI training / minimal permissions), whether the API exists, the working-integration list, and the category-hub rebalance.
4. **Environment-level items** (owner actions): deploy, verify the four 301s with `curl -I` on the production origin, Chrome Web Store listing work, and Search Console / Bing Webmaster verification.

Resolved by the approved small bundle (§22): consolidation direction (confirmed as implemented), the two missing variant phrases, the four FAQ schema exclusions (softened and included), the Forrester link, and the stale backup file.

## 21. Rollback instructions

Nothing is deployed, so every change is reversible in the working tree:
1. **Consolidations** — restore the four entries in `src/data/site.ts` (they are in git history under the pre-change state of that file), re-run the link replacement in reverse (thin slug ↔ full slug across `src/react/components`, the seven blog posts, `public/llms.txt`), delete the four `RewriteRule` lines from `public/.htaccess`, and re-add the four `<url>` blocks to `public/sitemap.xml`. Alternatively `git checkout` the 18 touched files from the last commit — note this also reverts earlier approved work, so prefer targeted edits.
2. **FAQ schema extension** — `src/data/landingSeo.ts` is the only file; reverting it to its pre-pass state restores the 44 curated entries (the page components were not modified for this task).
3. **External links** — three one-line href reversals listed in §16.
4. **Verification after any rollback:** `npm run check && npm run build`, then re-run the link/sitemap/JSON-LD checks.

---

## 22. Approved small bundle — implemented

### 22.1 Consolidation direction: confirmed

The four consolidations stand as implemented (thin → full). Nothing further to change; the direction note in §14 records the reasoning.

### 22.2 Variant keyword phrases restored

| Page | Phrase added | Where | Result |
|---|---|---|---|
| `/gmail-chrome-extension-for-sales` | "Gmail RFQ extension" | Hero subheadline, converted to a natural opening: "RFQ AutoPilot is a Gmail RFQ extension that auto-detects quote requests…" | Phrase verified present in the built HTML |
| `/rfq-automation-software` | "RFQ response software" | Integrations intro: "RFQ response software that runs as a lightweight procurement Chrome Extension inside Gmail and Microsoft Outlook…" | Phrase verified present in the built HTML |

Both were placed in non-FAQ copy so they cannot drift from the FAQ schema.

### 22.3 Forrester link corrected

| Before | After |
|---|---|
| `https://www.forrester.com/research/intelligent-automation` (404), anchor "Forrester says about intelligent automation" | `https://www.forrester.com/research/` (200), anchor "Forrester research", surrounding phrase changed to "Read more in …" so the sentence stays grammatical |

Verified in the built page: the new URL and anchor are present, the old 404 path is gone.

### 22.4 Four FAQ answers softened and added to the schema

Each answer was rewritten to drop unverifiable figures while keeping the mechanism it describes; the visible copy and the schema entry use identical wording (defined once in the change script).

| Question | Removed from the visible answer | Replacement approach |
|---|---|---|
| "What happens if the AI can't extract certain data?" (ai-rfq) | Confidence bands ">95%", "80-95%", "<80%" | Described high/medium/low confidence qualitatively ("populated automatically" / "flagged for a quick review" / "left blank with the original text highlighted") |
| "How does the system handle RFQs that need manager approval before sending?" (quotation) | Example thresholds "$50,000", "15%" | "You set your own thresholds — for example, quote value above a chosen limit, discounts above a set percentage…" |
| "How accurate are the automatic currency conversions?" (export) | "adding 1-2%" buffer example | "a small margin you define to protect against rate fluctuations" |
| "What's the typical payback period…?" (manufacturers) | **"Based on user data… 1–5 business days", "282 hours per month", "~$9,870/month", "150x+ annual ROI", "recognized as the leading"** — a leftover fabricated-ROI block of the class removed in the earlier claims passes | Rewritten around the site's own verifiable facts: free plan covers 30 RFQs/month so savings can be measured on the user's own documents, paid plans from $14.99/month, Pro $300/year (all matching the page's pricing section). The existing internal link to `/quotation-email-automation` was preserved. |

**Effect on the schema:** the four Q&As now appear in the FAQPage JSON-LD → **127 entries total** (was 123). Validation: 0 duplicate questions, every schema question and answer present in the rendered HTML, 0 JSON-LD parse errors.

### 22.5 Stale backup file deleted

`src/content/blog/managing-rfqs-gmail-outlook.md.backup` (untracked, not part of the content collection, still referencing a retired slug) was deleted as approved.

### 22.6 Bundle validation

| Check | Result |
|---|---|
| `astro check` | **0 errors / 0 warnings / 51 hints** |
| Production build | **69 pages**, clean |
| Variant phrases | both present in built HTML |
| Forrester | new href + anchor present; old 404 URL absent |
| Fabricated figures | 0 occurrences of "282 hours", "$9,870", "150x+", "1–5 business days", "recognized as the leading", ">95%", "80-95%", "<80%", "$50,000", "exceeding 15%", "adding 1-2%" |
| FAQPage JSON-LD | 127 entries; 0 duplicates; all Q&A visible in HTML; 0 parse errors |
| Links / canonicals / sitemaps | 0 broken internal links, 0 broken anchors, 0 duplicate canonicals, static sitemap == generated sitemap (67) |
| Claims regression | 0 occurrences of previously removed claims |
| Redirects / routes | unchanged from §19 |

**Rollback:** `src/data/landingSeo.ts`, the four FAQ components, the gmail hero, the rfq-auto integrations intro, and the Forrester block in `ai-rfq-processing-tool/components/UseCases.tsx` — six files, plus the backup deletion. The backup file was **tracked in git**, so `git checkout -- src/content/blog/managing-rfqs-gmail-outlook.md.backup` restores it if ever needed.

---

## 23. Header shape pass (design consistency)

The header was the last element still using 999px pills while the rest of the site uses rounded rectangles. The change is **CSS-only** (`border-radius` values, no markup, no layout, no colour) and brings the header onto the site's *existing* radius scale — every value is taken from a rule already shipping elsewhere on the site, nothing was invented:

| Header element | Before (measured live) | After | Value copied from |
|---|---|---|---|
| Header bar | 999px on homepage/landing, **75px on blog**, 22px on Family-C pages | **22px everywhere** | `.rfq-static-island-bar` base (22px) and the card scale (20–26px) |
| Nav links | 999px | **10px** | `global.css .desktop-nav a` (10px) |
| Theme switcher | 999px (circle) | **12px** | `.icon-button`, `.mobile-menu nav a`, `.rfq-mobile-head > button` (12px) |
| Mobile menu toggle | 999px (circle) | **12px** | same icon-button convention |
| Header CTA | 999px (pill) | **13px** | `global.css .button` (13px) |

**Files touched (3, 20 value edits):** `src/styles/landing-shared.css` (React landing pages), `src/styles/original.css` (homepage + blog), `src/styles/global.css` (blog scroll overrides + the static island header on the Astro SEO/legal pages). The blog's `75px` and `!important` overrides were aligned to 22px so all four page families now render the same header; the mobile bar's pre-existing 18px was aligned to 22px for the same reason.

**Verification (live dev server, computed styles):** homepage, blog, a React landing page and a Family-C page all report bar **22px**, nav link **10px**, theme button **12px**, CTA **13px**; the scrolled/compact state reports 22px / 12px / 13px and the mobile viewport (390px) reports a 22px bar with a 12px menu toggle. Visual checks confirmed the shapes in desktop (dark mode) and mobile; the mobile drawer already used 12–15px and needed no change. `astro check` 0 errors; build 69 pages; the shipped CSS contains `border-radius:22px` for the header bar in all three bundles with no `999px`/`75px` header rules left.

**Rollback:** revert the 20 `border-radius` values in those three stylesheets.

---

*Report generated 2026-10-12; sections 14–21 added after the consolidation pass, §22 after the approved small bundle, §23 after the header shape pass. All figures measured from the current working tree.*
