"use client";

import {
  ArrowRight,
  DollarSign,
  Clock,
  Shield,
  Star,
  MessageSquare,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useQuoteModal } from "@/components/quiz/QuoteModalProvider";
import {
  BUYER_PHONE_DISPLAY,
  BUYER_PHONE_TEL,
  FB_PAGE_URL,
} from "@/lib/config";

interface HeroProps {
  onStartQuiz?: () => void;
}

export default function Hero({ onStartQuiz }: HeroProps) {
  const { openQuote } = useQuoteModal();

  const handleStart = () => {
    if (onStartQuiz) {
      onStartQuiz();
    } else {
      openQuote();
    }
  };

  return (
    <section className="bg-gradient-to-b from-cream to-white py-16 md:py-24">
      <div className="container-wide">
        <div className="max-w-3xl mx-auto text-center">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy mb-6 leading-tight">
            Turn Your Vintage T-Shirts Into{" "}
            <span className="text-money">Cash</span>.
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-navy/80 mb-8 leading-relaxed max-w-2xl mx-auto">
            Fast, fair buyouts for 1970s&ndash;1990s Harley-Davidson and band
            tees. Local cash pickup in Indiana &amp; Florida + free prepaid
            shipping nationwide.
          </p>

          {/* Primary CTA + Direct Text Option */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
            <Button
              size="lg"
              onClick={handleStart}
              className="w-full sm:w-auto"
            >
              Get Your Free Cash Offer
              <ArrowRight className="ml-2" size={24} />
            </Button>
            <a
              href={`sms:${BUYER_PHONE_TEL}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 text-lg font-bold text-navy bg-white border-2 border-navy/20 hover:border-money hover:text-money rounded-lg transition-colors no-underline"
            >
              <MessageSquare size={20} className="text-money" />
              Text Photos: {BUYER_PHONE_DISPLAY}
            </a>
          </div>

          {/* Reassurance microcopy */}
          <p className="text-base text-navy/60 mb-6">
            Free &middot; Takes 2 minutes &middot; No obligation
          </p>

          {/* Compact social proof under the CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 mb-8">
            <div className="flex items-center gap-1 text-gold">
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
            </div>
            <p className="text-base text-navy/70">
              <span className="font-semibold text-navy">4.9</span> from{" "}
              <a
                href={FB_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy underline decoration-money/40 hover:decoration-money"
              >
                real Facebook reviews
              </a>
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-navy/70 mb-4">
            <div className="flex items-center gap-2">
              <DollarSign size={24} className="text-money" />
              <span className="text-lg font-semibold">
                Cash Pickup or Free Prepaid Mail-In
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={24} className="text-money" />
              <span className="text-lg font-semibold">
                We Reply Within the Hour
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={24} className="text-money" />
              <span className="text-lg font-semibold">
                Safe &amp; Friendly Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
