import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";

export const metadata: Metadata = {
  title: "Sell Vintage Band & Concert T-Shirts for Cash",
  description:
    "Sell 1970s–1990s rock, metal, grunge, and hip-hop concert tees directly for cash. Single shirts to 50+ estate closets bought nationwide with prepaid shipping or IN/FL pickup.",
  alternates: {
    canonical: "/sell-band-shirts",
  },
};

const genresAndTags = [
  {
    title: "70s & 80s Classic Rock & Metal",
    examples:
      "Metallica, Iron Maiden, Led Zeppelin, Pink Floyd, Black Sabbath, AC/DC, Rolling Stones, Ozzy Osbourne, Guns N' Roses.",
    payout: "Typical starting range: $40 – $100+ (rare tours quote higher)",
  },
  {
    title: "90s Alt, Grunge & Industrial",
    examples:
      "Nirvana, Soundgarden, Pearl Jam, Alice in Chains, Smashing Pumpkins, Tool, Nine Inch Nails, Rage Against the Machine.",
    payout: "Typical starting range: $40 – $250+",
  },
  {
    title: "Tags & Tour Details Collectors Hunt",
    examples:
      "Screen Stars, Sportswear, Brockum, Giant, Tennessee River, Anvil (Made in USA), city/date tour backs, Pushead art.",
    payout: "Tour dates on back often pay 2x–3x blank backs",
  },
];

const faqs = [
  {
    question: "How is Cash 4 Shirts different from eBay, Depop, or consignment?",
    answer:
      "eBay and Depop require photographing, measuring, pricing, paying 10–14% platform fees, waiting weeks or months, and handling buyer returns. Consignment can tie shirts up for 60+ days. Cash 4 Shirts gives you a single clear offer within an hour and pays immediately.",
  },
  {
    question: "Do you buy old concert shirts with holes, frayed collars, or fading?",
    answer:
      "Yes! Genuine 1970s–1990s metal, rock, and grunge tees often look better with honest wash wear, thin cotton, and small pinholes. Never throw out faded tees before letting us take a look.",
  },
  {
    question: "Should I wash an inherited box of old black rock shirts first?",
    answer:
      "No — especially if any black shirt still feels crisp or unworn. Deadstock black cotton from the 80s and 90s can suffer from acidic dry rot and tear in water. Keep them dry and unwashed until we inspect photos.",
  },
];

export default function SellBandShirtsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Sell Band & Concert Shirts", path: "/sell-band-shirts" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              70s–90s Concert &amp; Tour Tee Buyers
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell Vintage Band &amp; Concert T-Shirts for Cash
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Clearing out old tour merch or an estate closet of rock, metal,
              grunge, and hip-hop tees? Skip months of individual eBay listings
              and get one fast, fair direct buyout offer.
            </p>
            <QuoteTriggerButton
              presetType="classic_rock"
              size="lg"
              className="bg-money hover:bg-money-light"
            >
              Quote My Concert Shirts
            </QuoteTriggerButton>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8">
              What Band &amp; Concert Tees We Buy
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {genresAndTags.map((item) => (
                <div
                  key={item.title}
                  className="bg-cream rounded-2xl p-6 border border-navy/10"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-navy/75 text-base mb-4 leading-relaxed">
                    {item.examples}
                  </p>
                  <p className="text-money font-bold text-base">{item.payout}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-cream/80 border border-navy/10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-navy mb-1">
                  Want exact payout expectations for rock &amp; 90s tees?
                </h3>
                <p className="text-navy/75">
                  Read our band tee valuation breakdown or check estate lot buyout tiers.
                </p>
              </div>
              <Link
                href="/blog/vintage-band-concert-tshirt-value-guide"
                className="text-money font-bold hover:underline whitespace-nowrap"
              >
                Band Tee Value Guide &rarr;
              </Link>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Concert &amp; Band Shirt FAQ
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
              presetType="classic_rock"
              heading="Turn Your Old Concert Tees Into Cash Today"
              description="Whether you have 3 Metallica tour shirts or 60 boxes from a lifetime of shows, send a quick quote — zero listing fees, zero shipping costs."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
