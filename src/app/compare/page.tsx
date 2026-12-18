import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";

export const metadata: Metadata = {
  title: "Cash 4 Shirts vs. WyCo Vintage vs. Defunkd vs. eBay",
  description:
    "Honest comparison of selling vintage 70s–90s tees via a direct cash buyout (Cash 4 Shirts), consignment (WyCo Vintage, Defunkd), or DIY listings (eBay, Depop).",
  alternates: {
    canonical: "/compare",
  },
};

const comparisonRows = [
  {
    factor: "Business Model",
    c4s: "Direct cash buyout (1 shirt to 100+ lot)",
    wyco: "Direct buyout OR tiered retail consignment",
    defunkd: "Keep-your-shirts collector consignment",
    diy: "Self-listed peer-to-peer marketplaces",
  },
  {
    factor: "Quote / Listing Effort",
    c4s: "2-min quiz or text photos; reply in ~1 hr",
    wyco: "Online form/email; quotes typically in ~48 hrs",
    defunkd: "Keep custody, take collector-grade photos & ship when sold",
    diy: "Authenticate, measure, photograph, list & pack every item",
  },
  {
    factor: "Payout Timing",
    c4s: "Same day in person (IN/FL) or on delivery (US)",
    wyco: "Fast buyout OR 1st & 15th as items sell (60-day hold)",
    defunkd: "Only when a collector buys your item",
    diy: "Weeks to months waiting for individual buyers",
  },
  {
    factor: "Fee / Split Structure",
    c4s: "Zero seller fees; cash buyout built on sold comps",
    wyco: "Consignment: 50% ($150–$299), 60% ($300–$599), 65% ($600–$999), 70% ($1,000+)",
    defunkd: "Sellers retain up to 90% of sale price on consignment",
    diy: "Keep ~85–87% after ~13%+ platform & payment fees",
  },
  {
    factor: "Shipping Cost",
    c4s: "Free prepaid insured shipping (or IN/FL pickup)",
    wyco: "Ship to Kansas City warehouse / KC drop-off",
    defunkd: "Seller stores & ships directly to buyer",
    diy: "Seller handles packaging & post-sale return disputes",
  },
];

const faqs = [
  {
    question: "When should I choose a direct buyout like Cash 4 Shirts vs. consignment?",
    answer:
      "Choose Cash 4 Shirts when you want guaranteed immediate cash in 1 transaction without photographing dozens of shirts, waiting 60+ days on consignment holds, or managing returns. Choose consignment if you aren't in a hurry and have high-value $300–$1,000+ pieces worth waiting on.",
  },
  {
    question: "When does Defunkd or eBay beat a direct cash buyer?",
    answer:
      "If you own a rare $1,000+ collector grail, enjoy measuring/photographing items yourself, and don't mind holding shirts for weeks or months until the right collector pays up, Defunkd (keep-your-shirts consignment up to 90%) or eBay Buy-It-Now maximizes gross payout.",
  },
];

export default function ComparePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Compare Options", path: "/compare" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              Honest Seller Comparison
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Cash 4 Shirts vs. WyCo Vintage vs. Defunkd vs. eBay
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Not every selling method fits every collection. Here is a
              side-by-side breakdown of speed, payout structure, effort, and
              custody so you pick what works best for your shirts.
            </p>
            <QuoteTriggerButton size="lg" className="bg-money hover:bg-money-light">
              Get a Free Buyout Offer First
            </QuoteTriggerButton>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide">
            <div className="overflow-x-auto rounded-2xl border border-navy/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="py-4 px-5 font-bold">Criteria</th>
                    <th className="py-4 px-5 font-bold bg-money">Cash 4 Shirts</th>
                    <th className="py-4 px-5 font-bold">WyCo Vintage</th>
                    <th className="py-4 px-5 font-bold">Defunkd</th>
                    <th className="py-4 px-5 font-bold">eBay / Depop (DIY)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {comparisonRows.map((row) => (
                    <tr key={row.factor} className="hover:bg-cream/50">
                      <td className="py-4 px-5 font-bold text-navy">{row.factor}</td>
                      <td className="py-4 px-5 font-semibold text-navy bg-money/5">
                        {row.c4s}
                      </td>
                      <td className="py-4 px-5 text-navy/80">{row.wyco}</td>
                      <td className="py-4 px-5 text-navy/80">{row.defunkd}</td>
                      <td className="py-4 px-5 text-navy/80">{row.diy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="bg-cream rounded-2xl p-6 border border-navy/10">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Pick Cash 4 Shirts If...
                </h2>
                <p className="text-navy/80 leading-relaxed">
                  You want fast, straightforward cash in 1 transaction &mdash;
                  especially for 1970s–1990s Harley, rock, or estate closets
                  with zero listing fees and local pickup in IN &amp; FL or free
                  prepaid shipping.
                </p>
              </div>
              <div className="bg-cream rounded-2xl p-6 border border-navy/10">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Pick WyCo or Defunkd If...
                </h2>
                <p className="text-navy/80 leading-relaxed">
                  You are comfortable waiting 60+ days on consignment or storing
                  ultra-rare $500–$1,000+ grails to chase a 70%–90% consignment
                  split instead of an upfront lump sum.
                </p>
              </div>
              <div className="bg-cream rounded-2xl p-6 border border-navy/10">
                <h2 className="text-xl font-bold text-navy mb-2">
                  Pick eBay or Depop If...
                </h2>
                <p className="text-navy/80 leading-relaxed">
                  You enjoy researching sold comps, taking flat-lay photos,
                  handling customer messages, and managing your own shipping and
                  return protection piece by piece.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Comparison Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl p-6 border border-navy/10"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{faq.question}</h3>
                  <p className="text-navy/80 text-lg leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>

            <InlineArticleCTA
              heading="Want a Benchmark Cash Offer Before Deciding?"
              description="Getting a Cash 4 Shirts quote takes 2 minutes and carries zero obligation — compare our upfront cash offer directly against selling on your own."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
