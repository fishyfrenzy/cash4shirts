import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageSquare } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sell Vintage T-Shirts in Indianapolis & Indiana for Cash",
  description:
    "Sell vintage 1970s–1990s Harley-Davidson and band t-shirts locally in Indianapolis, Broad Ripple, Carmel, and across Indiana for cash on the spot. Fast same-day pickup.",
  alternates: {
    canonical: "/indianapolis",
  },
};

const serviceAreas = [
  "Indianapolis (Downtown, Mass Ave, Fountain Square, Broad Ripple)",
  "Northside & Hamilton County (Carmel, Fishers, Westfield, Noblesville)",
  "South & West Suburbs (Greenwood, Avon, Brownsburg, Plainfield)",
  "Statewide Indiana (Bloomington, Lafayette, Fort Wayne, South Bend, Evansville)",
];

const faqs = [
  {
    question: "Why sell vintage Harley or band tees to Cash 4 Shirts instead of a mall resale shop in Indianapolis?",
    answer:
      "General buy-sell-trade mall chains price everyday modern clothing rather than collector single-stitch provenance. We specialize specifically in 1970s–1990s Harley-Davidson and concert tees (3D Emblem, Screen Stars, Brockum, Giant) and pay cash based on collector value.",
  },
  {
    question: "Do I have to drive my shirts anywhere in Indianapolis?",
    answer:
      "No. One of our local Indiana brothers (`(317)` area code) can meet right at your home or a safe public location around Central Indiana, sort through your pile with you, and pay physical cash on the spot.",
  },
  {
    question: "Do you buy large collections or estates outside Indianapolis?",
    answer:
      "Yes — for larger 20 to 100+ shirt collections anywhere in Indiana, we gladly drive out to inspect and pay cash in person, or send a free prepaid insured shipping label if that's easier.",
  },
];

export default function IndianapolisPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Indianapolis & Indiana", path: "/indianapolis" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              <MapPin size={16} />
              Local Indianapolis &amp; Indiana Cash Pickup
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell Vintage T-Shirts Locally in Indianapolis &amp; Indiana
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Based locally with a <strong className="text-white">(317)</strong>{" "}
              phone line, we buy authentic 1970s–1990s Harley-Davidson, rock,
              metal, and grunge tees across Indianapolis and Indiana &mdash;
              driving to you for safe, cash-on-the-spot pickups.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteTriggerButton size="lg" className="bg-money hover:bg-money-light">
                Get Local Cash Offer
              </QuoteTriggerButton>
              <a
                href={`sms:${BUYER_PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg border-2 border-white text-white font-bold hover:bg-white hover:text-navy transition-colors no-underline"
              >
                <MessageSquare size={20} />
                Text Photos: {BUYER_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl font-serif font-bold text-navy mb-4">
                Where We Meet Sellers Around Indiana
              </h2>
              <p className="text-lg text-navy/75 mb-6 leading-relaxed">
                Skip packing boxes, paying 13%+ eBay fees, or getting generic
                offers from mall chains. Whether you have 5 vintage Harley
                dealership tees from Indianapolis or an inherited 80-shirt rock
                closet, we bring cash straight to you.
              </p>
              <ul className="space-y-3">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-lg text-navy/85">
                    <MapPin size={20} className="text-money flex-shrink-0 mt-1" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cream rounded-2xl p-6 md:p-8 border border-navy/10">
              <h3 className="text-2xl font-serif font-bold text-navy mb-4">
                What Brings the Highest Cash Offers Locally
              </h3>
              <ul className="space-y-3 text-navy/80 text-base leading-relaxed">
                <li>
                  <strong className="text-navy">Vintage Harley-Davidson:</strong>{" "}
                  Indiana &amp; Midwest dealer back prints,{" "}
                  <Link href="/blog/hanes-vs-3d-emblem-value-guide" className="text-money font-semibold hover:underline">
                    3D Emblem / Holoubek tags
                  </Link>
                  , and 1970s–early 1990s rally tees.
                </li>
                <li>
                  <strong className="text-navy">Concert &amp; Tour Tees:</strong>{" "}
                  70s–90s rock, metal, punk, and grunge shirts (Deer Creek /
                  Market Square Arena era tour shirts, Screen Stars, Brockum, Giant).
                </li>
                <li>
                  <strong className="text-navy">Indiana Racing &amp; Sports:</strong>{" "}
                  Single-stitch 1970s–1990s Indy 500, college, and promotional graphics.
                </li>
              </ul>
              <div className="mt-6 pt-5 border-t border-navy/10 flex flex-wrap gap-4 items-center">
                <Link href="/pricing" className="text-money font-bold hover:underline">
                  View Cash Buyout Price Ranges &rarr;
                </Link>
                <a
                  href={`tel:${BUYER_PHONE_TEL}`}
                  className="inline-flex items-center gap-1.5 text-navy font-semibold hover:text-money no-underline"
                >
                  <Phone size={16} />
                  Call {BUYER_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Indianapolis Local Pickup FAQ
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
              heading="In Indianapolis or Nearby in Indiana?"
              description="Get an estimate in 2 minutes, pick Indiana as your state, and schedule a quick cash pickup at your convenience."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
