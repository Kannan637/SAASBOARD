"use client";

import React, { useState } from "react";
import {
  AppleReveal,
  AppleStagger,
  AppleStaggerItem,
} from "@/components/ui/apple-scroll";
import JsonLd from "@/components/seo/JsonLd";
import { ScrollTriggerTitle } from "@/components/ui/scroll-trigger-title";

export interface FaqItem {
  question: string;
  answer: string;
}

const getDefaultFaqs = (fibreSpeedGbps: number): FaqItem[] => [
  {
    question: "Is installation free?",
    answer:
      "Yes. Standard FTTH fibre installation and setup are completely free on your first SASH Broadband connection across our serviceable areas in Thiruvallur and Tamil Nadu.",
  },
  {
    question: "What speeds are available?",
    answer:
      `Our home broadband plans start at 50 Mbps (Personal Pack) and 100 Mbps (Family Pack), with high-speed fibre tiers scaling up to ${fibreSpeedGbps} Gbps depending on your requirements and location feasibility.`,
  },
  {
    question: "Is the data unlimited?",
    answer:
      "Yes. All SASH Broadband home and business plans come with truly unlimited monthly data and unlimited bandwidth—so you never have to worry about sudden speed throttling mid-month.",
  },
  {
    question: "Do you offer 24/7 support?",
    answer:
      "Yes. While our Jaya Nagar, Tiruvallur office counter is open Monday to Saturday from 9:00 AM to 6:00 PM, existing SASH Broadband customers receive 24/7 technical support for line and network assistance.",
  },
  {
    question: "How does the price lock work?",
    answer:
      "Your monthly plan tariff stays protected from price hikes for the duration of your plan's price-lock period: 1 year on the Personal Pack (₹650/month), 2 years on the Family Pack (₹799/month), and an unlimited price lock on the Corporate Pack (₹1,499/month).",
  },
  {
    question: "Do you provide leased lines?",
    answer:
      "Yes. We provide dedicated 1:1 symmetrical Internet Leased Lines (ILL), SME broadband, private multi-branch intranet solutions, and commercial CCTV surveillance for businesses across Tamil Nadu.",
  },
];

export const HOMEPAGE_FAQS = getDefaultFaqs(1);

export interface FaqProps {
  items?: FaqItem[];
  fibreSpeedGbps?: number;
  eyebrow?: string;
  heading?: string;
  description?: string;
}

export default function Faq({
  fibreSpeedGbps = 1,
  items = fibreSpeedGbps === 1 ? HOMEPAGE_FAQS : getDefaultFaqs(fibreSpeedGbps),
  eyebrow = "Common Questions",
  heading = "Frequently asked questions",
  description = "Everything you need to know about SASH Broadband plans, installation, and enterprise services in Tamil Nadu.",
}: FaqProps = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      data-apple-manual="true"
      aria-labelledby="faq-heading"
      className="bg-white text-brand-navy section-padding"
    >
      <JsonLd data={faqJsonLd} />
      <div className="container-sash">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
          {/* Left Side: Eyebrow badge, Title, and Description */}
          <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-28">
            <AppleReveal>
              <span className="eyebrow-label text-brand-red mb-3.5 inline-block">
                {eyebrow}
              </span>
              <ScrollTriggerTitle
                id="faq-heading"
                text={heading}
                className="text-brand-navy text-3xl sm:text-4xl lg:text-[42px] mb-4"
              />
              <p className="text-neutral-600 text-base sm:text-lg font-normal leading-relaxed max-w-md">
                {description}
              </p>
            </AppleReveal>
          </div>

          {/* Right Side: All the Dropdowns */}
          <div className="lg:col-span-7 w-full">
            <AppleStagger className="space-y-3.5 sm:space-y-4">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;

                return (
                  <AppleStaggerItem key={item.question}>
                    <div
                      className={`rounded-[20px] bg-white border overflow-hidden transition-colors duration-200 ${
                        isOpen
                          ? "border-brand-red/40 bg-neutral-50/50"
                          : "border-black/[0.08] hover:border-black/20"
                      }`}
                    >
                      <button
                        type="button"
                        id={`faq-question-${idx}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        onClick={() => handleToggle(idx)}
                        className={`w-full text-left cursor-pointer px-6 sm:px-7 py-5 flex items-center justify-between gap-4 font-semibold text-sm sm:text-base tracking-normal transition-colors min-h-[56px] ${
                          isOpen
                            ? "text-brand-red"
                            : "text-brand-navy hover:text-brand-red"
                        }`}
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? "bg-brand-red text-white"
                              : "bg-neutral-100 text-brand-navy"
                          }`}
                        >
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </button>

                      <div
                        id={`faq-answer-${idx}`}
                        role="region"
                        aria-labelledby={`faq-question-${idx}`}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-6 sm:px-7 pb-6 pt-1 text-neutral-600 text-sm sm:text-base font-normal leading-relaxed border-t border-neutral-100">
                            <p>{item.answer}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </AppleStaggerItem>
                );
              })}
            </AppleStagger>
          </div>
        </div>
      </div>
    </section>
  );
}
