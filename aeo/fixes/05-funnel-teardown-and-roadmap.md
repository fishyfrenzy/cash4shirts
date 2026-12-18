# Conversion Funnel Teardown, Copy Audit & Analytics Roadmap (`aeo/fixes/05-funnel-teardown-and-roadmap.md`)

## 1. Honest Feedback on the Current Funnel

You mentioned lead friction feels good right now ("pretty decent leads, not a bunch of bullshit"). Here is why it works — and exactly where you are leaving qualified IN, FL, and nationwide leads on the table:

### What to Preserve (Good Friction)
- **3-step qualification quiz (`ValuationQuiz.tsx`):** Asking **Shirt Type -> Decade -> Volume** filters out modern Old Navy / 2015 charity-run shirts *before* anyone wastes your phone line, while taking under 60 seconds.
- **Direct human follow-up (`(317) 218-7880`):** Sellers cleaning out closets or inherited boxes hate robotic corporate portals; texting/calling within an hour closes high-trust estate deals.

### Friction Bugs & Lead Leaks Fixed on `aeo-seo-funnel-upgrade`
1. **No Direct `/quote` Landing Route & Dead Blog CTAs:** Previously the quiz only lived inside a modal on `src/app/page.tsx`, and every blog article CTA sent readers back to `/` to figure out what to click next. **Fix:** Added global `QuoteModalProvider`, dedicated `/quote` page, and `InlineArticleCTA` directly inside blog articles and landing pages with pre-selected shirt types (`presetType`).
2. **Broken Volume Bucket (`11–19 Shirts` Missing):** Quiz Step 3 offered `"10 or Less"`, `"20-50 Shirts"`, and `"50+ Shirts"` — literally skipping sellers with 11–19 shirts! **Fix:** Updated labels to `"1–10 Shirts"`, `"11–50 Shirts"`, and `"50+ Shirts"`.
3. **Broken `"Text us directly"` CTA (`ThankYou.tsx`):** The green button under `"Can't wait? Text us directly:"` was wired to `href="tel:+13172187880"` instead of `sms:`. Mobile sellers tapping to text accidentally dialed out. **Fix:** Primary button now uses `sms:+13172187880` with a secondary `tel:` option.
4. **Florida & Nationwide Messaging Confusion (`FAQ.tsx`, `Hero.tsx`, `Footer.tsx`):**
   - Hero only talked about driving to Indiana & Florida, leaving out-of-state sellers unsure if they qualify.
   - `FAQ.tsx` Answer #7 stated Indiana gets cash pickup while Florida only gets digital payment (`PayPal, Venmo, Zelle, or check`), contradicting your real IN + FL brother split.
   - **Fix:** Clear **Local IN & FL Cash Pickup + Nationwide Free Prepaid Insured Shipping** across Hero, FAQ #7, Footer, and a dynamic confirmation banner inside `QuizResult.tsx` immediately after selecting a US state.
5. **Invisible Pricing Hurt Trust (`b02`):** Sellers want a ballpark *before* giving their phone number. **Fix:** Exposed `PRICING` ranges in `PricingPreview.tsx` and `/pricing` so sellers self-qualify against real buyout ranges.

---

## 2. Owner Flag: `"Jake"` vs `"We"` vs `"Matt & Avery"` Copy Mismatch

Look at two spots in the existing codebase:
- `src/lib/config.ts` comment says: `Copy intentionally says "We" — no personal name is shown to sellers.`
- `src/components/sections/LocalFace.tsx` shows **"Matt and Avery"**.
- `src/lib/notifications.ts` (`sellerSmsBody`) currently sends sellers: **`"Jake will text you with your offer within 1 hour."`**

We left `sellerSmsBody` untouched in this branch per scope rules so no live SMS flow surprises you. **Action:** Decide whether `"Jake"` in `src/lib/notifications.ts` should become `"Cash 4 Shirts will text you..."` or `"We'll text you..."` before merging.

---

## 3. Infrastructure Flag: `vercel.json` Apex Redirect

`vercel.json` redirects `cash4shirts.com/` and `sell.cash4shirts.com/` to `https://perspectivefunnel.co/...`. That currently causes AI search engines (`b03`) to cite `perspectivefunnel.co` instead of `www.cash4shirts.com` and keeps paid/organic funnel behavior split across two hosts.
- We kept `vercel.json` **100% untouched** on this branch so your live ad funnel isn't disrupted.
- **Recommended next step:** Once you test `/quote` and `www.cash4shirts.com` on a Vercel preview deploy, point paid ad URLs directly to `https://www.cash4shirts.com/quote?utm_source=meta` (plus `/sell-harley-shirts` or `/sell-band-shirts` for segmented ad sets) so all analytics and SEO equity live on one domain.

---

## 4. Zero-Cost Analytics & Attribution Setup Roadmap

Right now `src/lib/attribution.ts` already stored UTM params and `oppref` in `sessionStorage`, **but didn't capture normal HTTP referrers (`chatgpt.com`, `perplexity.ai`, `google.com`) cleanly and wasn't saved with lead submissions.**

### What We Shipped in Code
- Upgraded `src/lib/attribution.ts` to detect `referrer_domain`, `ai_source` (`chatgpt.com`, `perplexity.ai`, `gemini.google.com`, `claude.ai`, `copilot.microsoft.com`), and `landing_page`.
- Added optional 1-tap `How did you find us?` pills (`ChatGPT / AI`, `Google`, `Facebook`, `Friend / Other`) on `QuizResult.tsx` — zero friction, optional tap.
- Attached both into `quizResponses` on `POST /api/leads` and displayed them in lead notification emails (`src/lib/notifications.ts`) and the `/admin` Lead Details modal.
- Added `<GoogleAnalytics />` (`src/components/tracking/Pixels.tsx` + `src/app/layout.tsx`) and wired `quote_modal_open`, `quiz_step`, `quiz_result_view`, and `generate_lead` into `src/lib/tracking.ts`.

### What to Connect in Vercel / Google (10 Minutes Total)
1. **Google Analytics 4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`):** Create a free GA4 property, copy your `G-...` Measurement ID, and add `NEXT_PUBLIC_GA_MEASUREMENT_ID` in Vercel Project Environment Variables — all 4 funnel events (`quote_modal_open`, `quiz_step`, `quiz_result_view`, `generate_lead`) start tracking immediately with zero code changes.
2. **Vercel Web Analytics (1 click in Vercel Dashboard):** Zero config, shows top landing pages (`/pricing`, `/sell-harley-shirts`, `/sell-band-shirts`, `/indianapolis`, `/florida`, `/sell-estate-collections`, `/blog/*`) and AI referrers.
3. **Google Search Console (`search.google.com/search-console`):** Verify `https://www.cash4shirts.com` via DNS TXT record and submit `https://www.cash4shirts.com/sitemap.xml` immediately after deploying this branch.
