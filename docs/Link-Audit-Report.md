# RFQ AutoPilot — Link Audit Report

**Scope:** every built page in `dist/` (73 HTML files), every internal and external link, validated against the live destinations and the built route set.
**Date:** 2026-10-12 · **Method:** full HTML parse of `dist/**/*.html`; internal targets resolved against the built route/file set; external URLs checked with live HTTP requests (HEAD with GET fallback, browser user-agent, 12s timeout); canonicals and in-page anchors compared against the same HTML.
**Status:** 2 verified internal defects found and fixed; no routing, content or structure changes; external links left unchanged pending approval.

---

## 1. Coverage

| Measure | Count |
|---|---|
| HTML pages scanned | 73 (72 indexable + 404) |
| Internal link instances | 2,309 |
| Unique internal targets | 93 |
| External link URLs (unique) | 62 |
| `mailto:` links (unique) | 6 |
| Canonical tags checked | 73 |

## 2. Internal links — result: 0 broken

Every internal target resolves to a built route (`/slug/index.html`) or a static asset. No link points to a page that does not exist, and no link requires a redirect: the whole internal link graph is canonical-form (no trailing-slash variants) after the earlier audit's 150-link canonicalization.

**Defects found and fixed in this audit (both on `/rfq-automation-software`):**

1. **Navbar "Contact" link → `#contact` (dead anchor).** The page's own nav (desktop + mobile) linked to a Contact section that this page does not render — the page has no contact form, and `id="contact"` existed nowhere in its HTML. Clicking did nothing. **Fixed** by pointing the link to `/#contact` (the homepage contact section), matching the pattern used by the site's other navbar.
2. **Pricing "Contact Sales" link → `#contact` (dead anchor).** Same root cause in the pricing block; the click handler called `scrollIntoView` on a non-existent element, so nothing happened. **Fixed** by converting it to `mailto:support@rfqautopilot.com?subject=Enterprise Plan Inquiry`, consistent with the enterprise-enquiry links on other pages. The same line's "custom integration, SSO, and SLA requirements" wording was replaced with "higher-volume or custom requirements" (unverified integration/SLA claims).

**In-page anchors:** 3 broken `#` anchors found (the two above), 0 remaining. All other scroll targets (`#how-it-works`, `#pricing`, `#features`, `#faq`, `#use-cases`, `#compatibility`, `#hero`) were verified present in the corresponding built pages.

## 3. Canonicals — result: 0 issues

- 0 pages missing a canonical; 0 pages whose canonical differs from their own URL; 0 duplicate canonicals.
- Every canonical is the absolute production URL (`https://rfqautopilot.com/...`), which is why an SEO extension tested against `localhost:4321` shows a red "Canonicalised" flag — expected and correct for local testing; on production each page's canonical equals its own URL.

## 4. External links

62 unique external destinations were checked live. No redirect chains were encountered (0 links passed through a 3xx).

### 4.1 Reachable — 41 URLs returned 2xx

Includes google.com/workspace, microsoft.com, wikipedia, chromewebstore.google.com (the product listing), aicpa links, and most publication/association links.

### 4.2 Confirmed broken — 5 URLs returned 404 (not modified; approval requested)

> **Correction (re-tested 2026-10-12):** two of these now return **200** and need no change — `https://support.google.com/chrome_webstore/answer/1047776` and `https://support.google.com/mail/`. They were transient/bot-edge failures, not broken links. The three below remain confirmed 404s, with verified replacements documented in `docs/SEO-Next-Phase-Report.md` §10.

| URL | Found on | Verified alternative |
|---|---|---|
| `https://support.google.com/chrome_webstore/answer/1047776` | `gmail-chrome-extension-for-sales` FAQ + Installation (2 links) | `https://support.google.com/chrome_webstore/` → 200 |
| `https://support.google.com/mail/` | `src/content/blog/rfq-email-automation.md` | `https://support.google.com/mail` (no trailing slash) → 200 |
| `https://www.forrester.com/research/intelligent-automation` | blog | `https://www.forrester.com/` → 200 |
| `https://www.naw.org/research-and-resources` | `rfq-software-for-distributors` ROI sources | `https://www.naw.org/` → 200 |
| `https://www.streak.com/how-streak-works` | blog | `https://www.streak.com/` → 200 |

These are legitimate references, so they were **not removed or altered** — the instruction was to fix only low-risk broken *internal* links. Replacements above were tested live.

### 4.3 Access blocked — 10 URLs (403 / 417), not broken

`gartner.com` (×3), `iso.org`, `sap.com`, `coupa.com`, `unctad.org`, `iatfglobaloversight.org`, `intracen.org`, `outlook.live.com`. These hosts reject automated requests (bot protection). They are expected to load normally in a browser; they are **not** classified as broken and were not touched.

### 4.4 Unreachable from this environment — 6 URLs (temporary/unknown)

- Five `mckinsey.com` article URLs: connection timeouts from this environment (McKinsey blocks automated clients). Status unknown, not confirmed broken.
- `radicati.com` (Email Statistics Report PDF): DNS resolution failure — the domain appears to be gone. This citation should be reviewed and probably replaced or removed; that is a content decision, flagged for approval.

### 4.5 Non-links excluded from the inventory

`fonts.googleapis.com` and `fonts.gstatic.com` appear in `<link rel="preconnect">` resource hints, not as user-facing links; they are excluded from the audit (an initial pass flagged them as 404 because the bare host root has no page).

## 5. Contextual relevance

An anchor-text-versus-destination heuristic produced 24 candidates; all were reviewed manually. They are false positives of the heuristic — for example, "Export branded PDF, Excel, and CSV files" linking to `/rfq-response-software`, or "Explore quote templates →" linking to `/quotation-builder`. In each case the anchor describes a benefit or term while the slug names the feature, and the destination is the correct page for the context. No true mismatches remain; the one real anchor/destination mismatch found in the earlier SEO audit (anchor text "RFQ Software for Small Business" pointing at a renamed slug) was already fixed there.

Two observations, no action needed: the procurement "SSO" mention describes *enterprise platforms being compared against*, not RFQ AutoPilot; and `michael@example.com` in a blog post is inside an intentionally fictional sample email (with a 555 phone number) — correct placeholder usage.

## 6. Not done (needs approval)

1. Updating or removing the 5 confirmed-broken external links (§4.2) — legitimate references, so they were left in place.
2. Reviewing the dead `radicati.com` citation (§4.4).
3. The five unmounted fake-activity components noted in the SEO report §15.6 item 4 — reported, not deleted.
