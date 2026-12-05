"use client";

import { sendGAEvent } from "@next/third-parties/google";

function isGaConfigured(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(process.env.NEXT_PUBLIC_GA_ID)
  );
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
