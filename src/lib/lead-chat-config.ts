import { BROADBAND_PLANS } from "@/components/Home/Pricing";
import {
  CITY_OPTIONS,
  CONSENT_NO,
  CONSENT_OPTIONS,
  CONSENT_YES,
  LEAD_NAME_DIGIT_ERROR,
  LEAD_NAME_DIGIT_PATTERN,
  SERVICE_OPTIONS,
  TIME_OPTIONS,
  formatIndianMobile,
  leadLocationPinSchema,
  normalizeIndianMobile,
} from "./lead-validation";

export type LeadAnswerKey =
  | "name"
  | "service"
  | "city"
  | "town"
  | "plan"
  | "area"
  | "locationPin"
  | "phone"
  | "email"
  | "time"
  | "notes"
  | "consent";

export type LeadAnswers = Partial<Record<LeadAnswerKey, string>>;

export type LeadStepInputType = "text" | "tel" | "email" | "choice" | "map";

export interface LeadChatStep {
  id: LeadAnswerKey;
  label: string;
  question: string | ((answers: LeadAnswers) => string);
  helperText?: string;
  type: LeadStepInputType;
  required: boolean;
  optionalSkipLabel?: string;
  placeholder?: string;
  inputMode?: "text" | "tel" | "email";
  autoComplete?: string;
  maxLength?: number;
  options?: readonly string[] | ((answers: LeadAnswers) => readonly string[]);
  when?: (answers: LeadAnswers) => boolean;
  /** Keys whose changes must clear this step's stored answer */
  dependsOn?: LeadAnswerKey[];
  validate?: (value: string, answers: LeadAnswers) => string | null;
  normalize?: (value: string) => string;
}

/**
 * Derive Home & Business plan choice labels directly from BROADBAND_PLANS
 * so plan names and prices stay in sync with the pricing section.
 */
function buildPlanOptions(service: string | undefined): readonly string[] {
  const personal = BROADBAND_PLANS.find((p) => p.id === "personal-pack");
  const family = BROADBAND_PLANS.find((p) => p.id === "family-pack");
  const corporate = BROADBAND_PLANS.find((p) => p.id === "corporate-pack");

  if (service === "Home broadband") {
    return [
      personal
        ? `Personal, ${personal.speed}, ${personal.price}`
        : "Personal, 50 Mbps, ₹650",
      family
        ? `Family, ${family.speed}, ${family.price}`
        : "Family, 100 Mbps, ₹799",
      "Not sure yet",
    ];
  }

  if (service === "Business internet (SME)") {
    return [
      corporate
        ? `Corporate, custom speed, from ${corporate.price}`
        : "Corporate, custom speed, from ₹1,499",
      "Not sure yet",
    ];
  }

  return [];
}

/**
 * Maps a plan name from Pricing.tsx (e.g. "Personal Pack", "Family Pack", "Corporate Pack")
 * to the corresponding prefilled service + plan answers.
 */
export function resolvePlanPrefill(selectedPlan?: string, customerType?: "home" | "company"): LeadAnswers {
  if (!selectedPlan && !customerType) return {};
  const lower = (selectedPlan ?? "").toLowerCase();

  if (lower.includes("personal")) {
    const homeOptions = buildPlanOptions("Home broadband");
    return { service: "Home broadband", plan: homeOptions[0] };
  }
  if (lower.includes("family")) {
    const homeOptions = buildPlanOptions("Home broadband");
    return { service: "Home broadband", plan: homeOptions[1] };
  }
  if (lower.includes("corporate")) {
    const bizOptions = buildPlanOptions("Business internet (SME)");
    return { service: "Business internet (SME)", plan: bizOptions[0] };
  }
  if (lower.includes("leased")) {
    return { service: "Leased line" };
  }
  if (lower.includes("cctv") || lower.includes("surveillance")) {
    return { service: "CCTV surveillance" };
  }
  if (lower.includes("intranet") || lower.includes("multi-branch")) {
    return { service: "Multi-branch network (intranet)" };
  }
  if (customerType === "company" || lower.includes("sme") || lower.includes("business")) {
    return { service: "Business internet (SME)" };
  }
  if (customerType === "home" || lower.includes("home") || lower.includes("broadband")) {
    return { service: "Home broadband" };
  }
  return {};
}

export const LEAD_CHAT_STEPS: readonly LeadChatStep[] = [
  {
    id: "name",
    label: "Name",
    question:
      "Hi, I'm the SASH Broadband assistant. I'll check coverage and ask a technician to call you. What's your name?",
    type: "text",
    required: true,
    placeholder: "Enter your full name",
    inputMode: "text",
    autoComplete: "name",
    maxLength: 120,
    validate: (value) => {
      if (LEAD_NAME_DIGIT_PATTERN.test(value)) return LEAD_NAME_DIGIT_ERROR;
      return value.trim().length < 2
        ? "Please enter your name (at least 2 characters)."
        : null;
    },
    normalize: (value) => value.trim(),
  },
  {
    id: "service",
    label: "Service",
    question: (answers) =>
      answers.name
        ? `Thanks, ${answers.name.split(/\s+/)[0]}! Which service are you looking for?`
        : "Which service are you looking for?",
    type: "choice",
    required: true,
    options: SERVICE_OPTIONS,
  },
  {
    id: "city",
    label: "City",
    question: "Which city or town is the installation in?",
    type: "choice",
    required: true,
    options: CITY_OPTIONS,
  },
  {
    id: "town",
    label: "Town",
    question: "Please type your town name.",
    type: "text",
    required: true,
    placeholder: "e.g., Avadi, Poonamallee, Hosur",
    inputMode: "text",
    autoComplete: "address-level2",
    maxLength: 120,
    when: (answers) => answers.city === "Other town",
    dependsOn: ["city"],
    validate: (value) =>
      value.trim().length < 2 ? "Please enter your town name." : null,
    normalize: (value) => value.trim(),
  },
  {
    id: "plan",
    label: "Plan",
    question: "Which plan are you interested in?",
    helperText: "Prices are per month, taxes extra, free installation.",
    type: "choice",
    required: true,
    options: (answers) => buildPlanOptions(answers.service),
    when: (answers) =>
      answers.service === "Home broadband" ||
      answers.service === "Business internet (SME)",
    dependsOn: ["service"],
  },
  {
    id: "area",
    label: "Area or pincode",
    question:
      "What is your locality or pincode? We'll use this for the fibre feasibility check.",
    type: "text",
    required: true,
    placeholder: "e.g., Jaya Nagar, 602001",
    inputMode: "text",
    autoComplete: "postal-code",
    maxLength: 120,
    validate: (value) =>
      value.trim().length < 3
        ? "Enter your locality or pincode (at least 3 characters)."
        : null,
    normalize: (value) => value.trim(),
  },
  {
    id: "locationPin",
    label: "Installation location",
    question: "Would you like to pin your installation location? This is optional.",
    type: "map",
    required: false,
    dependsOn: ["city", "town", "area"],
    validate: (value) =>
      !value || leadLocationPinSchema.safeParse(value).success
        ? null
        : "Select a location on the map, or skip this step.",
  },
  {
    id: "phone",
    label: "Mobile",
    question: "What is your 10-digit Indian mobile number?",
    type: "tel",
    required: true,
    placeholder: "e.g., 98765 43210",
    inputMode: "tel",
    autoComplete: "tel",
    maxLength: 24,
    validate: (value) =>
      normalizeIndianMobile(value) === null
        ? "Enter a 10 digit Indian mobile number."
        : null,
    normalize: (value) => formatIndianMobile(value),
  },
  {
    id: "email",
    label: "Email",
    question: "Would you like to share an email address? (Optional)",
    type: "email",
    required: false,
    optionalSkipLabel: "Skip",
    placeholder: "name@example.com",
    inputMode: "email",
    autoComplete: "email",
    maxLength: 120,
    validate: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return null;
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
        ? null
        : "Enter a valid email address, or tap Skip.";
    },
    normalize: (value) => value.trim(),
  },
  {
    id: "time",
    label: "Best time to call",
    question: "When is the best time for our technician to call you?",
    type: "choice",
    required: true,
    options: TIME_OPTIONS,
  },
  {
    id: "notes",
    label: "Notes",
    question:
      "Any extra details? (Number of users, office size, cameras, or questions — optional)",
    type: "text",
    required: false,
    optionalSkipLabel: "Skip",
    placeholder: "e.g., 4 users, 2nd floor apartment, 4 CCTV cameras",
    inputMode: "text",
    maxLength: 500,
    validate: (value) =>
      value.trim().length > 500 ? "Keep notes under 500 characters." : null,
    normalize: (value) => value.trim(),
  },
  {
    id: "consent",
    label: "Consent",
    question:
      "May SASH Broadband save your details and contact you about this enquiry?",
    type: "choice",
    required: true,
    options: CONSENT_OPTIONS,
  },
];

export { CONSENT_NO, CONSENT_YES };

/**
 * Returns the active ordered steps given the current answers.
 */
export function getActiveSteps(answers: LeadAnswers): LeadChatStep[] {
  return LEAD_CHAT_STEPS.filter((step) => !step.when || step.when(answers));
}

/**
 * Clears any dependent answers whenever a parent answer changes
 * (for example, changing Service clears Plan; changing City clears Town).
 */
export function clearDependentAnswers(
  answers: LeadAnswers,
  changedKey: LeadAnswerKey
): LeadAnswers {
  const next: LeadAnswers = { ...answers };
  for (const step of LEAD_CHAT_STEPS) {
    if (step.dependsOn?.includes(changedKey)) {
      delete next[step.id];
    }
  }
  return next;
}

/**
 * Returns the first unanswered active step (or null if all active steps are answered).
 */
export function getFirstUnansweredStep(
  answers: LeadAnswers
): LeadChatStep | null {
  const active = getActiveSteps(answers);
  for (const step of active) {
    const val = answers[step.id];
    if (val === undefined) {
      return step;
    }
  }
  return null;
}

export interface OpenLeadChatOptions {
  selectedPlan?: string;
  customerType?: "home" | "company";
  service?: string;
}

export const OPEN_LEAD_CHAT_EVENT = "sash:open-lead-chat";

export function openLeadChat(options?: OpenLeadChatOptions): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<OpenLeadChatOptions>(OPEN_LEAD_CHAT_EVENT, {
      detail: options ?? {},
    })
  );
}
