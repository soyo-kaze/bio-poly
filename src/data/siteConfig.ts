export interface NavLink {
  label: string;
  href: "/" | "/products" | "/about" | "/contact";
}

export interface ComplianceProofItem {
  code: string;
  label: string;
  detail: string;
}

export interface BuyerSegment {
  id: string;
  title: string;
  useCase: string;
  recommendedCategory: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ManufacturingStep {
  step: string;
  title: string;
  summary: string;
}

export interface CertificationItem {
  id: "cpcb" | "iso" | "cipet" | "food-safe";
  title: string;
  code: string;
  detail: string;
}

export const siteConfig = {
  brandName: "PrakritiFold Compostables",
  wordmark: "PrakritiFold",
  tagline: "Cornstarch Strength. Zero Plastic Fines.",
  copyrightYear: 2026,
  domain: "https://prakritifold.example.in",
  seoDefaultDescription:
    "CPCB-certified 100% bio-compostable cornstarch & PBAT carry bags, kirana pouches, garbage bags, and e-commerce mailers. IS/ISO 17088:2021 compliant pan-India bulk supply starting 25 kg MOQ.",
  seoKeywords: [
    "CPCB certified compostable bags India",
    "biodegradable carry bags manufacturer",
    "cornstarch polybag wholesale",
    "IS ISO 17088 garbage bags",
    "single use plastic ban alternative India",
    "compostable kirana carry bags",
    "bio compostable courier mailers India",
  ],
  contact: {
    phoneDisplay: "+91 98765 00108",
    phoneHref: "tel:+919876500108",
    whatsappNumber: "919876500108",
    email: "quotes@prakritifold.example.in",
    emailHref: "mailto:quotes@prakritifold.example.in",
    address:
      "Plot No. 42, Phase-II Industrial Area, Jigani Link Road, Bengaluru, Karnataka - 560105, India",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560105",
    country: "IN",
    hours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
    googleMapsUrl:
      "https://maps.google.com/?q=Jigani+Link+Road+Bengaluru+Karnataka+560105",
  },
  compliance: {
    cpcbCertificateNo: "CPCB/PWM/2026/DEMO-0419",
    standard: "IS/ISO 17088:2021",
    labVerification: "CIPET Tested",
    gstin: "29AABCP0000A1Z5",
    supplyNote: "Pan-India Retail, Wholesale & D2C Supply (MOQ starting 25 kg)",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],
  complianceStrip: [
    {
      code: "CPCB/PWM/2026/DEMO-0419",
      label: "CPCB Approved",
      detail: "Registered under Plastic Waste Management Rules with QR markings",
    },
    {
      code: "IS/ISO 17088:2021",
      label: "IS/ISO 17088 Certified",
      detail: "Verified aerobic biodegradation and non-toxic compost residue",
    },
    {
      code: "CIPET TESTED",
      label: "CIPET Lab Tested",
      detail: "Batch-verified tensile load, micron gauge, and disintegration",
    },
    {
      code: "90–180 DAYS",
      label: "Decomposes in 90–180 Days",
      detail: "Breaks down into humus, water, and CO₂ in active compost",
    },
  ] satisfies ComplianceProofItem[],
  capacityMetrics: [
    { value: "90–180 Days", label: "Full Compost Cycle" },
    { value: "45 MT/Mo", label: "Extrusion Capacity" },
    { value: "25+ Cities", label: "Pan-India Dispatch" },
    { value: "0% Plastic", label: "Zero Polyethylene / PP" },
  ],
  manufacturingSteps: [
    {
      step: "01",
      title: "Bio-Granules (PBAT + Cornstarch)",
      summary:
        "Plant-derived cornstarch blended with certified biodegradable PBAT resin—zero conventional polythene.",
    },
    {
      step: "02",
      title: "Film Blowing",
      summary:
        "Precision mono-layer and co-extruded film blowing calibrated for 20 to 60 micron Indian trade gauges.",
    },
    {
      step: "03",
      title: "Eco-Ink Printing & CPCB QR",
      summary:
        "Water-based soy/eco-ink flexo printing carrying mandatory CPCB registration and scannable QR codes.",
    },
    {
      step: "04",
      title: "Sealing & Load Test",
      summary:
        "Gusseted W-cut, D-cut, star-seal, and tamper-evident stripping tested for wet produce and heavy retail loads.",
    },
  ] satisfies ManufacturingStep[],
  buyerSegments: [
    {
      id: "kirana",
      title: "Kirana & Supermarkets",
      useCase: "Wet-safe W-cut carry bags and 0.5–15 kg grocery pouches.",
      recommendedCategory: "W-Cut Carry Bags",
    },
    {
      id: "hospitality",
      title: "Sweet Shops & Restaurants",
      useCase: "Food-contact takeaway carry bags that hold moisture without tearing.",
      recommendedCategory: "D-Cut Carry Bags",
    },
    {
      id: "garment",
      title: "Garment Showrooms",
      useCase: "Custom-printed D-cut retail bags and frosted breathable pouches.",
      recommendedCategory: "Garment & Specialty",
    },
    {
      id: "ecommerce",
      title: "D2C & Courier Brands",
      useCase: "60-micron tamper-proof mailers with permanent adhesive flaps.",
      recommendedCategory: "Courier Mailers",
    },
    {
      id: "medical",
      title: "Hospitals & Clinics",
      useCase: "Color-coded Yellow, Red, Black, and Blue biomedical liners.",
      recommendedCategory: "Garment & Specialty",
    },
    {
      id: "apartments",
      title: "Apartments & Hotels",
      useCase: "Star-seal leakproof 10–120 L compostable waste bin liners.",
      recommendedCategory: "Garbage Bags",
    },
  ] satisfies BuyerSegment[],
  faqs: [
    {
      id: "plastic-ban",
      question: "Are these bags 100% legal under India's single-use plastic ban?",
      answer:
        "Yes. Compostable plastic carry bags certified under IS/ISO 17088 and registered with the Central Pollution Control Board (CPCB) are explicitly permitted across India regardless of thickness.",
    },
    {
      id: "qr-verification",
      question: "How do municipal inspectors verify CPCB compliance?",
      answer:
        "Every bag carries the mandatory CPCB certificate mark, manufacturer details, and scannable QR stamp printed in eco-friendly ink. Inspectors can verify batch compliance directly on site.",
    },
    {
      id: "wet-groceries",
      question: "Can cornstarch bags hold wet vegetables and heavy groceries?",
      answer:
        "Yes. Unlike paper bags that tear in rain or condensation, our PBAT + cornstarch film stays flexible and water-resistant during transport, supporting 1 kg to 15 kg depending on the gauge.",
    },
    {
      id: "custom-printing",
      question: "What is the MOQ for custom logo printing?",
      answer:
        "Plain unbranded stock starts at 25 kg MOQ. Custom flexographic brand printing with your shop logo starts at 100 kg MOQ using food-safe, non-toxic inks.",
    },
    {
      id: "shelf-life",
      question: "What is the storage shelf life in Indian shop conditions?",
      answer:
        "Stored in a cool, dry carton away from direct sunlight and damp walls, PrakritiFold bags maintain full tensile strength for 6 to 9 months before entering active composting.",
    },
  ] satisfies FaqItem[],
  quoteCartStorageKey: "prakritifold_quote_cart_v1",
  enquiryTypes: [
    "Bulk Wholesale Quote",
    "Custom Printed Brand Bags",
    "Distributor / Dealership",
    "Sample Kit Request",
    "Other Trade Enquiry",
  ] as const,
  certifications: [
    {
      id: "cpcb",
      title: "CPCB Registration",
      code: "CPCB/PWM/2026/DEMO-0419",
      detail:
        "Registered under India's Plastic Waste Management Rules with mandatory producer QR marking printed on every bag.",
    },
    {
      id: "iso",
      title: "IS/ISO 17088:2021",
      code: "Aerobic Compostable Standard",
      detail:
        "Verified for full biodegradation, disintegration, and zero eco-toxicity in soil and active composting environments.",
    },
    {
      id: "cipet",
      title: "CIPET Lab Verified",
      code: "CIPET Tested",
      detail:
        "Batch-tested for tensile load strength, micron thickness tolerance, and absence of conventional polyethylene.",
    },
    {
      id: "food-safe",
      title: "Food-Safe & Heavy-Metal Free",
      code: "Zero Phthalates / Zero Lead",
      detail:
        "Printed with water-based soy/eco-inks suitable for groceries, sweets, dry foods, and fresh produce.",
    },
  ] satisfies CertificationItem[],
} as const;
