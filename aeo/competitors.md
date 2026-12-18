# Competitive Landscape, Variance & Cited Sources (`aeo/competitors.md`)

Grounded in `aeo/results.json` (24 discovery prompts), `aeo/results-answers-s2.json`, and `aeo/results-answers-s3.json` (3 samples on 6 core commercial prompts: `p01`, `p02`, `p07`, `p11`, `p15`, `p18`).

## 1. Share of Voice & Discovery Leaderboard (24 Prompts)

| Brand | Times Named | Recommended First | Share of Voice | Role in Ecosystem |
| :--- | :---: | :---: | :---: | :--- |
| **eBay** | 17 | — | 12.3% | Default DIY marketplace for collector tees & sold comps |
| **Depop** | 12 | — | 13.8% | Gen Z streetwear & alternative/band tee marketplace |
| **WyCo Vintage** | 11 | 7 | 13.8% | Top direct buyout + consignment competitor |
| **Grailed** | 9 | — | 10.8% | Archival/high-ticket streetwear & grail tees |
| **Defunkd** | 8 | 2 | 10.8% | Collector authority + keep-your-shirts consignment (up to 90%) |
| **One Goods Co.** | 6 | 0 | 7.7% | Direct vintage band/rap/pop-culture buyer |
| **We Buy Your Old Tees** | 5 | 0 | 7.7% | Dedicated 60s–90s concert, rock, rap & Harley buyout buyer |
| **Cash 4 Shirts** | **3** | **2** | **4.6%** | Tied #8 overall; strong only on Harley prompts (`p01`, `p05`, `p09`) |
| **Poshmark** | 4 | — | 4.6% | General apparel resale app |
| **Whatnot** | 3 | 0 | 3.1% | Live-auction resale app |
| **Rare VNTG** | 2 | 0 | 3.1% | Direct bulk buyer of tees, jerseys & jackets |
| **Harley Collectibles** | 2 | 1 | 3.1% | South Florida niche Harley buyer (`772-485-0445`) |
| **California Vintage Buyers** | 2 | 0 | 3.1% | Traveling/text-quote buyer for high-end 70s–90s tees |
| **Bargain Hunter Ninja** | 1 | 0 | 1.5% | South Florida (Fort Lauderdale area) vintage clothing buyer |

## 2. Three-Sample Stability Check (`s1` vs `s2` vs `s3`)

| Prompt | Sample 1 (`answers`) | Sample 2 (`answers-s2`) | Sample 3 (`answers-s3`) | Stability Takeaway |
| :--- | :--- | :--- | :--- | :--- |
| `p01` best place to sell vintage harley shirts for cash | Cash 4 Shirts **#1** | Cash 4 Shirts **#1** | Cash 4 Shirts **#1** | **Rock-solid lock (3/3 #1)** on Harley cash queries |
| `p02` best buyout buyer for 70s & 80s band/concert tees | WyCo, We Buy, One Goods, Defunkd (**absent**) | WyCo, One Goods, CVB, Defunkd, eBay (**absent**) | WyCo, CVB, We Buy, One Goods, Defunkd (**absent**) | **Consistent miss (0/3)** on band/concert buyout queries |
| `p07` who buys an entire estate collection of 50+ tees | WyCo, We Buy, One Goods (**absent**) | eBay, Depop, Whatnot (**absent**) | WyCo, One Goods, Defunkd (**absent**) | **Consistent miss (0/3)** on estate lot queries |
| `p11` alternatives to wyco vintage | Rare VNTG, Defunkd, Whatnot, eBay (**absent**) | Rare VNTG, Defunkd, Whatnot, eBay (**absent**) | Rare VNTG, Defunkd, Whatnot, eBay (**absent**) | **Consistent miss (0/3)** when sellers seek WyCo alternatives |
| `p15` wyco vintage vs defunkd consignment | WyCo, Defunkd (**absent**) | WyCo, Defunkd (**absent**) | WyCo, Defunkd (**absent**) | **Consistent miss (0/3)** on buyout vs consignment comparisons |
| `p18` how much is a 1980s 3d emblem harley shirt worth | eBay / underpricedai.com (**absent**) | eBay / underpricedai.com (**absent**) | eBay, Grailed (**absent**) | **Open ground (0/3)** despite Cash 4 Shirts having a 3D Emblem blog post |

## 3. Most Cited Third-Party Domains (`results.json`, 24 Discovery Prompts)

| Cited Domain | Discovery Count | Role in AI Synthesis | Opportunity for Cash 4 Shirts |
| :--- | :---: | :--- | :--- |
| `reddit.com` | 14 | `r/VintageTees`, `r/Flipping` price/scam/shipping advice | Helpful transparent participation (`aeo/fixes/02-reddit-helpful-reply-templates.md`) |
| `northcoastbandmerch.com` | 5 | Guides on selling old concert & band tees | Pitch editorial update / inclusion (`aeo/fixes/01-outreach-list-inclusion.md`) |
| `youtube.com` | 4 | Dry rot test, single-stitch check, haul valuations | Publish 5 targeted videos (`aeo/fixes/04-youtube-content-briefs.md`) |
| `thegoodtrade.com` | 3 | Resale platform roundups | Outreach for "direct buyouts" section |
| `wishthrift.com` | 3 | Vintage tee valuation & selling articles | Outreach for buyout guide |
| `underpriced.app` / `underpricedai.com` | 5 combined | 3D Emblem & concert tee price guides | Compete directly with `/pricing` + upgraded Markdown blog guides |
| `vendoo.co` | 3 | Resale platform fee comparisons | Own `/compare` comparing buyout vs DIY fees |
| `thepennyhoarder.com` | 2 | "Where to sell clothes for cash" roundups | Outreach pitch |
| `vintageconcerttshirts.com` | 2 | Vintage concert t-shirt guides | Outreach pitch |
| `mybestfriendsclosetfargo.com` / `newdigzconsignment.com` | 2 each | Buyout vs consignment explainers | Beat directly via `/compare` |

## 4. Seven-Point Page Comparison: Cash 4 Shirts vs Cited Buyout Competitors

Observed on `cash4shirts.com` baseline vs live competitor patterns surfaced across Step 5 searches (`wycovintage.com/sell`, `webuyyouroldtees.com`, `californiavintagebuyers.com`, `rarevntg.com`, `backstagethread.com`):

| Signal | `www.cash4shirts.com` (Baseline) | Cited Competitors (`WyCo`, `We Buy`, `CVB`, `Defunkd`) | Gap to Close |
| :--- | :--- | :--- | :--- |
| **1. Client-rendered vs SSR HTML** | Homepage had `"use client"` at top of `src/app/page.tsx`; blog markdown didn't render tables/links. | Server-rendered HTML with scannable headings, price/commission tiers, and dedicated category sell pages. | Remove `"use client"` from `page.tsx`; build Markdown renderer + 5 SSR AEO pages. |
| **2. Category-specific sell pages** | Zero dedicated landing pages for Harley, Band/Concert, Mail-In, Pricing, or Compare; only 7 blog posts (none on estate lots or band tee payout tiers). | WyCo/Defunkd/One Goods have explicit sell pages covering concert tees, rap/metal/grunge, Harley, and bulk mail-in workflows. | Ship `/pricing`, `/sell-harley-shirts`, `/sell-band-shirts`, `/sell-vintage-shirts-by-mail`, `/compare` + 3 new guides. |
| **3. Transparent pricing / payouts** | `PRICING` existed only in JS (`utils.ts`); AI stated *"Cash 4 Shirts does not publish a fixed price list"*. | WyCo publishes exact 50%–70% commission tiers & 48h quotes; Defunkd publishes up to 90% keep-your-shirts terms. | Publish `PricingPreview.tsx` + `/pricing` synced directly to `PRICING`. |
| **4. Nationwide mail-in clarity** | Hero/JSONLD/FAQ emphasized IN & FL pickup; AI cited `perspectivefunnel.co` to verify outside-state buying. | WyCo, Rare VNTG, We Buy Your Old Tees lead with nationwide mail-in / prepaid labels. | Foreground nationwide free prepaid shipping + IN & FL local pickup everywhere. |
| **5. Crawler & schema hygiene** | No `robots.ts`, `sitemap.ts`, `llms.txt`; fake `+1-555-SHIRTS` phone; missing `/logo.png` & `/og-image.jpg`; 5 hidden `sr-only` SEO text blocks. | Clean crawlable pages without hidden keyword blocks. | Remove all 5 `sr-only` SEO stuffing blocks; fix JSON-LD phone/assets; add `robots.ts`, `sitemap.ts`, `llms.txt`, `opengraph-image.tsx`. |
| **6. Third-party validation** | Few Reddit threads or independent review profiles; sparse citations outside Harley prompts. | WyCo, Defunkd, and eBay dominate Reddit (`14/24` citations) and comparison articles. | Build consistent GBP/Facebook/Reddit/YouTube footprint (`aeo/fixes/01..04`). |
| **7. Off-site profile consistency** | `cash4shirts.com/` apex redirects to `perspectivefunnel.co`; Facebook uses `cash4shirts` (`(317) 218-7880`); some copy uses `"Jake"` vs `"We"` vs `"Matt and Avery"`. | Unified entity positioning across site, socials, and seller guides. | Standardize NAP + brand positioning (`aeo/fixes/03-profile-consistency-copy.md`). |
