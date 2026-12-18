"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, BadgeCheck } from "lucide-react";
import { SHIRTS_COUNT, SINCE_YEAR, FB_PAGE_URL } from "@/lib/config";

export default function LocalFace() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-wide">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Founder photo (cropped chest-up via aspect + focal point) */}
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/founders.jpg"
              alt="The two brothers behind Cash4Shirts, in vintage Harley-Davidson tees"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_12%]"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy mb-4">
              Real People. <span className="text-money">Fair Prices.</span>
            </h2>

            {/* Authority + Facebook verification (CLAUDE.md §8) */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-lg font-semibold text-navy bg-gold/15 px-4 py-2 rounded-full">
                Bought over {SHIRTS_COUNT} shirts from original owners since {SINCE_YEAR}
              </span>
              <a
                href={FB_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full font-semibold no-underline hover:bg-blue-100 transition-colors"
              >
                <BadgeCheck size={20} />
                Verified on Facebook
              </a>
            </div>

            <p className="text-xl text-navy/80 mb-6 leading-relaxed">
              We&apos;re two brothers with a massive personal collection of vintage
              Harley-Davidson and concert tees. Split between{" "}
              <strong className="text-navy">Indiana</strong> and{" "}
              <strong className="text-navy">Florida</strong>, we meet sellers in
              person for cash pickups locally and buy collections{" "}
              <strong className="text-navy">nationwide</strong> via free
              prepaid insured shipping. No lowball offers, no middleman games
              &mdash; just a fair cash price from guys who actually love this
              stuff.
            </p>

            {/* Location Badges */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/indianapolis"
                className="flex items-center gap-2 bg-navy/5 hover:bg-navy/10 px-4 py-2 rounded-full transition-colors no-underline"
              >
                <MapPin size={20} className="text-money" />
                <span className="text-lg font-medium text-navy">
                  Indiana (Local Pickup)
                </span>
              </Link>
              <Link
                href="/florida"
                className="flex items-center gap-2 bg-navy/5 hover:bg-navy/10 px-4 py-2 rounded-full transition-colors no-underline"
              >
                <MapPin size={20} className="text-money" />
                <span className="text-lg font-medium text-navy">
                  Florida (Local Pickup)
                </span>
              </Link>
              <Link
                href="/sell-vintage-shirts-by-mail"
                className="flex items-center gap-2 bg-money/10 hover:bg-money/20 px-4 py-2 rounded-full transition-colors no-underline"
              >
                <MapPin size={20} className="text-money" />
                <span className="text-lg font-medium text-navy">
                  Nationwide (Prepaid Shipping)
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
