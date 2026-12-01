import React from "react";
import Testimonials3 from "@/components/ui/testimonials-3";

export default function Testimonial() {
  return (
    <div className="[&_.eyebrow-label]:text-brand-red-hover [&_button[aria-pressed]]:min-h-6 [&_button[aria-pressed]]:min-w-6 [&_button[aria-pressed]]:justify-center [&_button[aria-label^='Share']]:min-h-6 [&_button[aria-label^='Share']]:min-w-6 [&_button[aria-label^='Share']]:justify-center [&_[role='tablist']]:gap-2.5 [&_[role='tab']]:relative [&_[role='tab']]:after:content-[''] [&_[role='tab']]:after:absolute [&_[role='tab']]:after:-inset-2">
      <Testimonials3
        eyebrow="GOOGLE REVIEWS"
        heading="100+ Tamil Nadu Enterprises & Homes"
        description="Real 5-star Google reviews from families and enterprises across Chennai, Thiruvallur, Kancheepuram, and Tamil Nadu."
      />
    </div>
  );
}
