"use client";

import { MessageSquare } from "lucide-react";
import QuoteTriggerButton from "./QuoteTriggerButton";
import { BUYER_PHONE_DISPLAY, BUYER_PHONE_TEL } from "@/lib/config";
import { ShirtType } from "@/types";

interface InlineArticleCTAProps {
  presetType?: ShirtType;
  heading?: string;
  description?: string;
}

/** Contextual conversion block embedded in blog guides and AEO landing pages. */
export default function InlineArticleCTA({
  presetType,
  heading = "Want a Fast Cash Offer on Shirts Like These?",
  description = "Send a few details and optional photos in under 2 minutes. We pay cash in person in Indiana & Florida and provide free prepaid shipping nationwide.",
}: InlineArticleCTAProps) {
  return (
    <div className="my-10 bg-navy text-white rounded-2xl p-6 md:p-8 shadow-md">
      <div className="max-w-2xl">
        <span className="inline-block px-3 py-1 bg-money text-white text-xs font-bold uppercase tracking-wider rounded-full mb-3">
          Free 2-Minute Valuation
        </span>
        <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white">
          {heading}
        </h3>
        <p className="text-lg text-white/80 mb-6 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <QuoteTriggerButton
            presetType={presetType}
            size="md"
            className="bg-money hover:bg-money-light text-white"
          >
            Get My Free Cash Offer
          </QuoteTriggerButton>
          <a
            href={`sms:${BUYER_PHONE_TEL}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 border-white/80 text-white font-bold hover:bg-white hover:text-navy transition-colors no-underline"
          >
            <MessageSquare size={20} />
            Text Photos: {BUYER_PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  );
}
