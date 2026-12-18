import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";
import { PRICING } from "@/lib/utils";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";

export const metadata: Metadata = {
  title: "What We Pay | Cash 4 Shirts Vintage T-Shirt Pricing Guide",
  description:
    "Published direct cash buyout ranges for 1970s–1990s Harley-Davidson, rock, metal, grunge, and vintage graphic tees. Zero fees, free prepaid shipping nationwide.",
  alternates: {
    canonical: "/pricing",
  },
};

const priceRows = [
  {
    category: "Harley-Davidson (1970s)",
    range: `$${PRICING.harley["70s"][0]} – $${PRICING.harley["70s"][1]}+`,
    examples: "Early winged-wheel prints, Champion Blue Bar tags, rare dealership backs",
  },
  {
    category: "Harley-Davidson (1980s)",
    range: `$${PRICING.harley["80s"][0]} – $${PRICING.harley["80s"][1]}+`,
    examples: "Standard dealer prints start here; 3D Emblem & Holoubek tags quote significantly higher",
  },
  {
    category: "Harley-Davidson (1990s)",
    range: `$${PRICING.harley["90s"][0]} – $${PRICING.harley["90s"][1]}+`,
    examples: "Single-stitch early 90s rally tees (Sturgis, Daytona) & Hanes Beefy-T Made in USA",
  },
  {
    category: "Classic Rock & Tour Tees (1970s)",
    range: `$${PRICING.classic_rock["70s"][0]} – $${PRICING.classic_rock["70s"][1]}+`,
    examples: "Led Zeppelin, Rolling Stones, Pink Floyd, Black Sabbath, Queen",
  },
  {
    category: "Classic Rock & Metal (1980s)",
    range: `$${PRICING.classic_rock["80s"][0]} – $${PRICING.classic_rock["80s"][1]}+`,
    examples: "Metallica, Iron Maiden, AC/DC, Ozzy Osbourne, Def Leppard, Guns N' Roses",
  },
  {
    category: "Classic Rock (1990s)",
    range: `$${PRICING.classic_rock["90s"][0]} – $${PRICING.classic_rock["90s"][1]}+`,
    examples: "90s world tour merch, Pink Floyd Division Bell, Grateful Dead liquid blue/tour",
  },
  {
    category: "90s Alt, Grunge, Metal & Rap",
    range: `$${PRICING["90s_band"].flat[0]} – $${PRICING["90s_band"].flat[1]}+`,
    examples: "Nirvana, Soundgarden, Alice in Chains, Tool, Smashing Pumpkins, 90s hip-hop",
  },
  {
    category: "Other Authentic Vintage Tees (70s–90s)",
    range: `$${PRICING.other.flat[0]} – $${PRICING.other.flat[1]}+`,
    examples: "Vintage sports, NASCAR, movie promos, single-stitch novelty & advertising",
  },
];

const lotTiers = [
  {
    tier: "Blind / Mixed 30-Shirt Box",
    value: "$300 – $600 (~$10–$20/shirt)",
    details: "Unverified mix including common prints or late-90s/2000s overflow.",
  },
  {
    tier: "Verified Vintage 30-Shirt Collection",
    value: "$600 – $1,500+ (~$20–$50+/shirt)",
    details: "Confirmed 1980s–1990s single-stitch Harley, rock, or band shirts in wearable L/XL.",
  },
  {
    tier: "Rare Grail / 3D Emblem & 70s Tour Vault",
    value: "$1,500 – Several Thousand+",
    details: "Collections featuring Fort Worth 3D Emblem Harleys, 70s rock tours, or rare 90s grunge/rap.",
  },
];

const faqs = [
  {
    question: "How does Cash 4 Shirts calculate direct buyout offers?",
    answer:
      "We base our direct cash offers on recent sold marketplace comps minus resale holding time, platform fees (~13%+), and condition risk — typically returning roughly 40% to 60% of verified market value as immediate cash.",
  },
  {
    question: "Can a rare 3D Emblem Harley or 90s band shirt quote above the range?",
    answer:
      "Yes. The ranges on this page reflect common starting points per category. Rare 1980s 3D Emblem Harley-Davidson designs, 1970s tour tees, and high-demand 1990s grunge or hip-hop shirts are quoted individually above these baseline figures.",
  },
  {
    question: "What lowers or raises my offer the most?",
    answer:
      "Original single-stitch hems, 'Made in USA' collar tags, desirable size L or XL/XXL proportions, back dealership or tour dates, and soft vintage fade increase offers. Modern 2000s reprints, heavy armpit staining, or dry-rotted fabric lower value.",
  },
];

export default function PricingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              Transparent Buyout Ranges
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              What Cash 4 Shirts Pays for Vintage Tees
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Clear starting cash buyout ranges for authentic 1970s–1990s
              Harley-Davidson, concert, rock, grunge, and graphic t-shirts
              &mdash; plus how we quote single grails and 30+ shirt estate lots.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteTriggerButton size="lg" className="bg-money hover:bg-money-light">
                Get My Exact Offer
              </QuoteTriggerButton>
              <a
                href={`sms:${BUYER_PHONE_TEL}`}
                className="inline-flex items-center justify-center px-6 py-4 rounded-lg border-2 border-white text-white font-bold hover:bg-white hover:text-navy transition-colors no-underline"
              >
                Text Shirt Photos: {BUYER_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-6">
              Per-Shirt Direct Buyout Ranges (By Category &amp; Era)
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-navy/10 shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="py-4 px-6 font-bold">Category &amp; Decade</th>
                    <th className="py-4 px-6 font-bold">Starting Buyout Range</th>
                    <th className="py-4 px-6 font-bold">Key Examples &amp; Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {priceRows.map((row) => (
                    <tr key={row.category} className="hover:bg-cream/60">
                      <td className="py-4 px-6 font-bold text-navy">{row.category}</td>
                      <td className="py-4 px-6 font-bold text-money whitespace-nowrap">
                        {row.range}
                      </td>
                      <td className="py-4 px-6 text-navy/75">{row.examples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-4">
              Bulk &amp; Estate Lot Estimates (30–50+ Shirts)
            </h2>
            <p className="text-lg text-navy/75 mb-8">
              Selling a closet or estate all at once? You never have to wash,
              iron, or list shirts individually. We price every heavy hitter in
              the pile fairly so great shirts aren&apos;t buried at flat wholesale scrap rates.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {lotTiers.map((item) => (
                <div
                  key={item.tier}
                  className="bg-white rounded-2xl p-6 border border-navy/10 shadow-sm"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{item.tier}</h3>
                  <p className="text-2xl font-bold text-money mb-3">{item.value}</p>
                  <p className="text-navy/75 text-base leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Pricing Questions Answered
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-cream rounded-xl p-6 border border-navy/10"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{faq.question}</h3>
                  <p className="text-navy/80 text-lg leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-navy/70 mb-2">
                Wondering how our direct buyout compares to consignment or selling on eBay?
              </p>
              <Link href="/compare" className="text-money font-bold hover:underline">
                See Cash 4 Shirts vs. WyCo Vintage vs. Defunkd vs. eBay &rarr;
              </Link>
            </div>

            <InlineArticleCTA />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
