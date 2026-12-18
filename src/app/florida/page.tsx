import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageSquare } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Sell Vintage Harley & Concert Shirts in Florida for Cash",
  description:
    "Sell 1970s–1990s Harley-Davidson, Daytona Bike Week, 3D Emblem, and vintage band t-shirts locally across Florida. Fast cash pickups or free prepaid shipping.",
  alternates: {
    canonical: "/florida",
  },
};

const floridaRegions = [
  "Central Florida & Bike Week Corridor (Daytona Beach, Orlando, Lakeland, Kissimmee)",
  "Tampa Bay & Gulf Coast (Tampa, St. Petersburg, Clearwater, Sarasota, Fort Myers)",
  "South Florida (Fort Lauderdale, West Palm Beach, Boca Raton, Miami)",
  "North Florida (Jacksonville, Gainesville, Tallahassee, Pensacola)",
];

const faqs = [
  {
    question: "Where can I sell vintage Harley-Davidson shirts locally in Florida?",
    answer:
      "Cash 4 Shirts has a brother based right in Florida who travels for safe local cash pickups (or provides instant PayPal/Venmo/Zelle on the spot) for authentic 1970s–1990s Harley-Davidson, Daytona Bike Week, and concert t-shirts.",
  },
  {
    question: "Do you pay cash in person in Florida or only by shipping?",
    answer:
      "Both! You can choose safe local in-person pickup with physical cash (or instant Zelle/Venmo/PayPal right there), or use a free prepaid insured shipping label if you'd rather drop a box at the post office.",
  },
  {
    question: "Are old Daytona Bike Week and Florida Harley dealer shirts valuable?",
    answer:
      "Yes — 1970s, 1980s, and early 1990s Daytona Bike Week, Bruce Rossmeyer, and Florida dealership back-print tees on 3D Emblem, Hanes Beefy-T, and Screen Stars single-stitch tags are strongly sought after by collectors.",
  },
];

export default function FloridaPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Florida Local Pickup", path: "/florida" },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              <MapPin size={16} />
              Local Florida Harley &amp; Vintage Tee Buyers
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell Vintage Harley &amp; Concert T-Shirts in Florida for Cash
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Clearing out old Daytona Bike Week shirts, 1980s 3D Emblem Harleys,
              or concert closets anywhere in Florida? We meet locally across
              Florida for cash buyouts &mdash; plus free prepaid shipping
              statewide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <QuoteTriggerButton
                presetType="harley"
                size="lg"
                className="bg-money hover:bg-money-light"
              >
                Get Florida Cash Quote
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
                Florida Coverage &amp; What We Buy
              </h2>
              <p className="text-lg text-navy/75 mb-6 leading-relaxed">
                Florida closets, garages, and estate cleanouts hold some of the
                best 1970s–1990s Harley rally shirts in the country. Even soft
                sun-faded black cotton or minor pinholes carry real cash value.
              </p>
              <ul className="space-y-3">
                {floridaRegions.map((region) => (
                  <li key={region} className="flex items-start gap-3 text-lg text-navy/85">
                    <MapPin size={20} className="text-money flex-shrink-0 mt-1" />
                    <span>{region}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cream rounded-2xl p-6 md:p-8 border border-navy/10">
              <h3 className="text-2xl font-serif font-bold text-navy mb-4">
                Top Florida Vintage Finds We Quote Highest
              </h3>
              <ul className="space-y-3 text-navy/80 text-base leading-relaxed">
                <li>
                  <strong className="text-navy">Daytona Bike Week &amp; Florida Dealers:</strong>{" "}
                  1980s–early 90s single-stitch Bike Week, Carl&apos;s Speed Shop,
                  and Florida dealership back prints.
                </li>
                <li>
                  <strong className="text-navy">3D Emblem &amp; Holoubek Harleys:</strong>{" "}
                  Skulls, wolves, eagles, and chrome biker art on thin 50/50 or
                  Hanes USA blanks.
                </li>
                <li>
                  <strong className="text-navy">1970s–1990s Band &amp; Rock Tees:</strong>{" "}
                  Tour shirts from Florida amphitheater and stadium stops plus
                  classic rock, metal, and grunge.
                </li>
              </ul>
              <div className="mt-6 pt-5 border-t border-navy/10">
                <Link href="/pricing" className="text-money font-bold hover:underline">
                  Check Published Per-Shirt Buyout Ranges &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Florida Seller FAQ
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
              heading="Have Vintage Harley or Band Tees in Florida?"
              description="Fill out the 2-minute quote form with Florida selected — or text photos directly for a same-day cash offer."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
