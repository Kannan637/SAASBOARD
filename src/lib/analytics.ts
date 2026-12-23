"use client";

import { parseCookiePreferences, readCookiePreferences } from "@/lib/cookie-consent";

function isGaConfigured(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(process.env.NEXT_PUBLIC_GA_ID) &&
    parseCookiePreferences(readCookiePreferences())?.analytics === true
  );
}

function sendGAEvent(command: "event", name: string, parameters: Record<string, string | number>) {
  const gtag: unknown = Reflect.get(window, "gtag");
  if (typeof gtag === "function") gtag(command, name, parameters);
}

export const trackLead = (service?: string) => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "generate_lead", {
    service: service ?? "general_enquiry",
  });
};

export const trackPhoneClick = () => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "contact_click", { method: "phone" });
};

export const trackWhatsAppClick = () => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "contact_click", { method: "whatsapp" });
};

export const trackContactClick = (source?: string) => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "contact_click", {
    method: "contact_page",
    source: source ?? "general",
  });
};

export const trackChatOpen = (source?: string) => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "lead_chat_open", {
    source: source ?? "floating_launcher",
  });
};

export const trackChatStep = (stepId: string, stepIndex: number) => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "lead_chat_step", {
    step_id: stepId,
    step_number: stepIndex + 1,
  });
};

export const trackChatSubmit = (service?: string) => {
  if (!isGaConfigured()) return;
  sendGAEvent("event", "lead_chat_submit", {
    service: service ?? "general_enquiry",
  });
};
