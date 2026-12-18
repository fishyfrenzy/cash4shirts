"use client";

import Button from "@/components/ui/Button";
import { useQuoteModal } from "./QuoteModalProvider";
import { ShirtType } from "@/types";
import { ArrowRight } from "lucide-react";

interface QuoteTriggerButtonProps {
  children: React.ReactNode;
  presetType?: ShirtType;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  onClickOverride?: () => void;
}

/** Client CTA button that opens the global quote modal with an optional shirt preset. */
export default function QuoteTriggerButton({
  children,
  presetType,
  variant = "primary",
  size = "lg",
  className = "",
  showArrow = true,
  onClickOverride,
}: QuoteTriggerButtonProps) {
  const { openQuote } = useQuoteModal();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => {
        if (onClickOverride) {
          onClickOverride();
        } else {
          openQuote(presetType);
        }
      }}
    >
      {children}
      {showArrow && <ArrowRight className="ml-2" size={size === "sm" ? 18 : 22} />}
    </Button>
  );
}
