import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InlineArticleCTA from "@/components/quiz/InlineArticleCTA";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";
import { BreadcrumbSchema, FaqSchema } from "@/components/seo/PageSchemas";

export const metadata: Metadata = {
  title: "Sell Vintage T-Shirts by Mail with Free Prepaid Shipping",
  description:
    "Live outside Indiana or Florida? Sell vintage 70s–90s Harley and concert tees anywhere in the US with our free prepaid, insured shipping labels and same-day payment.",
  alternates: {
    canonical: "/sell-vintage-shirts-by-mail",
  },
};

const mailSteps = [
  {
    step: "1",
    title: "Send Quick Shirt Details & Photos",
    description:
      "Complete our 2-minute quiz or text front + neck tag photos. You know our offer upfront before packing a single box.",
  },
  {
    step: "2",
    title: "Print Your Free Prepaid Label",
    description:
      "Once we agree on a price, we send a free, insured prepaid shipping label straight to your email — or mail a box/label if needed.",
  },
  {
    step: "3",
    title: "Fast Same-Day Payout Upon Delivery",
    description:
      "As soon as your box arrives and we verify authenticity/condition match your photos, we pay the same day via PayPal, Venmo, Zelle, or check.",
  },
];

const faqs = [
  {
    question: "Who pays for shipping when I sell vintage shirts by mail?",
    answer:
      "We do. Once you accept our quoted offer, we provide a free prepaid insured shipping label so selling by mail costs you zero dollars out of pocket.",
  },
  {
    question: "How fast do I get paid after mailing my shirts?",
    answer:
      "We send payment the same day your package arrives and we verify the shirts match the photos and descriptions — via PayPal, Venmo, Zelle, or mailed check.",
  },
  {
    question: "What if I live in Indiana or Florida?",
    answer:
      "Even better: our two brothers live in Indiana and Florida, so you can choose safe in-person cash pickup right at your home or a public meetup — or still use prepaid shipping if that's more convenient.",
  },
];

export default function SellVintageShirtsByMailPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          {
            name: "Sell Vintage Shirts by Mail",
            path: "/sell-vintage-shirts-by-mail",
          },
        ]}
      />
      <FaqSchema faqs={faqs} />
      <Header />

      <main className="min-h-screen bg-cream">
        <section className="bg-navy text-white py-16">
          <div className="container-wide text-center">
            <span className="inline-block px-4 py-1.5 bg-money text-white text-sm font-bold rounded-full mb-4">
              50-State Nationwide Prepaid Shipping
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
              Sell Vintage T-Shirts by Mail &mdash; Shipping Is On Us
            </h1>
            <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
              Live outside Indiana or Florida? We buy 1970s–1990s Harley-Davidson
              and concert tees in every US state with upfront quotes, free
              prepaid insured shipping labels, and same-day PayPal, Venmo,
              Zelle, or check payouts.
            </p>
            <QuoteTriggerButton size="lg" className="bg-money hover:bg-money-light">
              Start Nationwide Mail-In Quote
            </QuoteTriggerButton>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-wide max-w-5xl">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              3 Simple Steps to Sell by Mail
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {mailSteps.map((s) => (
                <div
                  key={s.step}
                  className="bg-cream rounded-2xl p-6 border border-navy/10"
                >
                  <div className="w-10 h-10 rounded-full bg-money text-white font-bold flex items-center justify-center mb-4">
                    {s.step}
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-navy/75 text-base leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="container-narrow">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8 text-center">
              Mail-In &amp; Pickup FAQ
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
              heading="Get Your Quote Before You Pack a Single Shirt"
              description="Zero upfront commitments, free prepaid shipping nationwide, or same-day local pickup in Indiana and Florida."
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
