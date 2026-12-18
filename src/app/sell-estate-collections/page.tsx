import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";

export const metadata: Metadata = {
  title: "Sell a Vintage T-Shirt Estate Collection (20 to 100+ Shirts)",
  description:
    "Who buys an entire estate collection of 30, 50, or 100+ vintage Harley and concert t-shirts? Fast lump-sum offers, free prepaid insured shipping, or local IN/FL pickup.",
  alternates: {
    canonical: "/sell-estate-collections",
  },
};

const lotTiers = [
  {
    name: "Small Closet Haul (15–30 Shirts)",
    payout: "$300 – $1,200+ depending on mix",
    notes: "Ideal for clearing personal 80s–90s stacks without creating 30 separate listings.",
  },
  {
    name: "Estate Collection (50–100+ Shirts)",
    payout: "$1,000 – $3,000+ (heavy hitters priced fairly)",
    notes: "We evaluate rare 3D Emblems and 70s–90s tour grails separately inside your lot quote.",
  },
  {
    name: "Full Collector / Picker Vault",
    payout: "Custom single buyout offer",
    notes: "Cash on the spot in Indiana & Florida or insured multi-box prepaid shipping nationwide.",
  },
];

const faqs = [
  {
    question: "Who buys an entire estate collection of 50+ vintage t-shirts?",
    answer:
      "Cash 4 Shirts buys complete 20 to 100+ shirt estate lots directly in a single transaction — with no cherry-picking only the top 3 shirts and leaving you stuck with the rest.",
  },
  {
    question: "Do I need to wash or photograph every single shirt one by one first?",
    answer:
      "No! Please leave crisp black shirts unwashed (to avoid dry rot damage). Simply lay shirts out in groups of 5–10 for quick front photos and snap close-ups of any 3D Emblem or vintage band neck tags.",
  },
  {
    question: "How does shipping work for heavy 50+ shirt estate boxes?",
    answer:
      "If you are outside Indiana or Florida, we cover insured prepaid ground shipping labels for as many boxes as the collection takes — zero shipping cost out of pocket.",
  },
];

export default function SellEstateCollectionsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          {
            name: "Estate & Bulk Collections",
            path: "/sell-estate-collections",
          },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              20 to 100+ Shirt Estate &amp; Closet Cleanouts
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell an Entire Estate Collection of Vintage T-Shirts in One Deal
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Clearing out boxes of 1970s–1990s Harley-Davidson, rock, or tour
              tees from a family home? Get one fair lump-sum cash offer in under
              an hour &mdash; no sorting stress, no 60-day consignment waits,
              and free prepaid insured shipping or local pickup in IN &amp; FL.
            </p>
            <QuoteTriggerButton size="lg" className="bg-money hover:bg-money-light">
              Quote My Estate Collection
            </QuoteTriggerButton>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8">
              How Estate &amp; Bulk Lot Quotes Work
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {lotTiers.map((tier) => (
                <div
                  key={tier.name}
                  className="bg-cream rounded-2xl p-6 border border-navy/10"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{tier.name}</h3>
                  <p className="text-xl font-bold text-money mb-3">{tier.payout}</p>
                  <p className="text-navy/75 text-base leading-relaxed">{tier.notes}</p>
                </div>
              ))}
            </div>

            <div className="bg-navy/5 border border-navy/15 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-navy mb-1">
                  Before You Touch the Washing Machine
                </h3>
                <p className="text-navy/80">
                  Deadstock black shirts can tear in water if they have dry rot, and worn faded cotton already carries great value as-is.
                </p>
              </div>
              <Link
                href="/blog/how-to-sell-inherited-vintage-tshirt-estate-collection"
                className="text-money font-bold hover:underline whitespace-nowrap"
              >
                Read Full Estate Guide &rarr;
              </Link>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Estate &amp; Bulk Collection FAQ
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
              heading="Have 20, 50, or 100+ Vintage Shirts to Clear Out?"
              description="Send a couple quick group photos or complete our 2-minute form — we quote entire collections honestly with cash in hand or same-day payment."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
