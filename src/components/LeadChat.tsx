"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import LeadLocationPicker from "./LeadLocationPicker";
import {
  CheckCircle2,
  Edit3,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import {
  CONSENT_NO,
  CONSENT_YES,
  OPEN_LEAD_CHAT_EVENT,
  type LeadAnswerKey,
  type LeadAnswers,
  type LeadChatStep,
  type OpenLeadChatOptions,
  clearDependentAnswers,
  getActiveSteps,
  getFirstUnansweredStep,
  resolvePlanPrefill,
} from "@/lib/lead-chat-config";
import {
  getLeadLocationUrl,
  leadLocationPinSchema,
  LEAD_NAME_DIGIT_ERROR,
  LEAD_NAME_DIGIT_PATTERN,
} from "@/lib/lead-validation";
import { trackChatOpen, trackChatStep, trackChatSubmit, trackLead } from "@/lib/analytics";
import { BUSINESS } from "@/lib/site";

const SESSION_STORAGE_KEY = "sash_lead_chat_v1";
const WHATSAPP_DIRECT_URL = "https://wa.me/919003009353";
const LEAD_CHAT_STATE_EVENT = "sash:lead-chat-state";

const CHAT_NOTIFICATION_CHIPS = [
  "Check fibre availability",
  "Free installation today",
  "Plans from ₹650/mo",
] as const;

type ChatPhase =
  | "asking"
  | "summary"
  | "submitting"
  | "success"
  | "error"
  | "declined";

interface PersistedChatState {
  answers: LeadAnswers;
  startedAt: number;
  phase: Exclude<ChatPhase, "submitting">;
}

function resolveQuestionText(step: LeadChatStep, answers: LeadAnswers): string {
  return typeof step.question === "function" ? step.question(answers) : step.question;
}

function resolveStepOptions(step: LeadChatStep, answers: LeadAnswers): readonly string[] {
  if (!step.options) return [];
  return typeof step.options === "function" ? step.options(answers) : step.options;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readPersistedState(): PersistedChatState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedChatState>;
    if (!parsed || typeof parsed !== "object" || !parsed.answers) return null;
    const needsNameCorrection =
      parsed.phase !== "success" &&
      parsed.phase !== "declined" &&
      LEAD_NAME_DIGIT_PATTERN.test(parsed.answers.name ?? "");
    return {
      answers: needsNameCorrection ? { ...parsed.answers, name: undefined } : parsed.answers,
      startedAt:
        typeof parsed.startedAt === "number" && Number.isFinite(parsed.startedAt)
          ? parsed.startedAt
          : Date.now(),
      phase:
        !needsNameCorrection &&
        (parsed.phase === "summary" ||
          parsed.phase === "success" ||
          parsed.phase === "error" ||
          parsed.phase === "declined")
          ? parsed.phase
          : "asking",
    };
  } catch {
    return null;
  }
}

function writePersistedState(state: PersistedChatState): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

function clearPersistedState(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export default function LeadChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [answers, setAnswers] = useState<LeadAnswers>(
    () => readPersistedState()?.answers ?? {}
  );
  const [startedAt, setStartedAt] = useState<number>(
    () => readPersistedState()?.startedAt ?? 0
  );
  const [phase, setPhase] = useState<ChatPhase>(
    () => readPersistedState()?.phase ?? "asking"
  );
  const [editingKey, setEditingKey] = useState<LeadAnswerKey | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const threadEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTrackedStepRef = useRef<string | null>(null);

  const inputId = useId();
  const errorId = useId();

  // Persist in-progress chat to sessionStorage (cleared on submit or decline)
  useEffect(() => {
    if (phase === "success" || phase === "declined") {
      clearPersistedState();
      return;
    }
    if (phase !== "submitting" && (Object.keys(answers).length > 0 || phase !== "asking")) {
      writePersistedState({ answers, startedAt, phase });
    }
  }, [answers, startedAt, phase]);

  const activeSteps = useMemo(() => getActiveSteps(answers), [answers]);

  const currentStep: LeadChatStep | null = useMemo(() => {
    if (phase !== "asking") return null;
    if (editingKey) {
      return activeSteps.find((s) => s.id === editingKey) ?? getFirstUnansweredStep(answers);
    }
    return getFirstUnansweredStep(answers);
  }, [phase, editingKey, activeSteps, answers]);

  const currentStepIndex = useMemo(() => {
    if (!currentStep) return activeSteps.length;
    const idx = activeSteps.findIndex((s) => s.id === currentStep.id);
    return idx >= 0 ? idx : 0;
  }, [currentStep, activeSteps]);

  const progressPct = useMemo(() => {
    if (phase === "summary" || phase === "submitting" || phase === "success") {
      return 100;
    }
    if (activeSteps.length === 0) return 0;
    const answeredCount = activeSteps.filter((s) => answers[s.id] !== undefined).length;
    return Math.min(96, Math.round((answeredCount / activeSteps.length) * 100));
  }, [phase, activeSteps, answers]);

  const triggerTyping = useCallback(() => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    if (getPrefersReducedMotion()) {
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      typingTimerRef.current = null;
    }, 450);
  }, []);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  // Track step reached analytics
  useEffect(() => {
    if (!isOpen || !currentStep) return;
    const key = `${currentStep.id}:${currentStepIndex}`;
    if (lastTrackedStepRef.current !== key) {
      lastTrackedStepRef.current = key;
      trackChatStep(currentStep.id, currentStepIndex);
    }
  }, [isOpen, currentStep, currentStepIndex]);

  // Auto-scroll message thread & focus text input when step changes
  useEffect(() => {
    if (!isOpen) return;
    threadEndRef.current?.scrollIntoView({
      behavior: getPrefersReducedMotion() ? "auto" : "smooth",
      block: "end",
    });
  }, [isOpen, answers, phase, isTyping, currentStep, submitError]);

  useEffect(() => {
    if (!isOpen || isTyping || !currentStep || currentStep.type === "choice" || currentStep.type === "map") return;
    const raf = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [isOpen, isTyping, currentStep]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const openWithOptions = useCallback(
    (opts?: OpenLeadChatOptions, source?: string) => {
      const prefill = resolvePlanPrefill(opts?.selectedPlan, opts?.customerType);
      const hasPrefill = Object.keys(prefill).length > 0;

      if (hasPrefill) {
        const base =
          phase === "success" || phase === "declined" ? {} : { ...answers };
        const merged: LeadAnswers = { ...base, ...prefill };
        const nextStep = getFirstUnansweredStep(merged);
        setAnswers(merged);
        if (phase === "success" || phase === "declined") {
          setStartedAt(Date.now());
        } else {
          setStartedAt((prev) => (prev > 0 ? prev : Date.now()));
        }
        setPhase(nextStep ? "asking" : "summary");
        setEditingKey(null);
      } else if (phase === "success" || phase === "declined") {
        setAnswers({});
        setStartedAt(Date.now());
        setPhase("asking");
        setEditingKey(null);
      } else {
        setStartedAt((prev) => (prev > 0 ? prev : Date.now()));
      }

      setInputError(null);
      setSubmitError(null);
      setIsOpen(true);
      triggerTyping();
      trackChatOpen(source ?? (opts?.selectedPlan ? `plan:${opts.selectedPlan}` : "cta"));
    },
    [answers, phase, triggerTyping]
  );

  // Broadcast open/closed state so launcher notification chips hide while chat is open
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent<{ isOpen: boolean }>(LEAD_CHAT_STATE_EVENT, {
        detail: { isOpen },
      })
    );
  }, [isOpen]);

  // Listen to LeadChat open events (floating launcher & chat CTA triggers)
  useEffect(() => {
    const handleOpenLeadChat = (event: Event) => {
      const detail = (event as CustomEvent<OpenLeadChatOptions>).detail;
      openWithOptions(detail, detail?.selectedPlan ? "plan_card" : "cta_button");
    };

    window.addEventListener(OPEN_LEAD_CHAT_EVENT, handleOpenLeadChat);
    return () => {
      window.removeEventListener(OPEN_LEAD_CHAT_EVENT, handleOpenLeadChat);
    };
  }, [openWithOptions]);

  const commitAnswer = useCallback(
    (step: LeadChatStep, rawValue: string) => {
      const value = step.normalize ? step.normalize(rawValue) : rawValue.trim();

      if (step.validate) {
        const validationError = step.validate(rawValue, answers);
        if (validationError) {
          setInputError(validationError);
          return;
        }
      }

      setInputError(null);
      setInputValue("");

      // Consent declined: save nothing, send nothing
      if (step.id === "consent" && value === CONSENT_NO) {
        clearPersistedState();
        setAnswers((prev) => ({ ...prev, consent: CONSENT_NO }));
        setEditingKey(null);
        setPhase("declined");
        triggerTyping();
        return;
      }

      const cleared = clearDependentAnswers(answers, step.id);
      const nextAnswers: LeadAnswers = { ...cleared, [step.id]: value };
      setAnswers(nextAnswers);

      // If we were editing a field from summary, check if any newly required dependent step is now unanswered
      if (editingKey) {
        const nextMissing = getFirstUnansweredStep(nextAnswers);
        if (nextMissing) {
          setEditingKey(nextMissing.id);
          setInputValue(nextAnswers[nextMissing.id] ?? "");
          setPhase("asking");
        } else {
          setEditingKey(null);
          setPhase("summary");
        }
        triggerTyping();
        return;
      }

      const nextStep = getFirstUnansweredStep(nextAnswers);
      if (!nextStep) {
        setPhase("summary");
      } else {
        setPhase("asking");
      }
      triggerTyping();
    },
    [answers, editingKey, triggerTyping]
  );

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentStep) return;
    commitAnswer(currentStep, inputValue);
  };

  const handleSkipOptional = () => {
    if (!currentStep || currentStep.required) return;
    commitAnswer(currentStep, "");
  };

  const handleEditField = (key: LeadAnswerKey) => {
    setEditingKey(key);
    setInputValue(answers[key] ?? "");
    setInputError(null);
    setSubmitError(null);
    setPhase("asking");
    triggerTyping();
  };

  const handleResetChat = () => {
    clearPersistedState();
    setAnswers({});
    setStartedAt(Date.now());
    setEditingKey(null);
    setInputValue("");
    setInputError(null);
    setSubmitError(null);
    setHoneypot("");
    setPhase("asking");
    lastTrackedStepRef.current = null;
    triggerTyping();
  };

  const handleSubmitLead = async () => {
    if (phase === "submitting") return;
    setPhase("submitting");
    setSubmitError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: answers.name ?? "",
          service: answers.service ?? "",
          city: answers.city ?? "",
          town: answers.town ?? "",
          plan: answers.plan ?? "",
          area: answers.area ?? "",
          locationPin: answers.locationPin || undefined,
          phone: answers.phone ?? "",
          email: answers.email ?? "",
          time: answers.time ?? "",
          notes: answers.notes ?? "",
          consent: answers.consent ?? "",
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
          website: honeypot,
          startedAt,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setSubmitError(
          data?.error ||
            "We could not save your enquiry right now. Please try again or call us."
        );
        setPhase("error");
        return;
      }

      clearPersistedState();
      trackChatSubmit(answers.service);
      trackLead(answers.service);
      setPhase("success");
    } catch {
      setSubmitError(
        "Network error while sending your enquiry. Your answers are safe — please try again."
      );
      setPhase("error");
    }
  };

  // Answered transcript items shown above the current prompt
  const transcriptSteps = useMemo(() => {
    return activeSteps.filter((step) => {
      if (editingKey && step.id === editingKey) return false;
      return answers[step.id] !== undefined;
    });
  }, [activeSteps, answers, editingKey]);

  const firstName = useMemo(() => {
    const trimmed = (answers.name ?? "").trim();
    return trimmed ? trimmed.split(/\s+/)[0] : "there";
  }, [answers.name]);

  // Summary rows for review card (all answered active steps including consent)
  const summaryRows = useMemo(() => activeSteps, [activeSteps]);

  const headerProgressText =
    phase === "summary" || phase === "submitting" || phase === "error"
      ? "Review & submit"
      : phase === "success"
        ? "Enquiry received"
        : phase === "declined"
          ? "No details saved"
          : `Question ${Math.min(currentStepIndex + 1, activeSteps.length)} of ${activeSteps.length}`;

  return (
    <>
      {/* Mobile-only Floating 5-Color Rotating Gradient Launcher above the bottom bar when chat is closed */}
      {!isOpen && (
        <div className="md:hidden fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom,0px))] right-3 z-45">
          <LeadChatLauncherButton
            size="mobile"
            onOpen={() => openWithOptions(undefined, "floating_launcher_mobile")}
          />
        </div>
      )}

      {/* Chat Backdrop (mobile bottom sheet scrim) */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-brand-navy/45 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Responsive Chat Panel: Mobile full-height bottom sheet / Desktop 400px bottom-right panel */}
      {isOpen && (
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="SASH Broadband availability assistant"
          className="fixed inset-x-0 bottom-0 z-50 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-brand-navy/15 bg-white text-brand-navy shadow-[0_24px_64px_rgba(1,13,59,0.28)] dark:border-white/15 dark:bg-neutral-950 dark:text-white md:inset-x-auto md:bottom-5 md:right-5 md:h-[min(640px,calc(100vh-2.5rem))] md:w-[404px] md:rounded-[28px]"
        >
          {/* Header */}
          <header className="shrink-0 bg-brand-navy px-4 pt-4 pb-3 text-white">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-2 py-1 shadow-xs">
                  <Image
                    src="/Logo/sashbroadband.png"
                    alt="SASH Broadband"
                    width={64}
                    height={30}
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-semibold leading-tight text-white">
                    Check availability in your area
                  </h2>
                  <p className="mt-0.5 text-[11px] font-medium text-white/75">
                    Mon to Sat, 9 AM to 6 PM
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close availability assistant"
                className="inline-flex size-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-white/80 hover:bg-white/12 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Slim Progress Bar & Step Counter */}
            <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white/80">
              <span>{headerProgressText}</span>
              <span className="font-mono tabular-nums">{progressPct}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Form progress"
              className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20"
            >
              <div
                className="h-full rounded-full bg-brand-red transition-[width] duration-300 ease-out motion-reduce:transition-none"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </header>

          {/* Hidden Honeypot Field (Spam Trap) */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`${inputId}-hp`}>Leave this field empty</label>
            <input
              id={`${inputId}-hp`}
              name="sash_hp_check"
              type="text"
              tabIndex={-1}
              autoComplete="new-password"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          {/* Scrollable Message Thread */}
          <div
            aria-live="polite"
            aria-relevant="additions text"
            className="flex-1 space-y-3 overflow-y-auto bg-[#F8F9FC] px-4 py-4 dark:bg-neutral-900/60"
          >
            {/* Completed Question + Answer Bubbles */}
            {transcriptSteps.map((step) => {
              const answerVal = answers[step.id];
              const displayAnswer =
                answerVal && answerVal.trim().length > 0
                  ? step.id === "locationPin" ? "Installation pin selected" : answerVal
                  : "Skipped";
              return (
                <div key={step.id} className="space-y-2">
                  {/* Bot Question Bubble */}
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-brand-navy/10 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-brand-navy shadow-2xs dark:border-white/10 dark:bg-neutral-900 dark:text-white">
                      {resolveQuestionText(step, answers)}
                    </div>
                  </div>
                  {/* Visitor Answer Bubble (Text Node Only) */}
                  <div className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-brand-navy px-3.5 py-2 text-sm font-medium text-white shadow-2xs">
                      {displayAnswer}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start" aria-label="Assistant is typing">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-brand-navy/10 bg-white px-4 py-3 shadow-2xs dark:border-white/10 dark:bg-neutral-900">
                  <span className="size-1.5 rounded-full bg-brand-navy/50 animate-bounce [animation-delay:0ms] dark:bg-white/60" />
                  <span className="size-1.5 rounded-full bg-brand-navy/50 animate-bounce [animation-delay:150ms] dark:bg-white/60" />
                  <span className="size-1.5 rounded-full bg-brand-navy/50 animate-bounce [animation-delay:300ms] dark:bg-white/60" />
                </div>
              </div>
            )}

            {/* Active Question Prompt */}
            {!isTyping && phase === "asking" && currentStep && (
              <div className="space-y-2.5">
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-brand-navy/10 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-brand-navy shadow-2xs dark:border-white/10 dark:bg-neutral-900 dark:text-white">
                    <p>{resolveQuestionText(currentStep, answers)}</p>
                    {currentStep.helperText && (
                      <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                        {currentStep.helperText}
                      </p>
                    )}
                  </div>
                </div>

                {currentStep.type === "map" && (
                  <LeadLocationPicker
                    city={answers.city}
                    initialPin={answers.locationPin}
                    onConfirm={(pin) => commitAnswer(currentStep, pin)}
                    onSkip={handleSkipOptional}
                  />
                )}

                {/* Quick-Reply Chips for Choice Steps */}
                {currentStep.type === "choice" && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {resolveStepOptions(currentStep, answers).map((option) => {
                      const isDecline =
                        currentStep.id === "consent" && option === CONSENT_NO;
                      const isConsentYes =
                        currentStep.id === "consent" && option === CONSENT_YES;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => commitAnswer(currentStep, option)}
                          className={`min-h-[44px] rounded-full px-4 py-2 text-left text-xs font-semibold transition-all duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer ${
                            isConsentYes
                              ? "bg-brand-red text-white hover:bg-brand-red-hover shadow-xs"
                              : isDecline
                                ? "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-white/20 dark:bg-neutral-800 dark:text-neutral-200"
                                : "border border-brand-navy/15 bg-white text-brand-navy hover:border-brand-red hover:bg-brand-red/5 hover:text-brand-red dark:border-white/15 dark:bg-neutral-900 dark:text-white dark:hover:border-brand-red"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Review Summary Card */}
            {!isTyping &&
              (phase === "summary" ||
                phase === "submitting" ||
                phase === "error" ||
                (phase === "asking" && !currentStep)) && (
                <div className="space-y-3">
                  <div className="flex justify-start">
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-brand-navy/10 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-brand-navy shadow-2xs dark:border-white/10 dark:bg-neutral-900 dark:text-white">
                      Please review your details below. Tap Edit on any row to change it, then tap Submit.
                    </div>
                  </div>

                  <div className="rounded-2xl border border-brand-navy/12 bg-white p-3.5 shadow-xs dark:border-white/15 dark:bg-neutral-900">
                    <dl className="divide-y divide-neutral-100 dark:divide-white/10">
                      {summaryRows.map((step) => {
                        const rawVal = answers[step.id];
                        const mapPin = step.id === "locationPin"
                          ? leadLocationPinSchema.safeParse(rawVal)
                          : null;
                        const displayVal =
                          rawVal && rawVal.trim().length > 0 ? rawVal : "Not provided";
                        return (
                          <div
                            key={step.id}
                            className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
                          >
                            <div className="min-w-0">
                              <dt className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                                {step.label}
                              </dt>
                              <dd className="mt-0.5 break-words text-xs font-semibold text-brand-navy dark:text-white">
                                {mapPin?.success ? (
                                  <a
                                    href={getLeadLocationUrl(mapPin.data)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline"
                                  >
                                    View installation pin
                                  </a>
                                ) : displayVal}
                              </dd>
                            </div>
                            <button
                              type="button"
                              disabled={phase === "submitting"}
                              onClick={() => handleEditField(step.id)}
                              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-semibold text-brand-red hover:bg-brand-red/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red disabled:opacity-50 cursor-pointer"
                            >
                              <Edit3 className="size-3.5" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                          </div>
                        );
                      })}
                    </dl>

                    {phase === "error" && submitError && (
                      <div
                        role="alert"
                        className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-200"
                      >
                        <p className="font-semibold">{submitError}</p>
                        <p className="mt-1">
                          You can also call us directly at {BUSINESS.phoneDisplay}.
                        </p>
                      </div>
                    )}

                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={phase === "submitting"}
                        onClick={handleSubmitLead}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-brand-red px-5 text-sm font-semibold text-white hover:bg-brand-red-hover disabled:opacity-60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red cursor-pointer"
                      >
                        {phase === "submitting"
                          ? "Sending..."
                          : phase === "error"
                            ? "Try again"
                            : "Submit"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

            {/* Consent Declined Screen */}
            {!isTyping && phase === "declined" && (
              <div className="space-y-3">
                <div className="flex justify-start">
                  <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-brand-navy/10 bg-white px-3.5 py-3 text-sm leading-relaxed text-brand-navy shadow-2xs dark:border-white/10 dark:bg-neutral-900 dark:text-white">
                    No problem at all — we haven&apos;t saved or sent any of your details. If you&apos;d like to check availability later, you can start a new chat or call us at {BUSINESS.phoneDisplay}.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleResetChat}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-navy/15 bg-white px-4 text-xs font-semibold text-brand-navy hover:border-brand-red hover:text-brand-red transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer dark:border-white/15 dark:bg-neutral-900 dark:text-white"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>Start a new chat</span>
                </button>
              </div>
            )}

            {/* Success Confirmation Screen */}
            {!isTyping && phase === "success" && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-emerald-200 bg-white p-4 shadow-xs dark:border-emerald-900/60 dark:bg-neutral-900">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5 text-sm leading-relaxed text-brand-navy dark:text-white">
                      <p className="font-semibold">
                        Thank you, {firstName}!
                      </p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300">
                        We&apos;ve received your enquiry and will check fibre feasibility for{" "}
                        {answers.area || "your area"} and call you during your preferred time.
                      </p>
                      <p className="text-xs font-semibold text-brand-navy dark:text-white">
                        Need immediate help? Call us at {BUSINESS.phoneDisplay}.
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <a
                      href={WHATSAPP_DIRECT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-semibold text-white hover:bg-[#20BD5A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                    >
                      Chat on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleResetChat}
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-brand-navy/15 bg-white px-4 text-xs font-semibold text-brand-navy hover:border-brand-red hover:text-brand-red transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer dark:border-white/15 dark:bg-neutral-800 dark:text-white"
                    >
                      <RotateCcw className="size-3.5" aria-hidden="true" />
                      <span>Start a new chat</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* Bottom Input Bar (Only rendered for text/tel/email steps) */}
          {phase === "asking" &&
            currentStep &&
            currentStep.type !== "choice" &&
            currentStep.type !== "map" &&
            !isTyping && (
              <form
                onSubmit={handleTextSubmit}
                noValidate
                className="shrink-0 border-t border-brand-navy/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-neutral-950"
              >
                <label
                  htmlFor={inputId}
                  className="mb-1.5 block text-xs font-semibold text-brand-navy dark:text-white"
                >
                  {currentStep.label}
                  {!currentStep.required && (
                    <span className="ml-1 font-normal text-neutral-500">
                      (optional)
                    </span>
                  )}
                </label>

                <div className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    id={inputId}
                    type={currentStep.type}
                    inputMode={currentStep.inputMode}
                    autoComplete={currentStep.autoComplete}
                    maxLength={currentStep.maxLength}
                    placeholder={currentStep.placeholder}
                    value={inputValue}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (currentStep.id === "name" && LEAD_NAME_DIGIT_PATTERN.test(value)) {
                        setInputError(LEAD_NAME_DIGIT_ERROR);
                        return;
                      }
                      setInputValue(value);
                      if (inputError) setInputError(null);
                    }}
                    aria-invalid={Boolean(inputError)}
                    aria-describedby={inputError ? errorId : undefined}
                    className="h-11 min-h-[44px] flex-1 rounded-full border border-brand-navy/20 bg-white px-4 text-sm text-brand-navy placeholder:text-neutral-400 focus:border-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-navy/20 dark:border-white/20 dark:bg-neutral-900 dark:text-white"
                  />

                  <button
                    type="submit"
                    aria-label="Send answer"
                    className="inline-flex size-11 min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full bg-brand-red text-white hover:bg-brand-red-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red cursor-pointer"
                  >
                    <Send className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {inputError && (
                  <p
                    id={errorId}
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-brand-red"
                  >
                    {inputError}
                  </p>
                )}

                {!currentStep.required && currentStep.optionalSkipLabel && (
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSkipOptional}
                      className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer dark:text-neutral-300 dark:hover:bg-white/10"
                    >
                      {currentStep.optionalSkipLabel}
                    </button>
                  </div>
                )}
              </form>
            )}
        </aside>
      )}
    </>
  );
}

/**
 * 5-color slowly rotating gradient launcher with transparent glass rim
 * and emerging notification chips, rendered right below WhatsApp on desktop
 * and above the quick bar on mobile.
 */
export function LeadChatLauncherButton({
  className = "",
  size = "desktop",
  onOpen,
}: {
  className?: string;
  size?: "desktop" | "mobile";
  onOpen?: () => void;
}) {
  const [chipIndex, setChipIndex] = useState(0);
  const [chipVisible, setChipVisible] = useState(false);
  const [chipDismissed, setChipDismissed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const onStateChange = (event: Event) => {
      const detail = (event as CustomEvent<{ isOpen: boolean }>).detail;
      setChatOpen(Boolean(detail?.isOpen));
    };
    window.addEventListener(LEAD_CHAT_STATE_EVENT, onStateChange);
    return () => {
      window.removeEventListener(LEAD_CHAT_STATE_EVENT, onStateChange);
    };
  }, []);

  useEffect(() => {
    if (chipDismissed || chatOpen) return;
    const showTimer = window.setTimeout(() => {
      setChipVisible(true);
    }, 2200);
    const cycleTimer = window.setInterval(() => {
      setChipIndex((prev) => (prev + 1) % CHAT_NOTIFICATION_CHIPS.length);
    }, 5200);
    return () => {
      window.clearTimeout(showTimer);
      window.clearInterval(cycleTimer);
    };
  }, [chipDismissed, chatOpen]);

  const handleOpen = () => {
    setChipVisible(false);
    if (onOpen) {
      onOpen();
      return;
    }
    window.dispatchEvent(
      new CustomEvent<OpenLeadChatOptions>(OPEN_LEAD_CHAT_EVENT, {
        detail: {},
      })
    );
  };

  const outerSize =
    size === "mobile"
      ? "h-[58px] w-[58px]"
      : "h-[62px] w-[62px] sm:h-[70px] sm:w-[70px]";
  const iconSize =
    size === "mobile" ? "size-5.5" : "size-6 sm:size-7";

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Emerging Notification Chip to the left of the chatbot button */}
      {chipVisible && !chipDismissed && !chatOpen && (
        <div
          key={chipIndex}
          className="sash-chat-chip-emerge absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 flex items-center rounded-full p-[3px] bg-white/35 dark:bg-white/15 backdrop-blur-md border border-white/55 dark:border-white/25 shadow-[0_8px_24px_rgba(1,13,59,0.18)]"
        >
          <div className="flex items-center gap-1 rounded-full bg-white/95 dark:bg-neutral-900/95 pl-3 pr-1.5 py-1.5 text-brand-navy dark:text-white">
            <button
              type="button"
              onClick={handleOpen}
              className="flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-tight hover:text-brand-red transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer"
            >
              <span className="relative flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>{CHAT_NOTIFICATION_CHIPS[chipIndex]}</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setChipDismissed(true);
              }}
              aria-label="Dismiss notification chip"
              className="ml-0.5 inline-flex size-5 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-brand-navy dark:hover:bg-white/10 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="size-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Transparent Glass Rim + 5-Color Slowly Rotating Gradient Orb */}
      <div
        className={`inline-flex ${outerSize} items-center justify-center rounded-full p-[4px] bg-white/30 dark:bg-white/15 backdrop-blur-md border border-white/55 dark:border-white/30 shadow-[0_8px_26px_rgba(1,13,59,0.28)] transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105 active:scale-95`}
      >
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open SASH Broadband availability assistant"
          title="Check availability"
          className="relative flex h-full w-full min-h-[44px] min-w-[44px] items-center justify-center overflow-hidden rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy cursor-pointer"
        >
          {/* Rotating 5-color pastel linear gradient layer */}
          <span
            aria-hidden="true"
            className="sash-chat-gradient-orb pointer-events-none absolute -inset-[35%]"
          />
          {/* Subtle inner glass sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.32)_0%,rgba(255,255,255,0)_58%)] ring-1 ring-inset ring-white/45"
          />
          <MessageSquare
            className={`relative z-10 ${iconSize} stroke-[2.2] drop-shadow-[0_1px_3px_rgba(1,13,59,0.28)]`}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

/**
 * Reusable client button for Server Components ("Check Availability" / CTA triggers)
 * to open LeadChat without converting parent pages into Client Components.
 */
export function LeadChatTriggerButton({
  className = "",
  options,
  children,
}: {
  className?: string;
  options?: OpenLeadChatOptions;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent<OpenLeadChatOptions>(OPEN_LEAD_CHAT_EVENT, {
            detail: options ?? {},
          })
        )
      }
      className={className}
    >
      {children}
    </button>
  );
}
