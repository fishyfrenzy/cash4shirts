"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqSchema } from "@/components/seo/PageSchemas";

const faqs = [
  {
    question: "What types of t-shirts do you buy?",
    answer:
      "We specialize in authentic vintage Harley-Davidson t-shirts from the 1970s–1990s, classic rock, metal, grunge, and rap concert tees from that era, and other vintage single-stitch graphic tees. We generally do not buy modern 2000s or newer reprints.",
  },
  {
    question: "How much is my 80s Harley-Davidson shirt worth?",
    answer:
      "Typical direct cash buyouts for authentic 1980s Harley-Davidson shirts start around $20–$50 per shirt, 1970s pieces often run $40–$100+, and rare 3D Emblem or Holoubek tags, dealer back prints, and Sturgis/Daytona designs quote even higher individually.",
  },
  {
    question: "Do you buy vintage shirts outside Indiana and Florida?",
    answer:
      "Yes. While we are two brothers based in Indiana and Florida for local in-person cash pickups, we buy authentic 1970s–1990s shirts from sellers anywhere in the United States using free prepaid, insured shipping labels.",
  },
  {
    question: "Do you buy shirts with holes, stains, or heavy fading?",
    answer:
      "Yes! Natural sun fading, soft worn-in cotton, cracked prints, and minor pinholes are very normal for 30-to-40-year-old shirts and are still valuable. Do not wash crisp, unworn black shirts before showing us photos in case of dry rot.",
  },
  {
    question: "Is selling shirts for cash legitimate?",
    answer:
      "Yes — and it is smart to check. We have bought over 5,000 shirts from original owners since 2019 with verified reviews on Facebook. You deal directly with a real buyer, see our published price ranges upfront, and skip the 13%+ marketplace fees and return risk of eBay or Depop.",
  },
  {
    question: "What is 'Single-Stitch' and why does it matter?",
    answer:
      "Single-stitch refers to one clean horizontal row of stitching along the sleeve and bottom hem, standard on US-made t-shirts from the 1970s through the early 1990s before double-stitching became common around 1994.",
  },
  {
    question: "What is 'Dry Rot' and how do I test for it?",
    answer:
      "Dry rot is an acidic breakdown of cotton fibers caused by moisture and sulfur-based black dyes in stored deadstock tees. Before washing any stiff, unworn vintage black shirt, gently pinch and tug a small spot along the bottom hem — healthy cotton stretches slightly, while dry-rotted fabric tears easily like paper.",
  },
  {
    question: "How do I get paid locally vs. by mail?",
    answer:
      "In Indiana and Florida, we come to you for safe local pickup and pay physical cash on the spot (or PayPal, Venmo, Zelle, or check if you prefer). Nationwide by mail, we send a free prepaid shipping label and pay the same day we receive and verify your shirts.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-navy/70">
            Everything you need to know about selling your vintage tees.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <span className="text-xl font-semibold text-navy">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-money flex-shrink-0 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-200 ${openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
              >
                <p className="px-6 pb-5 text-lg text-navy/70 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <FaqSchema faqs={faqs} />
    </section>
  );
}
