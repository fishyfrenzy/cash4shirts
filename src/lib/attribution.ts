// UTM, AI referrer, and click-id capture. Captured once on landing and persisted
// in sessionStorage so it survives multi-step navigation, then attached to leads
// and conversion payloads.

const STORAGE_KEY = "c4s_attribution";

const TRACKED_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
  "gclid",
  "oppref",
  "__oppref",
] as const;

export type AttributionKey =
  | (typeof TRACKED_PARAMS)[number]
  | "referrer_domain"
  | "ai_source"
  | "landing_page";

export type Attribution = Partial<Record<AttributionKey, string>>;

const AI_REFERRER_MAP: Array<[RegExp, string]> = [
  [/chatgpt\.com|chat\.openai\.com/i, "ChatGPT"],
  [/perplexity\.ai/i, "Perplexity"],
  [/gemini\.google\.com/i, "Google Gemini"],
  [/claude\.ai/i, "Claude"],
  [/copilot\.microsoft\.com/i, "Microsoft Copilot"],
];

function detectAiSource(referrerHost: string, utmSource: string | null): string | undefined {
  for (const [pattern, label] of AI_REFERRER_MAP) {
    if (pattern.test(referrerHost) || (utmSource && pattern.test(utmSource))) {
      return label;
    }
  }
  if (utmSource && /openai/i.test(utmSource)) {
    return "ChatGPT";
  }
  return undefined;
}

// Reads the current URL params and document referrer, merging them into stored
// attribution. First-touch wins: existing values are not overwritten later.
export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const existing = getAttribution();
    let changed = false;

    for (const key of TRACKED_PARAMS) {
      const value = params.get(key);
      if (value && !existing[key]) {
        existing[key] = value;
        changed = true;
      }
    }

    if (!existing.landing_page) {
      existing.landing_page = window.location.pathname || "/";
      changed = true;
    }

    let refHost = "";
    if (document.referrer) {
      try {
        const parsed = new URL(document.referrer);
        if (parsed.hostname && !parsed.hostname.includes("cash4shirts.com")) {
          refHost = parsed.hostname.replace(/^www\./, "");
          if (!existing.referrer_domain) {
            existing.referrer_domain = refHost;
            changed = true;
          }
        }
      } catch {
        // Ignore malformed referrer URL
      }
    }

    const aiSource = detectAiSource(refHost, params.get("utm_source"));
    if (aiSource && !existing.ai_source) {
      existing.ai_source = aiSource;
      changed = true;
    }

    if (changed) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    }
  } catch {
    // sessionStorage can throw in private mode — attribution is best-effort.
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}
