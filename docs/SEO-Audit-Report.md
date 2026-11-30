# RFQ AutoPilot — SEO Audit & Work Report

**Site:** rfqautopilot.com · **Repository:** `D:\Projects\Personal\RFQ-Website`
**Branch:** `claude/project-analysis-9cfwar` · **Date:** 2026-10-12
**Scope:** Full project analysis, blog publishing (7 articles), blog search UI fixes, complete SEO audit (6 phases), safe fix implementation, validation, off-page plan.

---

## ✅ Read this first — claims cleanup complete

**Update 2 (same day, after owner confirmation).** All certification claims (SOC 2 Type II, "independently audited", Microsoft AppSource, "Reviewed by Microsoft"), compliance labels (GDPR, ISO 27001, CCPA), named third-party integrations, the "400M+ Outlook users" statistic, and all performance guarantees have been **removed or replaced with factual, verifiable descriptions**. Unsupported compliance language was replaced with the data-handling facts stated in the site's own privacy policy, which explicitly says it "does not claim end-to-end encryption, independent audits, or specific security certifications unless those controls have been implemented and verified." Verified by sweep: **zero occurrences of any removed claim in the built HTML**. See [Section 15](#15-claims-remediation-pass-2--owner-confirmed-decisions) for the full record and [docs/Link-Audit-Report.md](Link-Audit-Report.md) for the separate link audit.

**Update 1 (same day).** Fabricated testimonials and unverified performance metrics on the 10 React landing pages were removed or rewritten. See [Section 14](#14-claims-remediation-pass).

Original finding, for the record: 10 of the 11 React landing pages carried fabricated testimonials and unverified performance metrics, contradicting the site's own policy statement on the homepage and the cleanup recorded in `MIGRATION_NOTES.md`. The live Chrome Web Store listing shows **12 users and a 5.0 rating from 2 ratings**, while pages claimed "2,000+ teams", "4.8/5 from 200+ reviews", "$380K new contracts won", "156x Average ROI", and named fake customers. That content is now removed from every page.

---

## Table of contents

1. [Project status & safety](#1-project-status--change-safety)
2. [Work completed (session log)](#2-work-completed-session-log)
3. [SEO audit findings](#3-seo-audit-findings)
4. [Issues not fixed and why](#4-issues-not-fixed-and-why)
5. [Fixes implemented — with evidence](#5-fixes-implemented--with-evidence)
6. [Blog search UI — before/after](#6-blog-search-ui--beforeafter)
7. [Tests & validation results](#7-tests--validation-results)
8. [Content & metadata changes](#8-content--metadata-changes)
9. [Off-page action plan](#9-off-page-action-plan)
10. [Missing access & data](#10-missing-access--data)
11. [Remaining risks](#11-remaining-risks)
12. [Prioritized 30-day SEO action plan](#12-prioritized-30-day-seo-action-plan)
13. [Git diff summary](#13-git-diff-summary)

---

## 1. Project status & change safety

**Stack:** Astro 7 + React 19 islands + Tailwind 4, static output (`output: 'static'`, `trailingSlash: 'never'`), served through Apache/LiteSpeed via `public/.htaccess` (live server responds `Server: hcdn`, a CDN fronting an Apache/LiteSpeed origin).

**Safety record for this session:**

- **No destructive Git commands were run** — no `reset`, no `clean`, no mass checkout/revert. All pre-existing changes are preserved and un-staged.
- Nothing was installed, upgraded, or restructured. No architecture, routing, or dependency changes without approval.
- No deployment, DNS, hosting, or external publishing actions were taken.
- No testimonials, metrics, or product claims were invented anywhere in content or this report.
- Temporary audit scripts (`.tmp-audit.py`, `.tmp-fixlinks.py`, `.tmp-fixmd.py`, `.tmp-fixslash.py`, `.tmp-verify-fixes.py`, `.tmp-inventory.json`, `.tmp-final.py`) were created for analysis and **all deleted afterwards**.
- A server was already running on port 4321 serving this site; it was left untouched.

**A second folder exists at `D:\Projects\RFQ-Website`** — verified to be an asset folder (contains `Landing Page DONE`, `Powershell command`), not a git repository, and contains no `RFQ-AutoPilot` subdirectory. This working copy at `D:\Projects\Personal\RFQ-Website` is authoritative. (It also confirms `Publish-Blog.ps1`'s hardcoded path `D:\Projects\RFQ-Website\RFQ-AutoPilot` is stale.)

**Baseline before any change:** `astro check` → 0 errors / 0 warnings / 51 hints; `astro build` → 73 pages in 6.94s. Both re-verified after all work (Section 7).

---

## 2. Work completed (session log)

### 2.1 Seven blog articles published

Each was written from the supplied SEO brief (title, H1, slug, keywords, intent, audience, length, meta description), following the existing article pattern with internal + external links:

| Article | Slug | Focus keyword |
|---|---|---|
| RFQ Automation: The Complete Guide | `/blog/rfq-automation-complete-guide` | rfq automation |
| How to Automate Your RFQ Workflow | `/blog/rfq-workflow-automation` | rfq workflow |
| Best RFQ Software: How to Choose the Right Tool | `/blog/best-rfq-software` | rfq software |
| Autonomous Procurement: How AI Is Transforming Supplier Sourcing | `/blog/autonomous-procurement` | autonomous procurement |
| How to Automate Supplier Quote Collection and Comparison | `/blog/supplier-quote-automation` | supplier quote automation |
| RFQ Automation for Manufacturing: A Complete Guide | `/blog/manufacturing-rfq-automation` | manufacturing rfq automation |
| RFQ Email Automation: How to Manage RFQs in Gmail & Outlook | `/blog/rfq-email-automation` | rfq email automation |

Each post carries `title`/`metaTitle`/`description`/`pubDate`/`author`/`category`/`readingTime`/`featured` frontmatter. All 7 URLs were added to `public/sitemap.xml` in alphabetical order. **Fix along the way:** all posts originally shared `pubDate: 2026-10-12`, which broke blog ordering (alphabetical tie-break put the newest post 5th). Ordered timestamps (`09:00`→`13:00`) restored correct display order; all still show "October 12, 2026".

**Schema enhancement:** `src/content.config.ts` gained optional `metaTitle` support so an SEO title can differ from the visible H1 — required by briefs where the two differ.

### 2.2 Blog live-search — redesign + click fix

Two problems were reported and both were fixed (full detail in Section 6):

1. **Broken visual design** — root cause was CSS specificity: a bare `.blog-search button` rule (specificity 0,1,1) silently overrode the suggestion rows (0,1,0), forcing them into a centred flex layout. Measured live before fixing (icon sat 272px from the row's left edge in a 977px row). Rescoped the rule and rebuilt the panel with a proper 3-column grid, accent variables, dark-mode overrides, chevron affordance, empty state, and keyboard-hint footer.
2. **Clicking a suggestion didn't navigate** — the handler only re-populated the search box and re-ran the search. Suggestions are now real `<a href>` links (so middle-click, ctrl/cmd-click, and the right-click menu also work), with a modified-click guard that leaves the panel alone.

---

## 3. SEO audit findings

### 3.1 Metadata hygiene — strong baseline

| Check | Result |
|---|---|
| Pages with exactly one `<h1>` | 72 / 72 ✅ |
| Missing `<title>` / meta description / canonical | 0 ✅ |
| Duplicate titles | 0 ✅ |
| Duplicate canonicals | 0 ✅ |
| Images missing `alt` | 0 ✅ |
| Invalid JSON-LD | 0 ✅ |
| Missing `og:image` / `twitter:card` | 0 ✅ |

**Content inventory:** 72 indexable URLs = homepage + 11 React landing pages + 6 Astro SEO pages + 49 blog URLs (45 posts + index + 3 pagination pages) + 4 legal/author pages. Coverage was complete across all four page families in source, build output, and live HTTP behaviour.

**Structured data emitted:** `BreadcrumbList` (62 pages), `Article`/`BlogPosting` (45), `SoftwareApplication` (18), `FAQPage` (18), `WebPage` (17), `Blog` (4), `Organization` (1), `Person` (1).

**Rendering is crawl-safe:** every page family's `<h1>` and body copy is present in static HTML via `<astro-island ssr await-children>`. No content requires JavaScript to be indexed.

### 3.2 Defects found

| # | Finding | Severity | Status |
|---|---|---|---|
| 1 | `/ai-rfq-generator` links to a **404** — 13 links across 12 money pages | High | ✅ Fixed |
| 2 | `/rfq-software-small-business` links to a **404** — 14 links across 11 pages | High | ✅ Fixed |
| 3 | Malformed nested-markdown link rendering as literal `/%5BGmail%5D(...)-rfq-extension` (6 occurrences) | Medium | ✅ Fixed |
| 4 | 18 `SoftwareApplication` nodes shared `@id` `…/#software` while asserting 18 different `url` values — a conflicting machine-readable claim | Medium | ✅ Fixed |
| 5 | Custom 404 never served — no `ErrorDocument` directive existed; production showed the host's generic page | Medium | ✅ Fixed |
| 6 | `Disallow: /success` in robots.txt conflicted with the page's own `noindex` — a blocked page can never be read, so its directive is never honoured | Low-Med | ✅ Fixed |
| 7 | All 45 blog posts emitted `og:type=website`, never `article`, with no `article:*` properties | Medium | ✅ Fixed |
| 8 | 150 internal links used `/slug/` against slashless canonicals, forcing a 301 hop on every crawl | Low-Med | ✅ Fixed |
| 9 | **Fabricated testimonials & metrics on 10 landing pages** | 🔴 **Critical** | ⛔ Needs approval |
| 10 | Duplicate intent pairs (`/rfq-data-extraction-from-pdf` vs `/rfq-pdf-data-extraction`; two `rfi-vs-rfp-vs-rfq` posts) | Medium | ⛔ Needs approval |
| 11 | 39 titles > 60 chars (worst: 107), 30 descriptions > 160 chars (worst: 295) | Medium | ⛔ Needs approval |
| 12 | Keyword cannibalization (Gmail/Outlook/RFQ-email page families) | Medium | ⛔ Needs approval |
| 13 | Performance architecture: Tailwind compiled 13×, 100% `client:load`, 184 KB React runtime on every page | Medium | ⛔ Needs approval |
| 14 | Two conflicting metadata sources (`site.ts` vs `landingSeo.ts`) render contradictory titles on "related" cards | Low | ⛔ Needs approval |
| 15 | `Publish-Blog.ps1` regenerates trailing-slash links (the root cause of #8) + stale hardcoded path | Low | ⛔ Needs approval |
| 16 | 4 legal pages lack JSON-LD | Low | Pre-existing, not addressed |
| 17 | 38 of 45 posts have exactly 1 inbound link; zero landing pages link to any blog post | Medium | In 30-day plan |

---

## 4. Issues not fixed and why

### 🔴 Critical — fabricated testimonials and metrics (issue 9)

**Verified contradiction:** the live Chrome Web Store listing (checked directly) shows **12 users, 5.0 from 2 ratings**. The pages claim:

| Page | Claim on the page | Conflict |
|---|---|---|
| `/rfq-automation-software` | "**2,000+ teams · 45 countries · 4.9/5 rating**" + 4 named testimonials ("Rajesh M., Export Manager", etc.) | Store shows 12 users / 2 ratings; named people are unverifiable |
| `/rfq-email-management-tool` | "**2,000+ teams trust RFQ AutoPilot**", "82% Win Rate", "98% accuracy" | Unsubstantiated |
| `/quotation-email-automation` | "**500+ Sales teams trust us**", "4.8/5 Average Rating", "11x Faster" | Contradicted by store rating count |
| `/procurement-chrome-extension` | "**Trusted by 500+ teams**" | Contradicted |
| `/ai-rfq-processing-tool` | "**4.8/5 from 200+ reviews**" | 2 ratings exist |
| `/rfq-software-for-manufacturers` | "**real results from real manufacturing teams**", "$380K new contracts won", "156x Average ROI" | Unsubstantiated; implied customer results |
| `/gmail-chrome-extension-for-sales` | "**The #1** Gmail Chrome Extension for Sales Teams" | Unsupported ranking claim |
| `/outlook-add-in-for-rfq` | "**100% Feature Parity**", "4.8/5 average rating" | Unsupported |
| `/rfq-data-extraction-from-pdf` | "4.8/5 average rating", "97% Extraction Accuracy" | Unsupported |
| `/rfq-software-for-distributors`, `/rfq-management-for-export-companies` | "4.8/5 average rating", "99.2% Extraction Accuracy", "27% more orders" | Unsupported |

**Why blocked:** this is a large content rewrite across 10 pages, and some figures may be substantiable — only you can say. The safe mechanical fix is to remove unverifiable numbers and reframe claims as illustrative workflow examples, matching the homepage's existing disclaimer. **The site's own files already state this policy** (`src/react/components/SocialProof.tsx` and `MIGRATION_NOTES.md`), so the pages are currently in conflict with your own standard. Say the word and it's a single-pass fix.

### Other blocked items (need your decision)

| Issue | Why not fixed |
|---|---|
| **Duplicate intent pairs** (issue 10) — `/rfq-data-extraction-from-pdf` vs `/rfq-pdf-data-extraction` are word-order twins competing for one query (neither wins); the two `rfi-vs-rfp-vs-rfq` posts overlap heavily | Consolidation means a 301 redirect + content deletion → routing change |
| **Title/description length** (issue 11) — systematically caused by the `\| RFQ AutoPilot` suffix appended to already-long titles | Requires authoring 39 titles / 30 descriptions — editorial work |
| **Cannibalization** (issue 12) — `/rfq-email-automation` landing page (7 inbound links) loses to its own blog post (45 inbound links); `/outlook-add-in-for-rfq` claims "add-in" while `/outlook-rfq-workflow` states the product is *not* a native add-in | Strategic positioning + link-equity decisions |
| **Performance** (issue 13) — Tailwind compiled 13 separate times (each landing page ships ~240 KB CSS with ~96% duplicate selectors; 3.29 MB CSS + 1.2 MB JS total in `dist/_astro`); every island is `client:load` with a 184 KB React runtime per page; no preload hints | Architecture change — deserves its own scoped effort |
| **Duplicate metadata sources** (issue 14) — `site.ts` and `landingSeo.ts` both define `rfq-software-for-distributors`/`-manufacturers` with different titles/descriptions; `site.ts` copy renders on sibling "related" cards so a card's anchor text contradicts its destination | Requires choosing a single source of truth |
| **`Publish-Blog.ps1`** (issue 15) — writes trailing-slash URLs (5 URL definitions) and has a broken hardcoded path | Your tooling; needs your call on the fix |
| **`public/sitemap.xml` is hand-maintained** with no regeneration path, and robots.txt advertises both the static and generated sitemaps | Deleting your file needs approval |

---

## 5. Fixes implemented — with evidence

All 8 fixes below are **implemented, built, and validated** (Section 7). Baseline was preserved first; nothing was overwritten or reformatted.

| # | Fix | Files touched | Verification |
|---|---|---|---|
| 1 | `/ai-rfq-generator` → `/ai-rfq-processing-tool` (16 occurrences) | 27 `src/react/landing-pages/**/*.tsx` | 0 occurrences remain in `dist/`; target resolves live |
| 2 | `/rfq-software-small-business` → `/rfq-automation-software` (16 occurrences) | (same files) | 0 occurrences remain in `dist/` |
| 3 | Reconstructed 6 malformed nested-markdown links → `/gmail-rfq-extension` | `managing-rfqs-gmail-outlook.md`, `A-Smarter-Way-to-Manage-Vendor-Quotes.md` | Site-wide broken-link scan: 0 broken |
| 4 | Page-scoped `SoftwareApplication` `@id` (`{page-url}#software`) | `src/data/landingSeo.ts`, `src/pages/[slug].astro` | 18 distinct ids in built HTML, 0 conflicts |
| 5 | `ErrorDocument 404 /404.html` | `public/.htaccess` | Directive present in built output ⚠️ production verification pending deploy |
| 6 | Removed `Disallow: /success` (kept explanatory comment) | `public/robots.txt` | `/success` still excluded from both sitemaps; its `noindex` meta present |
| 7 | `og:type=article` + `article:published_time` on blog posts | `src/layouts/OriginalLayout.astro`, `src/pages/blog/[...slug].astro` | 45/45 posts emit both |
| 8 | Stripped trailing slash from 150 internal links (link text preserved) | 39 `src/content/blog/*.md` | 0 internal hrefs with trailing `/` |

### Before / after evidence

**Broken link** (`dist/blog/managing-rfqs-gmail-outlook/index.html`):
```
before: <a href="/%5BGmail%5D(https://workspace.google.com/gmail/)-rfq-extension">Chrome extension</a>
after:  <a href="/gmail-rfq-extension">Chrome extension</a>
```

**Schema entity conflict:**
```
before: 18 SoftwareApplication nodes, all @id = https://rfqautopilot.com/#software
        (each asserting a different url — a machine-readable contradiction)
after:  18 distinct ids, e.g. https://rfqautopilot.com/rfq-automation-software#software
```

**Blog social metadata:**
```
before: <meta property="og:type" content="website">   (no article:* tags on any post)
after:  <meta property="og:type" content="article">
        <meta property="article:published_time" content="…">
```

**404 handling:**
```
before: unknown URLs → host default error page (custom /404.html unreachable)
after:  ErrorDocument 404 /404.html  (branded 404 served by the origin)
```

---

## 6. Blog search UI — before/after

### Problem 1 — broken visual design

**Root cause (measured live, not guessed):** a bare `.blog-search button` rule with specificity (0,1,1) silently overrode `.blog-search-suggestion` (0,1,0), forcing suggestion rows into `display:flex; justify-content:center` with a stray right border and margin. Measured: the row icon sat **272px from the row's left edge in a 977px-wide row** instead of at the grid's start.

**Fix:** rescoped the generic rule to `.blog-search-input-wrap button` (clear control only), then rebuilt the panel in `src/styles/global.css`:

- Opaque panel with `--suggestion-accent` / `--suggestion-tint` / `--suggestion-line` CSS variables, dark-mode overrides
- 3-column grid rows: `grid-template-columns: 34px minmax(0,1fr) 16px` (icon · text · chevron)
- Chevron via `::after` mask; gradient icon fill on hover/focus
- New empty state (`blog-suggestions-empty`) and keyboard-hint footer (`blog-suggestions-foot`)
- **Robustness fix:** entry animations use `animation: … backwards` so the resting state stays visible — a blocked/cancelled animation can never hide results (this surfaced because CSS animations don't advance in backgrounded automation tabs)

### Problem 2 — clicking a suggestion didn't navigate

**Root cause:** the click handler set `input.value = post.title` and re-ran the search — the suggestion was never a link.

**Fix** (`src/components/BlogListingPage.astro`): suggestions are now real anchors:
```js
const option = document.createElement('a');
option.href = post.href;
option.className = 'blog-search-suggestion';
option.setAttribute('role', 'option');
// Modified clicks (ctrl/cmd/shift/middle) open a new tab — leave the panel alone.
option.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  setSuggestionsOpen(false);
});
```
Plus `aria-activedescendant` wiring for keyboard navigation (arrow keys + Enter verified by synthetic `KeyboardEvent` dispatch — no keystrokes reach pages in this automation environment, which is a tooling limit, not a site bug).

**One self-inflicted bug caught and fixed during verification:** after renaming `button`→`option`, one append line was missed → `ReferenceError`, zero suggestions rendered. Verification returned `options: []`, which exposed it; fixed immediately.

---

## 7. Tests & validation results

| Check | Baseline | After all work | Status |
|---|---|---|---|
| `astro check` | 0 errors / 0 warnings | **0 errors / 0 warnings** (51 hints, all pre-existing) | ✅ no regression |
| `astro build` | 73 pages, 6.94s | **73 pages, 7.2s** | ✅ |
| Broken internal links (site-wide) | 3 dead targets | **0** | ✅ fixed |
| `SoftwareApplication` `@id` conflicts | 18 pages | **0** | ✅ fixed |
| Posts with `og:type=article` | 0 / 45 | **45 / 45** | ✅ fixed |
| Posts with `article:published_time` | 0 / 45 | **45 / 45** | ✅ fixed |
| Internal hrefs with trailing `/` | 150 | **0** | ✅ fixed |
| `ErrorDocument` in built `.htaccess` | absent | **present** | ✅ fixed (prod check pending) |
| `/success` excluded from both sitemaps | yes | **yes** | ✅ preserved |
| `/success` robots directive | `noindex, nofollow` | **`noindex, nofollow`** | ✅ preserved |
| Built pages / indexable pages | 73 / 72 | **73 / 72** | ✅ unchanged |
| 404 page present in build | yes | **yes** | ✅ |
| Legal pages without JSON-LD | 4 | 4 | ⚠️ pre-existing, untouched |

**Sitemap consistency:** the hand-maintained `public/sitemap.xml` and the generated `sitemap-index.xml` contain **identical URL sets (71 URLs)**; `/success` and `/404` are correctly absent from both.

**Correction to an intermediate finding:** an early regex check appeared to show `/success` inside a sitemap. That was a false positive matching the blog slug `…small-business-success`. The precise check confirms **0 exact `/success` entries** in either sitemap — nothing regressed.

---

## 8. Content & metadata changes

No pages were created in the audit phase and no body copy was rewritten. Audit-phase content changes were **link-only and metadata-only**: 8 broken link targets repointed, 6 malformed links repaired, 150 link URLs canonicalized, 45 blog posts given `article` social metadata, 18 schema entity ids scoped, 2 server/robots directives corrected.

Earlier in the session (Section 2): 7 new blog articles published with complete SEO metadata, and `metaTitle` frontmatter support added to the content schema.

---

## 9. Off-page action plan

Only items **actually verified** are listed here. No keyword-volume, difficulty, or backlink metrics were available, so **no such figures appear in this report** — nothing was estimated or fabricated.

### Highest leverage — Chrome Web Store listing

This is not a classic directory but the strongest available surface: CWS listing pages occupy **3 of the top 20 results for `rfq chrome extension` and 5 of the top 20 for `gmail rfq extension`** (observed via Brave Search; directional, not Google-equivalent). Google's own documentation states CWS ranking uses *"ratings from users as well as usage statistics, such as the number of downloads vs. uninstalls over time."*

The listing currently shows **12 users and 2 ratings** — several landing pages advertise a "4.8/5 average" that the store itself contradicts. Actions (only you can execute — Developer Dashboard access required):

1. Fill all five screenshot slots; add a marquee promotional image; confirm the 128×128 icon
2. Rewrite the listing description around the "RFQ automation inside your inbox" positioning
3. Solicit honest in-product reviews (never fabricate)

### Verified software directories

| Directory | Status | Note |
|---|---|---|
| SourceForge `sourceforge.net/software/rfq/` | ✅ Live, with "Add Your Software" vendor path | Ranks for `rfq software` and `best rfq software` |
| Slashdot software category | ✅ Live | — |
| Crozdesk / AlternativeTo / Product Hunt / SaaSHub / chrome-stats | ✅ Live | Free-listing terms **unverified** — check before investing time |
| G2 / Capterra | ❓ **Unverified** | May not accept a 12-user tool on a free tier — check manually first |

### Verified trade publications (editorial outreach — no paid links)

- `mdm.com` (Modern Distribution Management) — natural fit for the distributors page
- `industrialdistribution.com` — same

### Verified industry associations (membership-gated; cost unverified)

- Industrial Supply Association (`isapartners.org`), NTMA (`ntma.org`), NAW (`naw.org`)

### Verified dead or redirected — do not pursue

`metalformingmagazine.com` (404), `cpsm.com` (parked domain), `spendmatters.com` (redirects into The Hackett Group).

### Verified communities

r/procurement, r/supplychain, r/manufacturing, r/sales, r/Outlook all exist. Reddit blocks automated fetching, so **self-promotion rules are unverified** — read each subreddit's rules before posting. Note: r/manufacturing has a live thread *"Best quoting software for small shops?"* — a genuine answer there (no spam) is legitimate participation.

**Compliance note:** no links were purchased, no directory was auto-submitted, no comments were posted, no outreach was sent, and nothing was published externally. All external actions above require your explicit approval.

---

## 10. Missing access & data

Nothing below was reviewed; no metrics were invented to fill the gaps:

- **Google Search Console** — no access (would give real query/click/impression data)
- **GA4 / Bing Webmaster** — no access
- **Keyword research tools** (Ahrefs, Semrush, etc.) — unavailable; therefore no volume/difficulty figures anywhere in this report
- **Backlink indexes** (Ahrefs, Majestic, GSC Links) — unavailable; **no backlink profile was checked and none is claimed**
- **PageSpeed Insights / field Core Web Vitals** — unavailable; performance findings are architecture-level (bundle sizes measured locally), not field data
- **Host control panel** — needed to confirm the `ErrorDocument` directive is honoured in production
- **Chrome Web Store Developer Dashboard** — needed to verify screenshot/icon slots and listing text

Google search was unreachable from the audit environment; SERP observations came from Brave and are labelled as directional.

---

## 11. Remaining risks

1. **Fix #5 (ErrorDocument) is unverified in production.** The `.htaccess` rule is correct and ships, but I cannot deploy. **After your next deploy, confirm** that an unknown URL renders the branded 404 (not the host default).
2. **Fix #8 will regress** if `Publish-Blog.ps1` regenerates its `AUTO BLOG LINKS` block — its URL table still contains trailing slashes (issue 15).
3. **The schema `@id` fix used page-scoped ids.** The alternative model (one canonical product entity on the homepage, other pages referencing it via `@id`) is also valid. Mine removes the contradiction with the smallest blast radius. Happy to switch if you prefer the single-entity model.
4. **Multi-hop redirects** (`http` + `www` + trailing-slash combinations take 2–3 hops because the CDN upgrades to HTTPS first). Affects only external inbound links, not internal ones.
5. **The fabricated claims in Section 4 are a live risk right now** — not a future one.

---

## 12. Prioritized 30-day SEO action plan

### Week 1 — resolve the blocker, deploy
1. **Decide on the fabricated claims (Section 4)** and strip/replace them — highest priority, legal exposure
2. Deploy the current branch; verify the custom 404 renders on an unknown URL
3. Verify both sitemaps in Search Console (once access exists)

### Week 2 — Chrome Web Store
1. Screenshot slots + marquee image + icon check (highest-leverage zero-cost action)
2. Listing description rewrite around the inbox-extension positioning
3. Honest review requests to existing users

### Week 3 — consolidation (with approval)
1. 301 `/rfq-pdf-data-extraction` → `/rfq-data-extraction-from-pdf`
2. Merge the two `rfi-vs-rfp-vs-rfq` posts; 301 the weaker one
3. Resolve the `site.ts` / `landingSeo.ts` conflict — pick one source of truth
4. Fix `Publish-Blog.ps1` (trailing slashes + stale path) so fixes don't regress

### Week 4 — internal linking + metadata
1. Add landing→blog links (**currently zero of 16 landing pages link to any post**)
2. Link the 41 isolated posts into the `rfq-automation-complete-guide` pillar
3. Fix the worst titles/descriptions first (the 107-char title; the 295-char description)

### Deferred (its own scoped effort)
- Performance: consolidate the 13 Tailwind builds, audit `client:load` vs `client:visible`, add preload hints

### Where the real wins are
The site already ranks for **`rfq chrome extension`, `gmail rfq extension`, and `rfq email automation`** — all three are the "extension inside your inbox" idea, where enterprise suites are structurally weaker. **Deepen those three lanes.** Do not fight for `rfq software` (held by vendors with far stronger link profiles) or `<vendor> alternatives` (held by directory sites).

---

## 13. Git diff summary

**Branch state:** 72 modified files + 7 untracked (new) files. **Nothing staged. No stashes. No destructive commands.**

### Files added (7 — blog articles from Section 2.1)

| File |
|---|
| `src/content/blog/autonomous-procurement.md` |
| `src/content/blog/best-rfq-software.md` |
| `src/content/blog/manufacturing-rfq-automation.md` |
| `src/content/blog/rfq-automation-complete-guide.md` |
| `src/content/blog/rfq-email-automation.md` |
| `src/content/blog/rfq-workflow-automation.md` |
| `src/content/blog/supplier-quote-automation.md` |

### Files modified (72)

**Blog content (34 files)** — link canonicalization + malformed-link repair:
34 posts under `src/content/blog/` (all except the 7 new ones and a handful with no qualifying links).

**React landing pages (27 files)** — broken link target repairs (fixes #1–#2):
27 `.tsx` components across `src/react/landing-pages/` covering `ai-rfq-processing-tool`, `gmail-chrome-extension-for-sales`, `outlook-add-in-for-rfq`, `procurement-chrome-extension`, `quotation-email-automation`, `rfq-automation-software`, `rfq-data-extraction-from-pdf`, `rfq-email-management-tool`, `rfq-management-for-export-companies`, `rfq-software-for-distributors`, `rfq-software-for-manufacturers`.

**Source & config (11 files):**

| File | Change |
|---|---|
| `public/.htaccess` | `ErrorDocument 404 /404.html` (fix #5) |
| `public/robots.txt` | Removed conflicting `Disallow: /success` (fix #6) |
| `public/sitemap.xml` | 7 new blog URLs added (Section 2.1) |
| `src/content.config.ts` | Optional `metaTitle` frontmatter field (Section 2.1) |
| `src/data/landingSeo.ts` | Page-scoped `SoftwareApplication` `@id` (fix #4) |
| `src/pages/[slug].astro` | Same `@id` fix (fix #4) |
| `src/layouts/OriginalLayout.astro` | `type` / `publishedTime` props → `og:type`, `article:published_time` (fix #7) |
| `src/pages/blog/[...slug].astro` | `metaTitle` SEO title + `type="article"` wiring (fix #7) |
| `src/components/BlogListingPage.astro` | Search suggestions as real links + a11y + empty/footer states (Section 6) |
| `src/styles/global.css` | Specificity fix + full suggestions redesign (Section 6) |
| `package-lock.json` | ⚠️ **Pre-existing modification present at session start — not touched by this work** |

### Files deliberately untouched

`package.json`, `astro.config.mjs`, `tsconfig.json`, all other layouts and components, `src/data/site.ts`, `src/data/landingSeo.ts` content records, `public/llms.txt`, `public/sitemap-index.xml` (generated), all images and static assets, `MIGRATION_NOTES.md`, `Publish-Blog.ps1`, and all React landing-page body copy (except link targets).

---

## 14. Claims remediation pass

A second pass removed or rewrote every fabricated testimonial and unsubstantiated metric on the 10 landing pages. **Rule applied:** anything asserting a fact about customers, ratings, rankings, or achieved results was removed; where a section existed only to carry numbers, it was replaced with an accurate product-capability or workflow description drawn from the site's own copy. Nothing was invented to fill the gap.

### 14.1 Page-by-page record

| Page | Removed | Replaced with |
|---|---|---|
| `/rfq-automation-software` | 4 named testimonials + fabricated case study ("+300%", "8 hours → 90 minutes"); "2,000+ teams · 45 countries · 4.9/5"; "8x Faster"; "2,000+ Teams" badges/CTAs/footer | Workflow-example cards (detection, extraction, drafting, review) with the homepage disclaimer; capability badges; "Install Free — Start Automating RFQs" |
| `/rfq-software-for-manufacturers` | 4 named customer stories with metrics ("$380K", "62%→97%", "+$1.2M/yr"); "10x Faster Quoting", "97% Accuracy", "156x Average ROI", "Payback in 1–3 Business Days"; "$118K+/$100K+/mo/$500K/yr" figures; ROI currency table columns | Segment workflow examples with process comparisons (no names/metrics); capability tiles; time-only illustrative table labelled as such; free-plan banner |
| `/rfq-software-for-distributors` | Ticker metrics ("11x", "31% Higher Win Rate", "99.2%", "50,000+ SKU"); StatsBar (11x/5x/98.9%/31%/264 hrs/2,000x); ROI stats + "$65,000+/mo" + "2,000x+ ROI" + VP-of-Sales testimonial; hero "11x/5x" + "42 min saved"; per-format accuracy column; "4.8/5 average rating" | Capability ticker/tiles; step-by-step workflow panel; workflow-example quote with disclaimer; qualitative handling column; free-plan trust chips |
| `/quotation-email-automation` | "11x faster / 34% more deals"; stats row + ticker (11x, 34%, 4 min, 500+, 4.8/5, 92%, 4.5h, 100%); pricing stats + trust chips; 47-min vs 4-min timelines; 8-row numeric Before/After table | Capability stats/ticker; process-ordered timelines (Step 1–N); process comparison table; "reviewed quotation drafts inside your inbox" hero copy |
| `/rfq-email-management-tool` | "2,000+ teams trust RFQ AutoPilot"; mock deltas (-82%, +19%); "94–98% / 97% accuracy" (4 sites); time-savings tiles (40 min→30 sec, 87%, 40–65%); "catches 40–65% more RFQs"; financial ROI box (33 hrs, $40,000, +15–20%, "ROI within first week"); comparison time rows (4–8 hrs → under 1 hour; 5–12% error → under 2%); false-positive/negative rates | Factual trust chip; status labels in the mock; structured-extraction messaging with review flags; capability tiles; workflow summary tiles; process-based comparison rows; learning-loop description |
| `/gmail-chrome-extension-for-sales` | H1 "The #1 Gmail Chrome Extension"; "4.8/5 on Chrome Web Store"; "2,000+ sales professionals"; Gartner-attributed quote; adoption rates (40–60% vs 90%+); competitor price "$200–$500+/user/month"; "4x faster", "28% follow-up", "25 min → zero", "45 min → 3 min"; day-timeline saved figures ("38 minutes", "3x"); "Most users describe it as 'magic'"; fake live-install toast widget (removed from the page mount) | Keyword-clean H1; free-plan + review trust chips; own-philosophy statement (no third-party attribution); qualitative adoption row; "varies by vendor"; capability-based feature impacts; outcome-free timeline; neutral note |
| `/outlook-add-in-for-rfq` | "4.8/5 rating" (2 sites); StatsBar metrics (50% faster, 40+ languages, 5 min) and "100% Feature Parity" (badge, intro, table note); "tested 50 most popular add-ins, zero conflicts"; fake "Enterprise team of N users just deployed" toast (unmounted component) | Capability stats tiles; workflow-mapping framing without parity absolutism; setup-times retained as process facts |
| `/procurement-chrome-extension` | "Trusted by 500+ teams" + 5-star rows; "5-star rated"; "500+ procurement teams"; "5+ hours saved per week"; "2–3x volume/throughput"; "35–50% of deals to first responder"; "100%" stat; "$100K+ enterprise cost/yr"; competitor "30–60% adoption" | Free-plan and review trust chips; qualitative volume claims; "the fastest accurate response has the advantage"; qualitative problem stats |
| `/rfq-data-extraction-from-pdf` | "98.7% extraction accuracy" (3 sites); 8-row accuracy table with per-format percentages and bars; "34 min → under 45 seconds"; "40+ languages"; "approaches 99%+" FAQ; vendor-comparison claims (ABBYY/Azure/IBM); "4.8/5 average rating"; timeline second-claims (45 sec, 60 sec, 10 sec); "95% time reduction", "cut by 75%" | Qualitative per-format handling table ("How It's Read" / "What to Review"); capability badges; multi-language wording without count; structured-extraction-with-review-flags messaging |
| `/ai-rfq-processing-tool` | "4.8/5 from 200+ reviews"; "Processes 1000+ RFQs daily"; "98.7% extraction accuracy" (3 sites incl. float badge and FAQ percentages 96.2/99.1); "12x/98.7%/5.5x/34%" stats; metrics comparison table with times/error rates; "Real Customer Results" quote (87%/340%); use-case result bullets (67%, 89%, 4x, 5.2x, 41%, 78%, 83%) and ROI tiles (87%/340%/34%/1 week); mock deltas (+34%, -91%, +340%) | Capability trust chips; mock status labels; qualitative comparison table; workflow summary panel; capability bullets; "See How It Works" CTA |

### 14.2 Deliberately kept (and why)

- **Install/setup times** ("30-second install", "<60s setup"): process facts about onboarding, consistently stated across the site.
- **Own pricing and discounts** ("Save 17%", "$14.99–$29.99", "Free plan", "14-day trial"): verifiable against the site's own price tables.
- **Illustrative manual-vs-automated time tables** on the two ROI sections: retained but explicitly relabelled "illustrative estimates — not measured results", with all currency outcomes and ROI multipliers removed.
- **Mock UI sample data** inside product screenshots (e.g. "87 line items extracted", sample part numbers, "Acme Manufacturing" filenames, team-assignment sample names): clearly interface previews, not claims about customers. All *outcome deltas* inside mocks (e.g. "+340%", "-82%") were removed.
- **Dashboard feature descriptions** mentioning "win rate" / "response time" tracking: these describe what the analytics view displays for the user's own data.
- **Guarantees / certifications / named integrations**: left in place pending your answer (14.4) — they are commitments rather than fabricated data, and only you can confirm them.

### 14.3 Not user-visible, recommend deletion

Four fabricated "live activity" toast components are **not mounted anywhere** and therefore ship nothing, but they remain in the repo with invented data (fake companies, cities, install counts, "just deployed/quoted" text). Recommend deleting: `gmail-chrome-extension-for-sales/components/SocialProof.tsx` (now unmounted), `outlook-add-in-for-rfq/components/SocialProof.tsx`, `quotation-email-automation/components/SocialProof.tsx`, `rfq-management-for-export-companies/components/SocialProof.tsx`, `rfq-data-extraction-from-pdf/components/SocialProof.tsx`.

### 14.4 Approval needed — accuracy uncertain, nothing changed

1. **SOC 2 Type II certification** — claimed on 8 pages (`/ai-rfq-processing-tool`, `/outlook-add-in-for-rfq`, `/procurement-chrome-extension`, `/rfq-automation-software`, `/rfq-email-management-tool`, `/rfq-software-for-manufacturers`). Do you hold a current SOC 2 Type II report? If not, these must be removed — it is an audited attestation.
2. **Microsoft AppSource certified / "Reviewed by Microsoft"** — claimed on `/outlook-add-in-for-rfq` (3 sites). Related: the page markets an "Outlook add-in", while `/outlook-rfq-workflow` states the product is *not* a native Outlook add-in. Which is correct?
3. **GDPR / ISO 27001 "aligned" / CCPA** — on most pages above.
4. **Performance guarantees** — five pages promise a measurable result or free remediation: "≥50% faster in 60 days or refund" (`ai-rfq` Pricing), "≥50% within 30 days" (`outlook` CTA), "≥60% within 30 days or free trial extension" (`quotation` Pricing), "accuracy below 95% → free optimization" (`data-extraction`, 2 sites), "≥60% within 30 days → free setup" (`export` Pricing), "≥50% within 30 days → free optimization" (`distributors` InstallCTA). Are these commitments you will honour? They contain the same kind of unverifiable percentage as the claims that were removed.
5. **Named integrations** — Salesforce, HubSpot, Zoho, Pipedrive, Microsoft Teams, OneDrive/SharePoint, Dynamics 365, Slack, SAP, Oracle, NetSuite, and "50 most popular add-ins tested". Do these integrations exist? CRM/ERP export via CSV and API is stated consistently elsewhere; the per-vendor "syncs to" claims are stronger.
6. **"400M+ Outlook users worldwide"** (`outlook`) — third-party market figure, currently uncited; recommend adding a source or removing.

### 14.5 Validation of this pass

`astro check` 0 errors / 0 warnings / 51 hints (baseline unchanged) · build 73 pages · sweep of built HTML for all removed claim strings: **0 matches** across the 11 landing pages · prior audit fixes re-verified intact (page-scoped schema ids, 45/45 posts with `og:type=article` and `article:published_time`, 0 trailing-slash internal links, `ErrorDocument` present, robots comment present, search-suggestion links intact).

---

## 15. Claims remediation pass 2 — owner-confirmed decisions

The owner confirmed: SOC 2 Type II status unknown (must verify), Microsoft AppSource **not approved**, integrations only partially working, and performance guarantees should be removed. This pass implemented those decisions.

### 15.1 Decisive evidence found

`src/pages/privacy.astro` (Section 9, Security) states on the live site: *"This policy does not claim end-to-end encryption, independent audits, or specific security certifications unless those controls have been implemented and verified."* The landing pages were contradicting the site's own privacy policy. That is why the certification claims had to go.

### 15.2 What was removed, by category

| Category | Removed | Replaced with |
|---|---|---|
| **SOC 2 Type II / independent audit** | 12 occurrences across 9 files (`ai-rfq` ×3, `outlook` ×3, `procurement` ×4, `rfq-automation-software` ×2, `rfq-email-management-tool`, `rfq-software-for-manufacturers`) incl. "independently audited security", "audited annually by independent auditors per AICPA standards", "Annually Audited" badge | Encryption facts (TLS 1.3 / AES-256), human-review statements, data-handling descriptions |
| **Microsoft AppSource / "Reviewed by Microsoft"** | Outlook page: trust badge, Compatibility badge, "Meets Microsoft's Own Security Standards" list item, install instructions ("Get Add-ins" → search AppSource), the AppSource FAQ, and the Enterprise deployment cards/tables built on AppSource-based deployment (Admin Center, Exchange Admin, Azure AD groups, M365 plan-deployment column) | Chrome Web Store installation path (the product actually exists there), verified internal + external links |
| **GDPR / ISO 27001 / CCPA** | Every "GDPR compliant/ready/compliance" claim, "ISO 27001 aligned", "CCPA ready", EU-data-residency and "no cross-border transfer" claims (which contradicted the privacy policy's international-processing section) | Data-handling facts from the privacy policy: processed only when you use a feature, not stored permanently, deletion on request, providers may operate in other countries with contractual safeguards |
| **Named integrations** | Salesforce, HubSpot, Zoho, Pipedrive, QuickBooks, SAP, Oracle, NetSuite, Epicor, JobBOSS, E2 Shop, ProShop, Fishbowl, DELMIAworks, Sage, Microsoft Dynamics, Microsoft Teams, OneDrive/SharePoint, Power Automate, Power BI, Coupa, Ariba, Jaggaer, Slack, Google Sheets, DocuSign — across grids, logo rows, FAQ answers, feature cards and plan lists | Format-level export statements ("CSV and Excel export for import into your ERP, CRM, or quoting system"), attachment/format capability lists, and a support contact for the current integration list |
| **API-as-integration** | "API access for ERP & CRM integration", "Direct API integrations with popular platforms", "Custom integration, API access", "API access + Dedicated onboarding", standalone "API access" plan features | Removed; export statements retained. **Flagged below for owner confirmation** |
| **Performance guarantees** | All 8 guarantee blocks/promises: 60-day money-back + "≥50% in 60 days or refund" (`ai-rfq`, 3 places), Adoption Guarantee (`gmail`), Enterprise Satisfaction "50% within 30 days" (`outlook`), Speed Guarantee "60% within 30 days + free trial extension" (`quotation`), Accuracy Guarantee "below 95% → free optimization" (`data-extraction`, 2 places), Global Response Guarantee (`export`), Distributor Performance Guarantee (`distributors`), "SLA guarantees" (`outlook` Pricing) | Consistent "Human Review Before Sending" statements in the same UI blocks |
| **400M+ Outlook users** | Hero paragraph + StatsBar counter tile | Capability copy; StatsBar tile became "Free / Plan to start" |
| **Other unverified claims** | "40+ languages" (outlook Features), "tested compatibility with the 50 most popular add-ins, zero conflicts", "custom integration, SSO, and SLA requirements" enterprise line, ITAR compliance documentation claims, Enterprise "SSO / on-premise data processing / custom ERP integrations", "Role-based access control / MFA / SSO / audit logs" security card | Multi-language support wording without a count; SSO/ITAR lines removed; the access-control card became account/processing facts |

Also fixed: the `rfq-automation-software` Pricing "Contact Sales" link pointed to a `#contact` anchor that does not exist on that page (dead link) — now a `mailto:` to support, matching the other pages.

### 15.3 Deliberately kept

- **TLS 1.3 / AES-256 encryption** statements: technical descriptions of the service, asserted consistently, and not certifications (but see 15.5 item 1 — the owner should confirm).
- **Pricing facts**: free plan, 14-day trial, plan limits, "Save 17%" (derived from the site's own price table), "cancel anytime".
- **Process/setup statements**: install times, catalog import steps.
- **Competitor-comparison question** in `rfq-automation-software` FAQ ("How is RFQ AutoPilot different from CRM tools like Salesforce or HubSpot?") — a comparison, not an integration claim.
- **"SSO" in the procurement comparison table** where the column describes *enterprise platforms the product is compared against*, not our product.

### 15.4 Files touched in this pass (43)

`ai-rfq-processing-tool`: SecuritySection, FinalCTA, FAQ, Pricing, HowItWorks · `outlook-add-in-for-rfq`: CTASection, ExitIntent, Features, StatsBar, Pricing, Compatibility, Enterprise, FAQ, HowItWorks, Hero · `procurement-chrome-extension`: Security, Features, FAQ, Integrations · `rfq-software-for-manufacturers`: Integration, FAQ, Features, Pricing · `gmail-chrome-extension-for-sales`: HowItWorks, Installation, Pricing · `rfq-automation-software`: Hero, Integrations, FAQ, Features, Pricing, Navbar · `rfq-email-management-tool`: Pricing, FAQ · `rfq-data-extraction-from-pdf`: Accuracy, CTA, Integration, FAQ · `rfq-management-for-export-companies`: Pricing, HowItWorks · `rfq-software-for-distributors`: InstallCTA, FAQ · `quotation-email-automation`: Pricing. Plus `gmail-chrome-extension-for-sales/App.tsx` (fake-activity widget unmounted earlier).

### 15.5 Validation

`astro check`: 0 errors / 0 warnings / 51 hints (unchanged from baseline). Build: 73 pages. Sweeps of all 73 built HTML files for every removed claim and variation: **0 matches**. Sweeps of the 11 landing pages for named vendors and API/SSO/SLA claims: only the two deliberate exceptions in 15.3 remain. No routing, dependency, architecture or workflow changes.

### 15.6 Remaining items and open questions

1. **Confirm the security facts that remain**: "TLS 1.3 in transit / AES-256 at rest", "no permanent email storage", "RFQ content not used to train AI models", "minimal permissions". These are now the only security statements on the landing pages; they were kept because the product's own copy asserts them consistently, but only the owner can confirm they are accurate. If any is not, it should be removed the same way the certifications were.
2. **API access removed pending confirmation.** The pricing pages previously listed API access as a paid feature. Since only the owner knows whether the API exists, all API mentions were removed rather than kept as an unverified capability. Tell me if it exists and I will restore it as an export capability (not an integration).
3. **Integration list.** FAQ answers now say "for the current list of supported integrations, contact support@rfqautopilot.com". If you can supply the list of what actually works, it can be stated precisely instead.
4. **Unmounted fake-activity components — not deleted, per instruction.** Paths:
   - `src/react/landing-pages/gmail-chrome-extension-for-sales/components/SocialProof.tsx` (unmounted in this session; imports `useState`, `useEffect`)
   - `src/react/landing-pages/outlook-add-in-for-rfq/components/SocialProof.tsx` (imports `useEffect`, `useState`, `X`, `Building2` from lucide-react)
   - `src/react/landing-pages/quotation-email-automation/components/SocialProof.tsx` (imports `useState`, `useEffect`, `Zap` from lucide-react)
   - `src/react/landing-pages/rfq-management-for-export-companies/components/SocialProof.tsx` (imports `React`, `useState`, `useEffect`)
   - `src/react/landing-pages/rfq-data-extraction-from-pdf/components/SocialProof.tsx` (imports `useState`, `useEffect`)
   All five are referenced by **no** `App.tsx` (verified); each contains fabricated company/city/count/city-mismatch notification data. The only mounted `SocialProof` is the distributors' capability ticker, which is a different, already-cleaned component.
5. **Outlook positioning question still open.** The page is built around an "Outlook add-in"; the product is distributed as a browser extension from the Chrome Web Store. The AppSource-dependent content has been removed, but if the product genuinely runs in Outlook you may want to restore accurate distribution language once you decide what is true.
6. **External broken links** (from the link audit, see the separate report): 5 confirmed 404 destinations on external sites should be updated or removed.

---

*Report generated 2026-10-12. All checks re-verified against the current working tree before writing. No metric in this report was estimated, inferred from unavailable tools, or fabricated.*
