"use client";

import { useState, useEffect, useRef } from "react";
import { X, ArrowLeft, RotateCcw } from "lucide-react";
import QuizStep from "./QuizStep";
import QuizResult from "./QuizResult";
import { QuizResponses, QuizStepConfig, ShirtType } from "@/types";
import { trackQuizStep } from "@/lib/tracking";

const quizSteps: QuizStepConfig[] = [
  {
    id: 1,
    question: "What type of shirts do you have?",
    note: "Select all that apply — you can combine Harley, band, and other vintage tees in one quote.",
    field: "shirtType",
    multiSelect: true,
    options: [
      {
        value: "harley",
        label: "Harley Davidson",
        description: "Vintage Harley dealer or biker tees",
      },
      {
        value: "classic_rock",
        label: "Classic Rock Shirts",
        description: "Led Zeppelin, Rolling Stones, etc.",
      },
      {
        value: "90s_band",
        label: "Alt/Metal/Indie Band Tees",
        description: "Grunge, metal, rock from the 90s",
      },
      {
        value: "other",
        label: "Other Vintage",
        description: "Sports, movies, ads, or other graphics",
      },
    ],
  },
  {
    id: 2,
    question: "What decade(s) are they from?",
    note: "We buy 1970s–1990s tees nationwide with free prepaid shipping & local pickup in IN and FL.",
    field: "decades",
    multiSelect: true,
    options: [
      {
        value: "70s",
        label: "1970s",
        description: "Rare and highly collectible",
      },
      {
        value: "80s",
        label: "1980s",
        description: "Classic vintage era",
      },
      {
        value: "90s",
        label: "1990s",
        description: "Sought-after modern vintage",
      },
    ],
  },
  {
    id: 3,
    question: "How many shirts do you have?",
    field: "volume",
    options: [
      {
        value: "10_or_less",
        label: "1–10 Shirts",
        description: "A small collection or single grails",
      },
      {
        value: "20_to_50",
        label: "11–50 Shirts",
        description: "A medium closet haul",
      },
      {
        value: "50_plus",
        label: "50+ Shirts",
        description: "A large or estate collection",
      },
    ],
  },
  // Condition step removed per request (was CLAUDE.md §13's "discuss before
  // changing" item — it's the biggest price driver/negotiating leverage, so
  // easy to re-add here if needed).
];

interface ValuationQuizProps {
  isOpen?: boolean;
  onClose?: () => void;
  inline?: boolean;
  presetType?: ShirtType;
}

export default function ValuationQuiz({
  isOpen = false,
  onClose,
  inline = false,
  presetType,
}: ValuationQuizProps) {
  const initialState = (preset?: ShirtType): Partial<QuizResponses> =>
    preset ? { shirtType: [preset] } : {};

  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState<Partial<QuizResponses>>(() =>
    initialState(presetType)
  );
  const [showResult, setShowResult] = useState(false);
  const quizRef = useRef<HTMLDivElement>(null);

  // Sync presetType when modal opens with a specific shirt category
  useEffect(() => {
    if (isOpen || inline) {
      setResponses((prev) =>
        prev.shirtType && prev.shirtType.length > 0
          ? prev
          : initialState(presetType)
      );
    }
  }, [isOpen, inline, presetType]);

  // Reset modal quiz when closed
  useEffect(() => {
    if (inline) return;
    if (!isOpen) {
      const timeout = setTimeout(() => {
        setCurrentStep(0);
        setResponses(initialState(presetType));
        setShowResult(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen, inline, presetType]);

  // Scroll to top on step change
  useEffect(() => {
    quizRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep, showResult]);

  // Prevent body scroll only when modal is open (not inline mode)
  useEffect(() => {
    if (inline) return;
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, inline]);

  const advanceStep = () => {
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleSelect = (field: keyof QuizResponses, value: string | string[]) => {
    const newResponses = { ...responses, [field]: value };
    setResponses(newResponses);
    trackQuizStep(currentStep + 1, { [field]: value });

    const currentStepConfig = quizSteps[currentStep];
    if (!currentStepConfig.multiSelect) {
      setTimeout(advanceStep, 300);
    }
  };

  const handleContinue = () => {
    advanceStep();
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
    } else if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setResponses(initialState(presetType));
    setShowResult(false);
  };

  if (!inline && !isOpen) return null;

  const currentQuizStep = quizSteps[currentStep];

  const quizContent = (
    <>
      <div className="sticky top-0 bg-cream border-b border-gray-200 px-4 py-3 md:px-6 md:py-4 flex items-center justify-between z-10 rounded-t-2xl">
        <div className="flex items-center gap-2 md:gap-4">
          {(currentStep > 0 || showResult) && (
            <button
              type="button"
              onClick={handleBack}
              className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Go back"
            >
              <ArrowLeft size={20} className="md:w-6 md:h-6 text-navy" />
            </button>
          )}
          <h2 className="text-lg md:text-xl font-serif font-bold text-navy">
            Get Your Cash Offer
          </h2>
        </div>

        {inline ? (
          (currentStep > 0 || showResult) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-navy/60 hover:text-navy px-2.5 py-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <RotateCcw size={16} />
              Start Over
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close"
          >
            <X size={20} className="md:w-6 md:h-6 text-navy" />
          </button>
        )}
      </div>

      <div className="p-4 md:p-8">
        {showResult ? (
          <QuizResult
            quizResponses={responses as QuizResponses}
            onReset={handleReset}
          />
        ) : (
          <QuizStep
            question={currentQuizStep.question}
            note={currentQuizStep.note}
            options={currentQuizStep.options}
            selectedValue={
              (responses[currentQuizStep.field] as string | string[] | undefined) ||
              (currentQuizStep.multiSelect ? [] : null)
            }
            onSelect={(value) => handleSelect(currentQuizStep.field, value)}
            stepNumber={currentStep + 1}
            totalSteps={quizSteps.length}
            multiSelect={currentQuizStep.multiSelect}
            onContinue={currentQuizStep.multiSelect ? handleContinue : undefined}
          />
        )}
      </div>
    </>
  );

  if (inline) {
    return (
      <div
        ref={quizRef}
        className="w-full max-w-2xl mx-auto bg-cream rounded-2xl shadow-lg border border-navy/10 overflow-visible"
      >
        {quizContent}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Quiz Modal - Full height on mobile for better UX */}
      <div
        ref={quizRef}
        className="relative w-full max-w-2xl h-[100dvh] md:h-auto md:max-h-[85vh] m-0 md:m-4 bg-cream md:rounded-2xl shadow-2xl overflow-y-auto"
      >
        {quizContent}
      </div>
    </div>
  );
}
