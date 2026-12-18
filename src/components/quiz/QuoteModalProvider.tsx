"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";
import ValuationQuiz from "./ValuationQuiz";
import { trackEvent } from "@/lib/tracking";
import { ShirtType } from "@/types";

interface QuoteModalContextValue {
  openQuote: (presetType?: ShirtType) => void;
  closeQuote: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue>({
  openQuote: () => {},
  closeQuote: () => {},
});

const VALID_SHIRT_TYPES: ShirtType[] = [
  "harley",
  "classic_rock",
  "90s_band",
  "other",
];

function QuoteQueryWatcher({
  openQuote,
}: {
  openQuote: (presetType?: ShirtType) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const shouldOpen = searchParams.get("quote");
    if (shouldOpen === "1" || shouldOpen === "true") {
      const typeParam = searchParams.get("type") as ShirtType | null;
      const preset =
        typeParam && VALID_SHIRT_TYPES.includes(typeParam)
          ? typeParam
          : undefined;
      openQuote(preset);
    }
  }, [searchParams, openQuote]);

  return null;
}

export function QuoteModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetType, setPresetType] = useState<ShirtType | undefined>(
    undefined
  );

  const openQuote = useCallback((preset?: ShirtType) => {
    setPresetType(preset);
    setIsOpen(true);
    trackEvent("quote_modal_open", { preset_type: preset || "none" });
  }, []);

  const closeQuote = useCallback(() => {
    setIsOpen(false);
    setPresetType(undefined);
  }, []);

  return (
    <QuoteModalContext.Provider value={{ openQuote, closeQuote }}>
      <Suspense fallback={null}>
        <QuoteQueryWatcher openQuote={openQuote} />
      </Suspense>
      {children}
      <ValuationQuiz
        isOpen={isOpen}
        onClose={closeQuote}
        presetType={presetType}
      />
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}
