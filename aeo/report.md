# OpenAEO Baseline Audit Report — Cash 4 Shirts (`www.cash4shirts.com`)

**Audit Date:** December 2026  
**Target Brand:** Cash 4 Shirts (`https://www.cash4shirts.com`)  
**Scope:** 24 discovery prompts (`p01`–`p24`) + 5 branded accuracy prompts (`b01`–`b05`), plus 3-sample variance checks (`answers-s2`, `answers-s3`) across 6 high-intent commercial prompts.  
**Engine Label:** Web-Search Agent (1 sample per prompt; 3 samples on 6 commercial prompts) — see `aeo/paste-pack.md` for copy-paste verification across consumer ChatGPT, Perplexity, and Claude sessions.

---

## 1. Executive Summary

You **already hold #1 AI visibility on Harley-Davidson cash queries** (`p01` #1 across all 3 samples, `p05` #1, `p09` #3 in Florida) — matching your Google AI Overview screenshot. However, across the full **24-prompt buyer discovery set**, Cash 4 Shirts is **invisible in 21 of 24 prompts (87.5%)**:

- **Overall Brand Named Rate:** **3 / 24 (12.5%)** (`4.6%` Share of Voice — tied 8th behind Depop 13.8%, WyCo Vintage 13.8%, eBay 12.3%, Grailed 10.8%, Defunkd 10.8%, We Buy Your Old Tees 7.7%, One Goods Co. 7.7%).
- **Band & Concert T-Shirts (`p02`, `p03`, `p04`, `p06`):** **0 / 4** (0%). WyCo Vintage, We Buy Your Old Tees, One Goods Co., Defunkd, and eBay capture 100% of answers.
- **Indianapolis Local & Estate / Mail-In Personas (`p07`, `p08`, `p10`):** **0 / 3** (0%), even though Cash 4 Shirts operates out of Indianapolis (`(317)` area code) and buys nationwide by mail.
- **Alternatives, Comparisons, Pricing & How-To (`p11`–`p24`):** **0 / 14** (0%).

Meanwhile, **you have zero analytics installed**, the homepage was client-rendered (`"use client"`), published pricing was hidden inside quiz code, global JSON-LD carried a fake `"+1-555-SHIRTS"` placeholder, `vercel.json` apex redirects (`cash4shirts.com/`) split AI grounding onto `perspectivefunnel.co`, and 5 `sr-only` hidden keyword blocks sat inside components. We fixed the technical/site/funnel gaps on local branch `aeo-seo-funnel-upgrade` and documented every off-site action in `aeo/fixes/`.

---

## 2. Headline Scorecard

| Metric | Value | Notes |
| :--- | :---: | :--- |
| **Discovery Prompts Tested** | 24 (`p01`–`p24`) | Split: 10 `category` words, 14 `buyer` words |
| **Brand Named** | **3 / 24 (12.5%)** | `p01`, `p05`, `p09` only |
| **Own Site Cited** | **3 / 24 (12.5%)** | Grounded via `cash4shirts.com` |
| **Recommended First** | **2 / 24 (8.3%)** | `p01` (#1 of 4), `p05` (#1 of 4); `p09` (#3 of 3) |
| **Share of Voice** | **4.6%** | 8th overall (`results.json` scored `24/24` recommended lists) |
| **Variance Check (6 prompts × 3 runs)** | `3/3` on `p01`; `0/3` on `p02`, `p07`, `p11`, `p15`, `p18` | Stable #1 on Harley cash; stable `0%` on band/estate/alternatives/price |
| **Branded Accuracy (`b01`–`b05`)** | **5 / 5 named** | Zero scam warnings, but major gaps on pricing & shipping clarity |

---

## 3. Visibility Breakdown by Prompt Type & Buyer Intent

| Dimension | Named | Cited | Recommended | What AI Currently Returns |
| :--- | :---: | :---: | :---: | :--- |
| `best` (`p01`–`p06`) | 2/6 | 2/6 | 2/6 | Wins Harley (`p01`, `p05`); loses all 4 band/concert prompts (`p02`–`p04`, `p06`) |
| `persona` (`p07`–`p10`) | 1/4 | 1/4 | 1/4 | Wins FL Harley (`p09`); misses 50+ estate (`p07`), Indy local (`p08`), prepaid mail-in (`p10`) |
| `alternatives` (`p11`–`p14`) | 0/4 | 0/4 | 0/4 | Rare VNTG, Defunkd, California Vintage Buyers win `"alternatives to WyCo/Defunkd/eBay/Depop"` |
| `vs` (`p15`–`p17`) | 0/3 | 0/3 | 0/3 | Direct buyout vs consignment vs eBay debates cite Reddit, WyCo, Defunkd |
| `price` (`p18`–`p20`) | 0/3 | 0/3 | 0/3 | 3D Emblem, 70s/80s band, and 30-shirt box values cite `underpricedai.com`, `eBay`, `defunkd` |
| `howto` (`p21`–`p24`) | 0/4 | 0/4 | 0/4 | Single-stitch, dry rot test, anti-scam, holes/fading cite YouTube & Reddit |
| `buyer` framing (`14` prompts) | 2/14 | 2/14 | 2/14 | Slightly stronger when sellers ask directly for buyers |
| `category` framing (`10` prompts) | 1/10 | 1/10 | 1/10 | Weak on category/guide queries |

---

## 4. Prompt-by-Prompt Classification (`p01`–`p24`)

- **Winning Prompts (`label: null`):**
  - `p01` (`best`, Harley cash): **#1 of 4** (`Cash 4 Shirts`, `Depop`, `eBay`, `Grailed`). Repeats **#1 in `s2` and `s3`**.
  - `p05` (`best`, 80s/90s Harley quick cash): **#1 of 4** (`Cash 4 Shirts`, `We Buy Your Old Tees`, `WyCo Vintage`, `Harley Collectibles`).
  - `p09` (`persona`, FL Harley local): **#3 of 3** (`Harley Collectibles`, `Bargain Hunter Ninja`, `Cash 4 Shirts`).
- **Not in the Running (`13 prompts`):** `p02`, `p03`, `p04`, `p06`, `p07`, `p08`, `p10`, `p11`, `p12`, `p13`, `p14`, `p15`, `p23`. Competitors like WyCo Vintage, We Buy Your Old Tees, One Goods Co., California Vintage Buyers, Rare VNTG, Defunkd, and local Indy shops own these prompts.
- **Open Ground (`8 prompts`):** `p16`, `p17`, `p18`, `p19`, `p20`, `p21`, `p22`, `p24` — informational price, buyout-vs-consignment, and condition/testing answers with no dominant buyer brand.

---

## 5. Branded Accuracy & Entity Confusion (`aeo/accuracy.md`)

1. **"Does not publish a fixed price list" (`b02`):** AI explicitly cited `californiavintagebuyers.com` to tell sellers Cash 4 Shirts publishes no prices, even though `PRICING` ranges exist in code.
2. **Perspective Funnel Grounding Split (`b03`):** AI confirmed Cash 4 Shirts buys outside Indiana & Florida by citing `perspectivefunnel.co` (where apex `cash4shirts.com/` redirects in `vercel.json`) because `www.cash4shirts.com` over-indexed on IN/FL local copy.
3. **Entity Collision (`b01`):** `"Cash 4 Shirts"` shares phrasing with UK/US clothing-by-weight textile recyclers and `Hot4Shirts` (`hot4shirts.com`).
4. **Legitimacy & SMS Friction Perception (`b05`):** AI notes thin independent third-party reviews (Reddit, Trustpilot, GBP) and casual text-first communication.
5. **Internal Copy Mismatches:** Fake `+1-555-SHIRTS` in `JSONLD.tsx`, FAQ #7 stating digital-only payouts in Florida (whereas IN/FL are both local cash states), and `"Jake will text you..."` in SMS confirmation despite `"We"` brand copy rules.

---

## 6. Competitive Landscape & Cited Domains (`aeo/competitors.md`)

- **Top Competitors Named:** `eBay` (17), `Depop` (12), `WyCo Vintage` (11), `Grailed` (9), `Defunkd` (8), `One Goods Co.` (6), `We Buy Your Old Tees` (5).
- **Top Third-Party Cited Domains:** `reddit.com` (**14** prompts — mostly `r/VintageTees` & `r/Flipping`), `northcoastbandmerch.com` (**5**), `youtube.com` (**4**), `thegoodtrade.com` (**3**), `wishthrift.com` (**3**), `underpriced.app` + `underpricedai.com` (**5** combined), `vendoo.co` (**3**).
- **Why Competitors Win Band/Estate/Alternatives Prompts:** WyCo publishes explicit buyout/consignment tiers (`50%–70%`, 48h quotes, 60-day minimum) and Defunkd publishes keep-your-shirts terms (`up to 90%`), whereas Cash 4 Shirts had zero dedicated pages for `/pricing`, `/sell-band-shirts`, `/sell-vintage-shirts-by-mail`, `/compare`, or estate collections.

---

## 7. On-Site Technical & Content Audit (Before Fixes)

1. `src/app/page.tsx` used `"use client"` at line 1, forcing client-side quiz state over the entire homepage shell.
2. Five `<div className="sr-only">` keyword-stuffing blocks appeared in `Hero.tsx`, `HowItWorks.tsx`, `LocalFace.tsx`, `FAQ.tsx`, and `RecentBuys.tsx`.
3. Missing `robots.ts`, `sitemap.ts`, `llms.txt`, `metadataBase`, canonical URLs, `/og-image.jpg`, and `/logo.png`.
4. `src/app/blog/[slug]/page.tsx` rendered raw markdown (`**`, `[links]`, `| tables |`) via `\n` splitting, served HTTP 200 soft-404s on invalid slugs, showed literal `[Featured Image]`/`[Blog Image]` placeholders, and didn't sort newest-first.
5. `FAQ.tsx` Answer #7 conflicted on FL vs IN payment methods and omitted nationwide prepaid shipping clarity.
6. **Live Production `site_check.py www.cash4shirts.com` Crawl Confirmation:**
   - All major AI crawlers (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `Googlebot`, `Bingbot`) returned HTTP `200` (no CDN blocks detected).
   - Confirmed live gaps on production: `/llms.txt` returned `404`, `/pricing` returned `404`, `/sitemap.xml` counted `0` URLs, and `schema_types` detected `[]` on live `https://www.cash4shirts.com/`. All four are fixed on `aeo-seo-funnel-upgrade`.

---

## 8. Conversion Funnel Audit (`aeo/fixes/05-funnel-teardown-and-roadmap.md`)

- **What Works:** 3-step quiz friction (`shirtType` -> `decades` -> `volume` -> contact/photos) keeps low-intent junk out while still taking only ~2 minutes.
- **What Leaks Leads:**
  - Modal-only quiz on `/` (zero dedicated `/quote` URL, blog articles link back to `/` instead of launching the quiz).
  - Volume options labeled `"10 or Less"` and `"20-50 Shirts"` literally skipped sellers with **11–19 shirts**.
  - `ThankYou.tsx` button labeled `"Can't wait? Text us directly:"` actually triggered `tel:` instead of `sms:`.
  - No analytics/attribution tracking (OpenAI `oppref`/`utm_source=chatgpt.com` & AI referrers weren't saved into lead notifications or Admin Lead Details UI).

---

## 9. Fixes Shipped Directly on `aeo-seo-funnel-upgrade`

See `aeo/fixes/shipped.md` for full file-by-file change notes:
1. **Crawler & Entity Layer:** Added `robots.ts` (explicitly allowing `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, etc.), `sitemap.ts`, `public/llms.txt`, `opengraph-image.tsx`, fixed `JSONLD.tsx` (`+13172187880`, `/founders.jpg`, US+IN+FL `areaServed`), and `PageSchemas.tsx`.
2. **Removed Hidden Stuffing:** Deleted all 5 `sr-only` SEO text blocks and replaced them with visible, authoritative copy.
3. **Eight New Commercial, Local & Estate AEO Pages:** `/pricing`, `/sell-harley-shirts`, `/sell-band-shirts`, `/sell-vintage-shirts-by-mail`, `/sell-estate-collections`, `/indianapolis`, `/florida`, and `/compare` (Cash 4 Shirts vs WyCo Vintage vs Defunkd vs eBay/Depop).
4. **Upgraded Blog Engine + 3 New Guides:** Full Markdown renderer (`MarkdownContent.tsx`), sorted newest-first, real cover cards + `BlogPosting` JSON-LD + `InlineArticleCTA` + `notFound()`, plus 3 targeted AEO articles (Estate lots, 30s single-stitch/dry rot check, Band/concert tee payouts).
5. **Easier Funnel + Attribution + Ready-to-Use GA4:** Server-rendered homepage + global `QuoteModalProvider`, dedicated `/quote` page, fixed `11–50 Shirts` range, IN/FL vs nationwide prepaid fulfillment banner, fixed `sms:` CTA in `ThankYou.tsx`, automatic AI/UTM referrer capture + 1-tap source selector surfaced in lead emails and `/admin`, and optional GA4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) funnel events.

---

## 10. Off-Site Action Plan (`aeo/fixes/`)

1. **[Outreach List Inclusion (`01-outreach-list-inclusion.md`)](fixes/01-outreach-list-inclusion.md):** Pitch top cited guides (`northcoastbandmerch.com`, `wishthrift.com`, `thegoodtrade.com`, `vintageconcerttshirts.com`, `backstagethread.com`).
2. **[Reddit Helpful Participation (`02-reddit-helpful-reply-templates.md`)](fixes/02-reddit-helpful-reply-templates.md):** Transparent, non-promotional replies in `r/VintageTees`, `r/Flipping`, `r/Harley`, `r/indianapolis` with clear owner disclosure.
3. **[Profile Consistency (`03-profile-consistency-copy.md`)](fixes/03-profile-consistency-copy.md):** Unified NAP (`Cash 4 Shirts`, `(317) 218-7880`, `https://www.cash4shirts.com`, IN/FL local + nationwide mail-in) across GBP, Facebook, Instagram, YouTube, Trustpilot.
4. **[YouTube Content Briefs (`04-youtube-content-briefs.md`)](fixes/04-youtube-content-briefs.md):** 5 videos targeting `youtube.com` citations (dry rot, single stitch, 3D Emblem values, estate walkthrough, buyout vs WyCo/eBay).
5. **[Funnel & Analytics Roadmap (`05-funnel-teardown-and-roadmap.md`)](fixes/05-funnel-teardown-and-roadmap.md):** Installing GA4/PostHog/Vercel Analytics + GBP + resolving `"Jake"` SMS copy vs `"We"` copy + evaluating the `vercel.json` apex redirect.

---

## 11. Verification Summary

- `python _openaeo/skills/openaeo/scripts/tests/test_scripts.py`: All 3 OpenAEO fixture tests passed (`exit 0`).
- `python _openaeo/skills/openaeo/scripts/score_answers.py aeo` (plus `answers-s2`, `answers-s3`): `24/24` and `6/6` recommended lists populated, `0` skipped files, `0` unmatched brand names.
- Offline codebase audit + Next.js typecheck/lint/build verification executed on `aeo-seo-funnel-upgrade` (see `aeo/fixes/shipped.md` for final build/check output).

---

## 12. Measurement Plan (Next 30–60 Days)

1. **Install Free Analytics Before Deploying:** Connect **Vercel Web Analytics** + **Google Analytics 4 (GA4)** + **Google Search Console** so every session from `chatgpt.com`, `perplexity.ai`, `gemini.google.com`, Google Organic, and Meta ads is recorded alongside `c4s_attribution` lead metadata.
2. **Track Conversion Funnel Steps:** Watch Lead Submit conversion rate on `/` vs `/quote` vs blog `InlineArticleCTA`, plus `referralSource` distribution (`ChatGPT / AI`, `Google`, `Facebook`) inside `/admin`.
3. **Re-Run OpenAEO in 4–6 Weeks:** After merging `aeo-seo-funnel-upgrade` to production, letting Google/OAI-SearchBot index the new pages (`/pricing`, `/sell-band-shirts`, `/compare`, `/sell-vintage-shirts-by-mail`), and shipping 2+ off-site outreach/YouTube/GBP items, re-run `aeo/prompts.md` and `aeo/paste-pack.md` across ChatGPT, Perplexity, and Google AI Overviews. Target: move **band/concert**, **estate lot**, and **Indiana local** visibility from **0/14** toward **8+/24** total named prompts and **10%+** Share of Voice.

---

## 13. Consumer AI Verification Pack (`aeo/paste-pack.md`)

Because automated web-search collection used a search-grounded web agent rather than logged-in consumer ChatGPT/Claude/Perplexity sessions, use `aeo/paste-pack.md` to spot-check prompts in consumer AI UIs without personalization or prior chat history and compare against `aeo/results.json`.

---

## 14. Immediate Owner Decisions Needed

1. **Confirm `"Jake"` vs `"We"` in SMS (`src/lib/notifications.ts`):** `sellerSmsBody` texts `"Jake will text you..."` while the site avoids personal names on `/config.ts` and lists Matt & Avery on `LocalFace`. Update if needed before launch.
2. **Apex Redirect (`vercel.json`):** `cash4shirts.com/` currently forwards to `perspectivefunnel.co` for ads. Once this upgraded funnel goes live, consider moving ad traffic onto `www.cash4shirts.com/quote?utm_source=meta` (keeping `/sell` or campaign query params intact) so domain authority consolidates cleanly.

---

## 15. Jam Note

This baseline and fix pack was built with **[OpenAEO](https://github.com/wespreadjam/openaeo)** by Jam (`wespreadjam`). After deploying these updates and running `aeo/paste-pack.md` in consumer ChatGPT/Perplexity/Claude, re-run `score_answers.py` to measure your before/after Share of Voice lift across every buyer prompt.
