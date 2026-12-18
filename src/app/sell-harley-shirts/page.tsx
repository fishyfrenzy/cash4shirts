import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";

export const metadata: Metadata = {
  title: "Sell Vintage Harley-Davidson Shirts for Cash",
  description:
    "Sell 1970s–1990s vintage Harley-Davidson and 3D Emblem shirts directly for cash. Fast quotes, cash pickup in Indiana & Florida, and free prepaid shipping nationwide.",
  alternates: {
    canonical: "/sell-harley-shirts",
  },
};

const tagsWeLookFor = [
  {
    name: "3D Emblem / Holoubek (1970s–1993)",
    details:
      "Fort Worth, Texas studio tags and licensed H-D copyright graphics — eagles, skulls, wolves, 'Bad to the Bone', and rally art.",
    range: "Individual grail quotes above standard $20–$100+ baseline",
  },
  {
    name: "Hanes Beefy-T & Fifty-Fifty (Made in USA)",
    details:
      "Heavy 100% cotton or soft 50/50 dealer tees from Indiana, Florida, Sturgis, Daytona, and hometown dealerships.",
    range: "$20 – $100+ depending on era & back print",
  },
  {
    name: "Screen Stars, Champion Blue Bar & Sportswear",
    details:
      "Thin single-stitch 1970s and 1980s blanks with early wing logos, Number 1 graphics, and AMF-era Harley prints.",
    range: "$40 – $100+ per shirt",
  },
];

const faqs = [
  {
    question: "Which Harley-Davidson t-shirts are worth selling for cash?",
    answer:
      "Authentic 1970s, 1980s, and early 1990s single-stitch Harley-Davidson tees — especially 3D Emblem / Holoubek tags, Made in USA Hanes or Screen Stars blanks, and shirts with city/state dealership or Sturgis/Daytona back prints.",
  },
  {
    question: "Do you buy faded or lightly thrashed vintage Harley shirts?",
    answer:
      "Yes. Sun-faded charcoal black, soft broken-in cotton, cracked ink, and minor pinholes are normal on genuine 30-to-40-year-old biker tees and still carry real cash value.",
  },
  {
    question: "Do you buy modern 2000s or 2010s Harley dealer tees?",
    answer:
      "Usually not by themselves unless mixed inside a larger 1970s–1990s vintage lot. Modern tagless or imported 2000s+ dealer shirts generally resell for much less than pre-1994 single-stitch vintage.",
  },
];

export default function SellHarleyShirtsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Sell Harley Shirts", path: "/sell-harley-shirts" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              1970s–1990s Single-Stitch Specialists
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell Vintage Harley-Davidson T-Shirts for Cash
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Turn your 70s, 80s, and 90s Harley dealer, rally, and 3D Emblem
              tees into fast cash without managing eBay listings, VeRO rules, or
              buyer returns. Local pickup in Indiana &amp; Florida + free
              prepaid shipping nationwide.
            </p>
            <QuoteTriggerButton
              presetType="harley"
              size="lg"
              className="bg-money hover:bg-money-light"
            >
              Quote My Harley Shirts
            </QuoteTriggerButton>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8">
              What Tags &amp; Prints Bring Top Cash
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {tagsWeLookFor.map((tag) => (
                <div
                  key={tag.name}
                  className="bg-cream rounded-2xl p-6 border border-navy/10"
                >
                  <h3 className="text-xl font-bold text-navy mb-2">{tag.name}</h3>
                  <p className="text-navy/75 text-base mb-4 leading-relaxed">
                    {tag.details}
                  </p>
                  <p className="text-money font-bold text-base">{tag.range}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-cream/80 border border-navy/10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-navy mb-1">
                  Not sure if your Harley tag is 3D Emblem or Hanes?
                </h3>
                <p className="text-navy/75">
                  Read our tag breakdown or simply text a photo of the front graphic and neck tag — we ID it for free.
                </p>
              </div>
              <Link
                href="/blog/hanes-vs-3d-emblem-value-guide"
                className="text-money font-bold hover:underline whitespace-nowrap"
              >
                Hanes vs. 3D Emblem Guide &rarr;
              </Link>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Harley Shirt Seller FAQ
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
              presetType="harley"
              heading="Got 1 or 50+ Vintage Harley Shirts?"
              description="Start with Harley-Davidson pre-selected, optionally snap front & tag photos, and get a no-obligation cash quote within the hour."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
