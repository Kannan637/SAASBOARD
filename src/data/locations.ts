import type { FaqItem } from "@/components/Home/Faq";

export interface LocationPageData {
  slug: string;
  cityName: string;
  shortLabel: string;
  isStatewide?: boolean;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1Prefix: string;
  h1Highlight: string;
  heroSubtitle: string;
  pricingHeading: string;
  pricingSubtitle: string;
  availabilityNote: string;
  ctaHeading: string;
  ctaSubtitle: string;
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export const TAMIL_NADU_LOCATIONS: LocationPageData[] = [
  {
    slug: "broadband-tamil-nadu",
    cityName: "Tamil Nadu",
    shortLabel: "Tamil Nadu",
    isStatewide: true,
    metaTitle: "Broadband in Tamil Nadu — Unlimited Fiber Plans & Connection",
    metaDescription:
      "Explore high-speed FTTH fiber broadband plans across Tamil Nadu with SASH Broadband. Unlimited data, free installation, and home & business connectivity enquiries.",
    eyebrow: "STATEWIDE FIBER BROADBAND ENQUIRIES",
    h1Prefix: "High-Speed Fiber Broadband",
    h1Highlight: "in Tamil Nadu",
    heroSubtitle:
      "Unlimited FTTH home broadband, SME internet, and 1:1 leased lines across Tamil Nadu. Head office in Tiruvallur — check broadband service availability in your area.",
    pricingHeading: "Broadband plans across Tamil Nadu",
    pricingSubtitle:
      "Transparent monthly fiber tariffs starting at ₹650/month with unlimited data, free installation, and price-lock protection. Contact us to verify feasibility at your address.",
    availabilityNote:
      "SASH Broadband operates from its head office in Jaya Nagar, Tiruvallur, and handles broadband and enterprise fiber service enquiries across serviceable corridors in Tamil Nadu.",
    ctaHeading: "Check Broadband Availability Across Tamil Nadu",
    ctaSubtitle:
      "Share your address and PIN code via our official contact page or WhatsApp to confirm FTTH fiber or business internet availability at your location.",
    faqs: [
      {
        question: "How do I check SASH Broadband availability in Tamil Nadu?",
        answer:
          "Submit your street address and PIN code on our official Contact page or message us on WhatsApp at +91 90030 09353. Our team checks optical feasibility and confirms available plans for your location.",
      },
      {
        question: "What broadband plans are offered across Tamil Nadu?",
        answer:
          "Plans include Personal Pack (50 Mbps at ₹650/month), Family Pack (100 Mbps at ₹799/month), and Corporate Pack (starting at ₹1,499/month), along with 1:1 dedicated leased lines and SME internet subject to feasibility.",
      },
      {
        question: "Is installation free for a new fiber broadband connection?",
        answer:
          "Yes, standard FTTH fiber installation is free on your first SASH Broadband connection in serviceable areas, with unlimited monthly data and no hidden FUP throttling.",
      },
      {
        question: "Where is SASH Broadband's head office located?",
        answer:
          "Our registered head office is located at 184/12b, Jaya Nagar, Tiruvallur, Tamil Nadu 602001. Customers across Tamil Nadu can reach us by phone, WhatsApp, or our official Contact page.",
      },
    ],
    relatedSlugs: [
      "broadband-tiruvallur",
      "broadband-chennai",
      "broadband-coimbatore",
      "broadband-madurai",
      "broadband-trichy",
    ],
  },
  {
    slug: "broadband-tiruvallur",
    cityName: "Tiruvallur",
    shortLabel: "Tiruvallur",
    metaTitle: "Broadband in Tiruvallur — Fiber Plans & New Connection",
    metaDescription:
      "Get unlimited FTTH fiber broadband in Tiruvallur from SASH Broadband (Head Office: Jaya Nagar, Tiruvallur 602001). Plans from ₹650/month with free installation.",
    eyebrow: "HEAD OFFICE & NOC • TIRUVALLUR",
    h1Prefix: "High-Speed Fiber Broadband",
    h1Highlight: "in Tiruvallur",
    heroSubtitle:
      "Direct FTTH optical fiber broadband, SME internet, and 1:1 leased lines served from our Jaya Nagar, Tiruvallur head office — unlimited data and free installation.",
    pricingHeading: "Broadband plans in Tiruvallur",
    pricingSubtitle:
      "Unlimited FTTH fiber plans starting at ₹650/month with free setup and price-lock protection for homes and businesses in Tiruvallur.",
    availabilityNote:
      "SASH Broadband's registered head office and Network Operations Centre (NOC) are located at 184/12b, Jaya Nagar, Tiruvallur 602001, serving homes, shops, and commercial premises across Tiruvallur.",
    ctaHeading: "Book a New Fiber Connection in Tiruvallur",
    ctaSubtitle:
      "Visit our Jaya Nagar, Tiruvallur office or contact our team on WhatsApp or phone for a quick doorstep optical feasibility check.",
    faqs: [
      {
        question: "Where is SASH Broadband located in Tiruvallur?",
        answer:
          "Our registered head office is at 184/12b, Jaya Nagar, Tiruvallur, Tamil Nadu 602001, open Monday to Saturday from 9:00 AM to 6:00 PM, with 24/7 technical support for active customers.",
      },
      {
        question: "What broadband speeds are available in Tiruvallur?",
        answer:
          "Home users in Tiruvallur can choose 50 Mbps (Personal Pack at ₹650/month) or 100 Mbps (Family Pack at ₹799/month), with higher fiber tiers and 1:1 enterprise leased lines available based on site feasibility.",
      },
      {
        question: "Are there installation charges for Tiruvallur home broadband?",
        answer:
          "Standard FTTH installation is free on your first SASH Broadband connection in serviceable Tiruvallur localities, with unlimited monthly data.",
      },
      {
        question: "Do you provide business internet and CCTV in Tiruvallur?",
        answer:
          "Yes. In addition to home FTTH broadband, we provide SME business broadband, dedicated 1:1 leased lines, multi-branch intranet, and HD IP CCTV installations.",
      },
    ],
    relatedSlugs: [
      "broadband-tamil-nadu",
      "broadband-chennai",
      "broadband-vellore",
      "broadband-coimbatore",
    ],
  },
  {
    slug: "broadband-chennai",
    cityName: "Chennai",
    shortLabel: "Chennai",
    metaTitle: "Broadband in Chennai — Check Fiber Availability & Plans",
    metaDescription:
      "Check fiber broadband availability in Chennai with SASH Broadband. Explore unlimited home WiFi plans, SME internet & leased lines. Enquire via Contact or WhatsApp.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • CHENNAI",
    h1Prefix: "Fiber Broadband Services",
    h1Highlight: "in Chennai",
    heroSubtitle:
      "Check fiber broadband availability in Chennai for home WiFi, remote work, and commercial offices. Unlimited data plans starting at ₹650/month — enquire with our team today.",
    pricingHeading: "Explore broadband plans in Chennai",
    pricingSubtitle:
      "Review our standard fiber broadband tariffs for homes and businesses. Availability in specific Chennai neighbourhoods is confirmed upon address feasibility check.",
    availabilityNote:
      "SASH Broadband is headquartered in Tiruvallur, Tamil Nadu, and accepts residential and commercial fiber broadband availability enquiries for serviceable areas in and around Chennai.",
    ctaHeading: "Check Broadband Availability in Chennai",
    ctaSubtitle:
      "Share your Chennai locality and PIN code on our official Contact page or WhatsApp to check fiber feasibility for your home or office.",
    faqs: [
      {
        question: "How can I check SASH Broadband availability in Chennai?",
        answer:
          "Contact SASH Broadband via our official Contact page or WhatsApp (+91 90030 09353) with your Chennai locality and PIN code. Our engineering team will confirm whether optical fiber is feasible at your address.",
      },
      {
        question: "What home broadband plans can I enquire about in Chennai?",
        answer:
          "You can enquire about our Personal Pack (50 Mbps at ₹650/month), Family Pack (100 Mbps at ₹799/month), or Corporate Pack (starting at ₹1,499/month), all with unlimited data and price-lock options.",
      },
      {
        question: "Are business leased lines available for Chennai enquiries?",
        answer:
          "Yes. Businesses in and around Chennai can submit a feasibility enquiry for 1:1 dedicated Internet Leased Lines, SME business internet, or multi-site intranet connectivity.",
      },
      {
        question: "Where should Chennai customers contact SASH Broadband?",
        answer:
          "All enquiries are handled directly through our official Contact page (/contact), phone (+91 90030 09353), or WhatsApp from our Tiruvallur head office.",
      },
    ],
    relatedSlugs: [
      "broadband-tiruvallur",
      "broadband-tamil-nadu",
      "broadband-vellore",
      "broadband-coimbatore",
    ],
  },
  {
    slug: "broadband-coimbatore",
    cityName: "Coimbatore",
    shortLabel: "Coimbatore",
    metaTitle: "Broadband in Coimbatore — Fiber Plans & Service Enquiries",
    metaDescription:
      "Explore fiber broadband services in Coimbatore with SASH Broadband. Check availability for unlimited home WiFi, SME internet, and business leased line enquiries.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • COIMBATORE",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Coimbatore",
    heroSubtitle:
      "Explore unlimited fiber broadband plans and business internet options for Coimbatore homes, IT professionals, and industrial units. Contact SASH Broadband to check area feasibility.",
    pricingHeading: "Explore broadband plans in Coimbatore",
    pricingSubtitle:
      "Simple monthly plans with unlimited data and price-lock protection. Submit your Coimbatore address to verify fiber availability.",
    availabilityNote:
      "SASH Broadband operates from its Tiruvallur, Tamil Nadu head office and welcomes residential and commercial broadband availability enquiries from customers in Coimbatore.",
    ctaHeading: "Check Broadband Availability in Coimbatore",
    ctaSubtitle:
      "Reach out via our official Contact page or WhatsApp with your Coimbatore PIN code to verify home fiber or business connectivity options.",
    faqs: [
      {
        question: "How do I check broadband availability in Coimbatore?",
        answer:
          "Use our official Contact page or WhatsApp (+91 90030 09353) to send your Coimbatore address and PIN code. Our team will verify service feasibility and follow up with plan options.",
      },
      {
        question: "Which broadband plan is suitable for work-from-home in Coimbatore?",
        answer:
          "For single users or light streaming, the 50 Mbps Personal Pack (₹650/month) works well; for multi-device households, 4K streaming, and video conferencing, the 100 Mbps Family Pack (₹799/month) is recommended.",
      },
      {
        question: "Can Coimbatore businesses enquire about SME internet or leased lines?",
        answer:
          "Yes. Offices, manufacturing units, and commercial teams in Coimbatore can enquire about our Corporate Pack, SME Business Internet, or 1:1 Dedicated Leased Lines via our Contact page.",
      },
      {
        question: "Does SASH Broadband have unlimited data on home plans?",
        answer:
          "Yes. All SASH Broadband home and business plans include unlimited monthly data without sudden mid-month FUP caps.",
      },
    ],
    relatedSlugs: [
      "broadband-tiruppur",
      "broadband-erode",
      "broadband-salem",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-tiruppur",
    cityName: "Tiruppur",
    shortLabel: "Tiruppur",
    metaTitle: "Broadband in Tiruppur — Explore Fiber Plans & Availability",
    metaDescription:
      "Explore fiber broadband plans in Tiruppur with SASH Broadband. Check availability for unlimited home WiFi, textile & SME office internet via Contact or WhatsApp.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • TIRUPPUR",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Tiruppur",
    heroSubtitle:
      "Explore broadband plans in Tiruppur for residential WiFi, export offices, and SME workspaces. Unlimited data and transparent tariffs — contact SASH Broadband for service enquiries.",
    pricingHeading: "Explore broadband plans in Tiruppur",
    pricingSubtitle:
      "Unlimited fiber broadband tariffs for homes and commercial teams. Confirm availability at your Tiruppur address via our official Contact page.",
    availabilityNote:
      "Operated from our Tiruvallur head office, SASH Broadband handles broadband availability and business internet enquiries for customers across Tiruppur and Tamil Nadu.",
    ctaHeading: "Check Broadband Availability in Tiruppur",
    ctaSubtitle:
      "Send your Tiruppur location and PIN code via our official Contact page or WhatsApp to check home fiber or commercial connectivity feasibility.",
    faqs: [
      {
        question: "How can I enquire about a new broadband connection in Tiruppur?",
        answer:
          "Submit your Tiruppur street address and mobile number on our official Contact page or message us on WhatsApp (+91 90030 09353) to check service availability.",
      },
      {
        question: "What plans are available for Tiruppur homes and small offices?",
        answer:
          "Our standard plans include Personal Pack (50 Mbps at ₹650/month), Family Pack (100 Mbps at ₹799/month), and Corporate Pack (starting at ₹1,499/month), subject to address feasibility.",
      },
      {
        question: "Do you support multi-branch connectivity for Tiruppur garment and commercial units?",
        answer:
          "Yes. Businesses needing inter-office connectivity between factories, warehouses, and head offices can enquire about our Intranet and 1:1 Leased Line solutions.",
      },
      {
        question: "Is there any data limit on SASH Broadband plans?",
        answer:
          "No. SASH Broadband plans provide truly unlimited monthly data and symmetrical fiber speeds where serviceable.",
      },
    ],
    relatedSlugs: [
      "broadband-coimbatore",
      "broadband-erode",
      "broadband-salem",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-erode",
    cityName: "Erode",
    shortLabel: "Erode",
    metaTitle: "Broadband in Erode — Fiber Internet Plans & Enquiries",
    metaDescription:
      "Check fiber broadband availability in Erode with SASH Broadband. Explore unlimited home WiFi plans from ₹650/month and SME business internet enquiries.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • ERODE",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Erode",
    heroSubtitle:
      "Explore reliable fiber broadband plans and business connectivity options in Erode. Unlimited data, transparent monthly billing, and quick feasibility enquiries.",
    pricingHeading: "Explore broadband plans in Erode",
    pricingSubtitle:
      "Compare our 50 Mbps, 100 Mbps, and business fiber tariffs. Contact SASH Broadband to check service availability in your Erode neighbourhood.",
    availabilityNote:
      "SASH Broadband serves enquiries across Tamil Nadu from its Tiruvallur head office. Contact us with your Erode address to confirm fiber service availability.",
    ctaHeading: "Check Broadband Availability in Erode",
    ctaSubtitle:
      "Message us on WhatsApp or use our official Contact page to verify fiber broadband availability for your home or commercial premise in Erode.",
    faqs: [
      {
        question: "How do I check if SASH Broadband is available in my Erode area?",
        answer:
          "Share your exact Erode locality and PIN code through our Contact page or WhatsApp (+91 90030 09353). Our team will check feasibility and confirm installation options.",
      },
      {
        question: "What are the monthly broadband plan prices?",
        answer:
          "Home fiber plans start at ₹650/month for 50 Mbps (Personal Pack) and ₹799/month for 100 Mbps (Family Pack), with business plans starting at ₹1,499/month.",
      },
      {
        question: "Is installation free on a new broadband connection?",
        answer:
          "Standard FTTH installation is free on your first SASH Broadband connection in serviceable locations.",
      },
      {
        question: "Can shops and commercial offices in Erode enquire for business WiFi?",
        answer:
          "Yes. Retail shops, clinics, and offices in Erode can enquire about SME Business Internet, Corporate Pack, or dedicated leased lines via our Contact page.",
      },
    ],
    relatedSlugs: [
      "broadband-tiruppur",
      "broadband-salem",
      "broadband-coimbatore",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-salem",
    cityName: "Salem",
    shortLabel: "Salem",
    metaTitle: "Broadband in Salem — Unlimited Fiber Plans & Availability",
    metaDescription:
      "Check fiber broadband availability in Salem with SASH Broadband. Explore unlimited home broadband plans, WiFi for study & WFH, and SME connectivity enquiries.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • SALEM",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Salem",
    heroSubtitle:
      "Check fiber broadband availability in Salem for uninterrupted home WiFi, online classes, 4K streaming, and business internet. Unlimited data plans starting at ₹650/month.",
    pricingHeading: "Explore broadband plans in Salem",
    pricingSubtitle:
      "Transparent monthly plans with unlimited data and price-lock protection. Enquire online to confirm availability at your Salem address.",
    availabilityNote:
      "Headquartered in Tiruvallur, Tamil Nadu, SASH Broadband accepts residential and commercial broadband service enquiries for serviceable locations in Salem.",
    ctaHeading: "Check Broadband Availability in Salem",
    ctaSubtitle:
      "Contact SASH Broadband via our official Contact page or WhatsApp with your Salem PIN code for an availability check.",
    faqs: [
      {
        question: "How do I request a broadband availability check in Salem?",
        answer:
          "Visit our official Contact page or message us on WhatsApp (+91 90030 09353) with your Salem street address and PIN code. Our team will verify feasibility promptly.",
      },
      {
        question: "Which speed is best for a family home in Salem?",
        answer:
          "Our 100 Mbps Family Pack (₹799/month) comfortably supports simultaneous 4K streaming, video calls, online classes, and multiple smartphones without slowing down.",
      },
      {
        question: "Do SASH Broadband plans include price-lock protection?",
        answer:
          "Yes. Personal Pack includes a 1-year price lock, Family Pack includes a 2-year price lock, and Corporate Pack includes an unlimited price lock.",
      },
      {
        question: "Can Salem businesses enquire about dedicated leased lines?",
        answer:
          "Yes. Commercial teams and enterprises in Salem can submit a feasibility enquiry for 1:1 Dedicated Internet Leased Lines or SME Business Internet.",
      },
    ],
    relatedSlugs: [
      "broadband-erode",
      "broadband-coimbatore",
      "broadband-trichy",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-madurai",
    cityName: "Madurai",
    shortLabel: "Madurai",
    metaTitle: "Broadband in Madurai — Fiber Internet Plans & Enquiries",
    metaDescription:
      "Explore fiber broadband services in Madurai with SASH Broadband. Check availability for unlimited home WiFi plans and business internet via Contact or WhatsApp.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • MADURAI",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Madurai",
    heroSubtitle:
      "Explore unlimited FTTH fiber broadband plans for Madurai homes, students, remote workers, and commercial offices. Contact SASH Broadband to check service availability.",
    pricingHeading: "Explore broadband plans in Madurai",
    pricingSubtitle:
      "Zero data caps and clear monthly pricing starting at ₹650/month. Check fiber availability at your Madurai address via our official Contact page.",
    availabilityNote:
      "SASH Broadband operates from its Tiruvallur head office and handles broadband and enterprise fiber service enquiries for serviceable corridors in Madurai and across Tamil Nadu.",
    ctaHeading: "Check Broadband Availability in Madurai",
    ctaSubtitle:
      "Submit your Madurai locality and PIN code on our Contact page or reach out on WhatsApp to check fiber broadband feasibility.",
    faqs: [
      {
        question: "How can I check fiber broadband availability in Madurai?",
        answer:
          "Send your Madurai locality and PIN code via our official Contact page or WhatsApp (+91 90030 09353). Our team will check optical feasibility and share available plan options.",
      },
      {
        question: "What broadband plans are offered for Madurai residents?",
        answer:
          "Residents can enquire about Personal Pack (50 Mbps at ₹650/month) and Family Pack (100 Mbps at ₹799/month), both with unlimited data and free standard installation.",
      },
      {
        question: "Do you offer business internet and CCTV solutions for Madurai enquiries?",
        answer:
          "Yes. Businesses can enquire about SME Business Internet, 1:1 Leased Lines, Intranet, and HD IP CCTV installations through our Contact page.",
      },
      {
        question: "How do I contact SASH Broadband customer support?",
        answer:
          "You can call +91 90030 09353, email sashbroadband@gmail.com, or chat on WhatsApp. Our Tiruvallur office hours are Monday to Saturday, 9:00 AM to 6:00 PM, with 24/7 support for active subscribers.",
      },
    ],
    relatedSlugs: [
      "broadband-trichy",
      "broadband-coimbatore",
      "broadband-salem",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-trichy",
    cityName: "Trichy",
    shortLabel: "Trichy",
    metaTitle: "Broadband in Trichy — Check Fiber Plans & Availability",
    metaDescription:
      "Check fiber broadband availability in Trichy with SASH Broadband. Explore unlimited home WiFi plans from ₹650/month and business connectivity enquiries.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • TRICHY",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Trichy",
    heroSubtitle:
      "Check broadband availability in Trichy for reliable FTTH home WiFi, student connectivity, and commercial offices. Unlimited data and transparent monthly plans.",
    pricingHeading: "Explore broadband plans in Trichy",
    pricingSubtitle:
      "Simple unlimited fiber tariffs starting at ₹650/month with price-lock protection. Contact us to verify service feasibility in Trichy.",
    availabilityNote:
      "SASH Broadband is headquartered in Tiruvallur, Tamil Nadu, and handles residential and commercial broadband availability enquiries for serviceable areas in Trichy.",
    ctaHeading: "Check Broadband Availability in Trichy",
    ctaSubtitle:
      "Share your Trichy address and PIN code on our official Contact page or WhatsApp to confirm fiber broadband availability.",
    faqs: [
      {
        question: "How do I check SASH Broadband availability in Trichy?",
        answer:
          "Submit your Trichy address and PIN code through our official Contact page or WhatsApp (+91 90030 09353), and our team will confirm optical fiber feasibility.",
      },
      {
        question: "Are the home broadband plans in Trichy truly unlimited?",
        answer:
          "Yes. Both the 50 Mbps Personal Pack (₹650/month) and 100 Mbps Family Pack (₹799/month) include unlimited monthly data and symmetrical bandwidth.",
      },
      {
        question: "Can educational institutions or offices in Trichy enquire for leased lines?",
        answer:
          "Yes. Institutions, offices, and commercial establishments in Trichy can submit a feasibility enquiry for 1:1 Dedicated Leased Lines or SME Business Internet.",
      },
      {
        question: "What are the installation charges for a new connection?",
        answer:
          "Standard FTTH installation is free on your first SASH Broadband connection in serviceable areas.",
      },
    ],
    relatedSlugs: [
      "broadband-madurai",
      "broadband-salem",
      "broadband-vellore",
      "broadband-tamil-nadu",
    ],
  },
  {
    slug: "broadband-vellore",
    cityName: "Vellore",
    shortLabel: "Vellore",
    metaTitle: "Broadband in Vellore — Fiber Plans & Service Enquiries",
    metaDescription:
      "Explore fiber broadband services in Vellore with SASH Broadband. Check availability for unlimited home WiFi plans, student internet, and business connectivity.",
    eyebrow: "SERVICE AVAILABILITY ENQUIRY • VELLORE",
    h1Prefix: "Broadband Services",
    h1Highlight: "in Vellore",
    heroSubtitle:
      "Explore unlimited fiber broadband plans in Vellore for households, students, clinics, and offices. Contact SASH Broadband to check fiber availability at your address.",
    pricingHeading: "Explore broadband plans in Vellore",
    pricingSubtitle:
      "Unlimited FTTH fiber plans starting at ₹650/month with free standard installation. Confirm availability in Vellore via our official Contact page.",
    availabilityNote:
      "Operating from our registered head office in Tiruvallur, Tamil Nadu, SASH Broadband accepts residential and commercial broadband availability enquiries across Vellore.",
    ctaHeading: "Check Broadband Availability in Vellore",
    ctaSubtitle:
      "Reach out via our official Contact page or WhatsApp with your Vellore locality and PIN code to check service feasibility.",
    faqs: [
      {
        question: "How do I check broadband service availability in Vellore?",
        answer:
          "Submit your Vellore address and PIN code on our official Contact page or WhatsApp (+91 90030 09353). Our team will verify optical feasibility and get back to you.",
      },
      {
        question: "Which broadband plan is ideal for students and families in Vellore?",
        answer:
          "Personal Pack (50 Mbps at ₹650/month) suits everyday study and browsing, while Family Pack (100 Mbps at ₹799/month) handles multiple laptops, video lectures, and 4K streaming smoothly.",
      },
      {
        question: "Can hospitals, clinics, or offices in Vellore enquire for business internet?",
        answer:
          "Yes. Healthcare clinics, offices, and businesses in Vellore can enquire about SME Business Internet, Corporate Pack, and 1:1 Dedicated Leased Lines via our Contact page.",
      },
      {
        question: "Where is SASH Broadband's registered office?",
        answer:
          "Our registered head office is at 184/12b, Jaya Nagar, Tiruvallur, Tamil Nadu 602001. All Vellore enquiries are supported via our official Contact page, phone, and WhatsApp.",
      },
    ],
    relatedSlugs: [
      "broadband-tiruvallur",
      "broadband-chennai",
      "broadband-salem",
      "broadband-tamil-nadu",
    ],
  },
];

export function getLocationBySlug(slug: string): LocationPageData | undefined {
  return TAMIL_NADU_LOCATIONS.find((loc) => loc.slug === slug);
}
