import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRICING } from "@/lib/utils";
import QuoteTriggerButton from "@/components/quiz/QuoteTriggerButton";

const pricingRows = [
  {
    category: "Harley-Davidson (1970s)",
    range: `$${PRICING.harley["70s"][0]} – $${PRICING.harley["70s"][1]}+ / shirt`,
    notes: "Early winged logos, Made in USA Champion/Hanes tags, dealer prints",
  },
  {
    category: "Harley-Davidson (1980s)",
    range: `$${PRICING.harley["80s"][0]} – $${PRICING.harley["80s"][1]}+ / shirt`,
    notes: "3D Emblem & Holoubek tags, skulls, wolves & rally backs quote higher",
  },
  {
    category: "Harley-Davidson (1990s)",
    range: `$${PRICING.harley["90s"][0]} – $${PRICING.harley["90s"][1]}+ / shirt`,
    notes: "Early single-stitch & desirable city/state dealership back graphics",
  },
  {
    category: "Classic Rock & Metal (1970s)",
    range: `$${PRICING.classic_rock["70s"][0]} – $${PRICING.classic_rock["70s"][1]}+ / shirt`,
    notes: "Original tour dates, Screen Stars / Sportswear tags (rare grails higher)",
  },
  {
    category: "Classic Rock & Metal (1980s)",
    range: `$${PRICING.classic_rock["80s"][0]} – $${PRICING.classic_rock["80s"][1]}+ / shirt`,
    notes: "Metallica, Iron Maiden, AC/DC, Pink Floyd, Led Zeppelin, Ozzy, etc.",
  },
  {
    category: "90s Alt, Grunge, Metal & Rap",
    range: `$${PRICING["90s_band"].flat[0]} – $${PRICING["90s_band"].flat[1]}+ / shirt`,
    notes: "Nirvana, Soundgarden, Tool, Smashing Pumpkins, 90s hip-hop, Brockum/Giant tags",
  },
  {
    category: "Other Vintage Graphics (70s–90s)",
    range: `$${PRICING.other.flat[0]} – $${PRICING.other.flat[1]}+ / shirt`,
    notes: "Vintage sports, beer/promo, NASCAR, movie, cartoon, single-stitch",
  },
];

export default function PricingPreview() {
  return (
    <section id="pricing" className="section bg-cream">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">
            What We Pay for Vintage Tees
          </h2>
          <p className="text-xl text-navy/75 leading-relaxed">
            Typical direct cash buyout ranges per shirt &mdash; no waiting months
            on consignment, zero seller fees, and free prepaid shipping
            nationwide.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-navy/10 overflow-hidden max-w-5xl mx-auto">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="py-4 px-6 text-lg font-bold">Shirt Category</th>
                  <th className="py-4 px-6 text-lg font-bold">Typical Buyout Range</th>
                  <th className="py-4 px-6 text-lg font-bold">What Pushes Offers Higher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pricingRows.map((row) => (
                  <tr key={row.category} className="hover:bg-cream/60">
                    <td className="py-4 px-6 font-bold text-navy text-lg">
                      {row.category}
                    </td>
                    <td className="py-4 px-6 font-bold text-money text-lg whitespace-nowrap">
                      {row.range}
                    </td>
                    <td className="py-4 px-6 text-navy/75 text-base">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-cream/70 px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-base text-navy/75">
              Rare 3D Emblem Harley tees and 70s–90s tour grails are quoted
              individually above these starting ranges.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/pricing"
                className="text-money font-bold hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                Full Pricing Guide
                <ArrowRight size={18} />
              </Link>
              <QuoteTriggerButton size="sm" className="whitespace-nowrap">
                Get My Exact Offer
              </QuoteTriggerButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
