import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ValuationQuiz from "@/components/quiz/ValuationQuiz";
import { BreadcrumbSchema } from "@/components/seo/PageSchemas";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Get a Free Cash Offer | 2-Minute Vintage T-Shirt Quote",
  description:
    "Request a free, no-obligation cash quote for your 1970s–1990s Harley-Davidson, band, or vintage graphic tees. Local pickup in Indiana & Florida or free prepaid shipping nationwide.",
  alternates: {
    canonical: "/quote",
  },
};

export default function QuotePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Get a Quote", path: "/quote" },
        ]}
      />
      <Header />

      <main className="min-h-screen bg-white py-10 md:py-16">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-3">
              Get Your Free Cash Offer
            </h1>
            <p className="text-lg md:text-xl text-navy/75 leading-relaxed">
              Answer 3 quick questions about your shirts (optional photos)
              &mdash; a real vintage buyer replies with an offer, usually within
              an hour.
            </p>
          </div>

          <ValuationQuiz inline />

          <div className="max-w-2xl mx-auto mt-8 text-center text-navy/70 space-y-3">
            <p className="text-base">
              Prefer texting photos directly instead?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={`sms:${BUYER_PHONE_TEL}`}
                className="inline-flex items-center gap-2 text-money font-bold hover:underline"
              >
                <MessageSquare size={18} />
                Text {BUYER_PHONE_DISPLAY}
              </a>
              <span className="text-navy/30">&bull;</span>
              <a
                href={`tel:${BUYER_PHONE_TEL}`}
                className="inline-flex items-center gap-2 text-navy font-bold hover:underline"
              >
                <Phone size={18} />
                Call {BUYER_PHONE_DISPLAY}
              </a>
              <span className="text-navy/30">&bull;</span>
              <Link href="/pricing" className="text-navy/80 font-semibold hover:text-money">
                See What We Pay
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
