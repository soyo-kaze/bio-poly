export type ProductCategory =
  | "W-Cut Carry Bags"
  | "D-Cut Carry Bags"
  | "Garbage Bags"
  | "Grocery & Kirana"
  | "Courier Mailers"
  | "Garment & Specialty";

export type BagSilhouette =
  | "w-cut"
  | "d-cut"
  | "pouch"
  | "roll"
  | "garbage"
  | "mailer"
  | "garment"
  | "biomedical"
  | "nursery";

export interface ProductVariant {
  size: string;
  loadLabel: string;
  micron: string;
  approxPcsPerKg: string;
}

export interface CompostableProduct {
  id: string;
  slug: string;
  skuCode: string;
  name: string;
  category: ProductCategory;
  silhouette: BagSilhouette;
  shortSpec: string;
  summary: string;
  idealFor: string[];
  colors: string[];
  moqKg: number;
  customPrintMoqKg: number | null;
  customPrintable: boolean;
  heavyDuty: boolean;
  variants: ProductVariant[];
  materialComposition: string;
  complianceStandard: string;
  shelfLife: string;
}

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  "W-Cut Carry Bags",
  "D-Cut Carry Bags",
  "Garbage Bags",
  "Grocery & Kirana",
  "Courier Mailers",
  "Garment & Specialty",
] as const;

export const products: CompostableProduct[] = [
  {
    id: "pf-wcut-kirana",
    slug: "w-cut-everyday-kirana-carry-bag",
    skuCode: "PF-WC-01",
    name: "W-Cut Everyday Kirana Carry Bag",
    category: "W-Cut Carry Bags",
    silhouette: "w-cut",
    shortSpec: '10"×12" to 13"×16" | 1–3 kg | 25–40 micron',
    summary:
      "Gusseted vest-style handle bag engineered for daily kirana, fruit, and vegetable counters.",
    idealFor: ["Kirana Stores", "Sabzi Mandis", "Chemists", "Dairy Booths"],
    colors: ["Natural White", "Earth Green"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: false,
    variants: [
      {
        size: '10" × 12"',
        loadLabel: "1 kg",
        micron: "25 micron",
        approxPcsPerKg: "~110 pcs/kg",
      },
      {
        size: '11" × 14"',
        loadLabel: "2 kg",
        micron: "30 micron",
        approxPcsPerKg: "~80 pcs/kg",
      },
      {
        size: '13" × 16"',
        loadLabel: "3 kg",
        micron: "40 micron",
        approxPcsPerKg: "~52 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-wcut-heavy",
    slug: "w-cut-heavy-duty-supermarket-bag",
    skuCode: "PF-WC-02",
    name: "W-Cut Heavy-Duty Supermarket Bag",
    category: "W-Cut Carry Bags",
    silhouette: "w-cut",
    shortSpec: '16"×20" to 24"×30" | 5–15 kg | 50–60 micron',
    summary:
      "High-tensile reinforced gusset carry bag built for multi-item supermarket checkouts and bulk grains.",
    idealFor: ["Supermarkets", "Hypermarkets", "Grain Wholesalers", "Hardware"],
    colors: ["Natural White", "Earth Green", "Charcoal Black"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '16" × 20"',
        loadLabel: "5–7 kg",
        micron: "50 micron",
        approxPcsPerKg: "~30 pcs/kg",
      },
      {
        size: '20" × 24"',
        loadLabel: "10 kg",
        micron: "55 micron",
        approxPcsPerKg: "~18 pcs/kg",
      },
      {
        size: '24" × 30"',
        loadLabel: "15 kg",
        micron: "60 micron",
        approxPcsPerKg: "~12 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-dcut-retail",
    slug: "d-cut-retail-boutique-carry-bag",
    skuCode: "PF-DC-01",
    name: "D-Cut Retail & Boutique Carry Bag",
    category: "D-Cut Carry Bags",
    silhouette: "d-cut",
    shortSpec: '8"×10" to 16"×20" | 1–6 kg | 50–60 micron',
    summary:
      "Clean die-cut punch handle bag with flat matte presentation for apparel, sweet boxes, and pharmacy counters.",
    idealFor: ["Sweet Shops", "Bakeries", "Pharmacies", "Retail Boutiques"],
    colors: ["Natural White", "Earth Green", "Charcoal Black"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '8" × 10"',
        loadLabel: "1 kg",
        micron: "50 micron",
        approxPcsPerKg: "~125 pcs/kg",
      },
      {
        size: '10" × 12"',
        loadLabel: "2 kg",
        micron: "50 micron",
        approxPcsPerKg: "~85 pcs/kg",
      },
      {
        size: '12" × 14"',
        loadLabel: "4 kg",
        micron: "55 micron",
        approxPcsPerKg: "~55 pcs/kg",
      },
      {
        size: '16" × 20"',
        loadLabel: "6 kg",
        micron: "60 micron",
        approxPcsPerKg: "~28 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-dcut-printed",
    slug: "d-cut-custom-printed-brand-bag",
    skuCode: "PF-DC-02",
    name: "D-Cut Custom Printed Brand Bag",
    category: "D-Cut Carry Bags",
    silhouette: "d-cut",
    shortSpec: '10"×12" to 16"×20" | Eco-ink flexo print | MOQ 100 kg',
    summary:
      "Custom storefront branding printed with water-based eco-inks alongside mandatory CPCB QR compliance marks.",
    idealFor: ["Garment Showrooms", "Sweet Chains", "D2C Retail", "Footwear"],
    colors: ["Natural White", "Earth Green", "Custom Pantone Tint"],
    moqKg: 100,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '10" × 12"',
        loadLabel: "2.5 kg",
        micron: "50 micron",
        approxPcsPerKg: "~85 pcs/kg",
      },
      {
        size: '14" × 16"',
        loadLabel: "5 kg",
        micron: "55 micron",
        approxPcsPerKg: "~40 pcs/kg",
      },
      {
        size: '16" × 20"',
        loadLabel: "6.5 kg",
        micron: "60 micron",
        approxPcsPerKg: "~28 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-kirana-pouch",
    slug: "kirana-sabzi-grocery-pouch",
    skuCode: "PF-GK-01",
    name: "Kirana & Sabzi Grocery Pouch (No Handle)",
    category: "Grocery & Kirana",
    silhouette: "pouch",
    shortSpec: '8"×10" to 12"×16" | 0.5–2 kg | 25 micron',
    summary:
      "Flat open-mouth packing pouch for loose pulses, spices, fresh greens, and takeaway food containers.",
    idealFor: ["Kirana Counters", "Sabzi Mandis", "Dry Fruit Shops", "Catering"],
    colors: ["Natural White"],
    moqKg: 25,
    customPrintMoqKg: null,
    customPrintable: false,
    heavyDuty: false,
    variants: [
      {
        size: '8" × 10"',
        loadLabel: "0.5 kg",
        micron: "25 micron",
        approxPcsPerKg: "~165 pcs/kg",
      },
      {
        size: '10" × 12"',
        loadLabel: "1 kg",
        micron: "25 micron",
        approxPcsPerKg: "~115 pcs/kg",
      },
      {
        size: '12" × 16"',
        loadLabel: "2 kg",
        micron: "25 micron",
        approxPcsPerKg: "~72 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-produce-roll",
    slug: "perforated-produce-roll-bags",
    skuCode: "PF-GK-02",
    name: "Perforated Produce Roll Bags",
    category: "Grocery & Kirana",
    silhouette: "roll",
    shortSpec: '10"×14" to 12"×16" | Supermarket rolls | 20–25 micron',
    summary:
      "Tear-off perforated roll mounted on supermarket dispensers for self-serve produce and bakery aisles.",
    idealFor: ["Supermarkets", "Organic Stores", "Fruit Counters", "Bakeries"],
    colors: ["Natural White", "Light Translucent Green"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: false,
    variants: [
      {
        size: '10" × 14"',
        loadLabel: "1.5 kg",
        micron: "20 micron",
        approxPcsPerKg: "~130 pcs/kg",
      },
      {
        size: '12" × 16"',
        loadLabel: "2.5 kg",
        micron: "25 micron",
        approxPcsPerKg: "~78 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-garbage-home",
    slug: "household-compostable-garbage-bag",
    skuCode: "PF-GB-01",
    name: "Household Compostable Garbage Bag",
    category: "Garbage Bags",
    silhouette: "garbage",
    shortSpec: '17"×19" to 19"×21" | 10–15 L | Star-seal leakproof',
    summary:
      "Tear-resistant star-seal kitchen and wet-waste bin liners on perforated home rolls.",
    idealFor: ["Households", "Apartments", "Office Pantries", "Guest Houses"],
    colors: ["Charcoal Black", "Earth Green"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: false,
    variants: [
      {
        size: '17" × 19"',
        loadLabel: "10 L",
        micron: "25 micron",
        approxPcsPerKg: "~45 pcs/kg",
      },
      {
        size: '19" × 21"',
        loadLabel: "15 L",
        micron: "30 micron",
        approxPcsPerKg: "~34 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-garbage-jumbo",
    slug: "commercial-hotel-jumbo-garbage-bag",
    skuCode: "PF-GB-02",
    name: "Commercial & Hotel Jumbo Garbage Bag",
    category: "Garbage Bags",
    silhouette: "garbage",
    shortSpec: '24"×32" to 38"×48" | 30–120 L | 40–60 micron',
    summary:
      "Heavy-gauge drum and wheelie-bin liners built for commercial kitchens, housing societies, and campus waste.",
    idealFor: ["Hotels", "Restaurants", "Housing Societies", "Facility Management"],
    colors: ["Charcoal Black", "Earth Green"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '24" × 32"',
        loadLabel: "30–40 L",
        micron: "40 micron",
        approxPcsPerKg: "~16 pcs/kg",
      },
      {
        size: '30" × 37"',
        loadLabel: "60–80 L",
        micron: "50 micron",
        approxPcsPerKg: "~10 pcs/kg",
      },
      {
        size: '38" × 48"',
        loadLabel: "100–120 L",
        micron: "60 micron",
        approxPcsPerKg: "~6 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-mailer-ecom",
    slug: "tamper-proof-ecommerce-courier-mailer",
    skuCode: "PF-CM-01",
    name: "Tamper-Proof E-Commerce Courier Mailer",
    category: "Courier Mailers",
    silhouette: "mailer",
    shortSpec: '8"×10" to 16"×20" | Self-adhesive strip | 60 micron',
    summary:
      "Opaque matte mailer with permanent hot-melt peel-and-seal strip for D2C parcels and POD document pockets.",
    idealFor: ["D2C Brands", "Apparel E-Commerce", "3PL Warehouses", "Bookstores"],
    colors: ["Natural White", "Charcoal Black"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '8" × 10"',
        loadLabel: "1 kg parcel",
        micron: "60 micron",
        approxPcsPerKg: "~62 pcs/kg",
      },
      {
        size: '10" × 14"',
        loadLabel: "2 kg parcel",
        micron: "60 micron",
        approxPcsPerKg: "~38 pcs/kg",
      },
      {
        size: '12" × 16"',
        loadLabel: "4 kg parcel",
        micron: "60 micron",
        approxPcsPerKg: "~28 pcs/kg",
      },
      {
        size: '16" × 20"',
        loadLabel: "6 kg parcel",
        micron: "60 micron",
        approxPcsPerKg: "~18 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-garment-flap",
    slug: "breathable-apparel-garment-bag",
    skuCode: "PF-GS-01",
    name: "Breathable Apparel & Garment Bag",
    category: "Garment & Specialty",
    silhouette: "garment",
    shortSpec: '10"×14" to 14"×18" | Self-adhesive flap | Frosted matte',
    summary:
      "Soft frosted matte garment sleeve with resealable flap and air vent hole for folded shirts, sarees, and knitwear.",
    idealFor: ["Apparel Exporters", "Garment Showrooms", "Laundries", "D2C Fashion"],
    colors: ["Frosted Natural"],
    moqKg: 25,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: false,
    variants: [
      {
        size: '10" × 14"',
        loadLabel: "1–2 garments",
        micron: "35 micron",
        approxPcsPerKg: "~65 pcs/kg",
      },
      {
        size: '12" × 16"',
        loadLabel: "2–3 garments",
        micron: "40 micron",
        approxPcsPerKg: "~44 pcs/kg",
      },
      {
        size: '14" × 18"',
        loadLabel: "Heavy ethnic / jacket",
        micron: "45 micron",
        approxPcsPerKg: "~32 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-biomedical",
    slug: "biomedical-biohazard-compostable-bag",
    skuCode: "PF-GS-02",
    name: "Biomedical / Biohazard Compostable Bag",
    category: "Garment & Specialty",
    silhouette: "biomedical",
    shortSpec: '19"×21" to 30"×37" | Color-coded Yellow/Red/Black/Blue',
    summary:
      "Non-chlorinated biohazard segregation liners printed with biohazard markings for clinics and pathology labs.",
    idealFor: ["Hospitals", "Clinics", "Pathology Labs", "Dental Centers"],
    colors: ["Yellow", "Red", "Black", "Blue"],
    moqKg: 50,
    customPrintMoqKg: 100,
    customPrintable: true,
    heavyDuty: true,
    variants: [
      {
        size: '19" × 21"',
        loadLabel: "15 L",
        micron: "50 micron",
        approxPcsPerKg: "~22 pcs/kg",
      },
      {
        size: '24" × 32"',
        loadLabel: "40 L",
        micron: "55 micron",
        approxPcsPerKg: "~12 pcs/kg",
      },
      {
        size: '30" × 37"',
        loadLabel: "80 L",
        micron: "60 micron",
        approxPcsPerKg: "~8 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
  {
    id: "pf-nursery-grow",
    slug: "compostable-nursery-plant-grow-bag",
    skuCode: "PF-GS-03",
    name: "Compostable Nursery Plant Grow Bag",
    category: "Garment & Specialty",
    silhouette: "nursery",
    shortSpec: '6"×8" to 10"×12" | Direct-plant into soil | 50 micron',
    summary:
      "Root-permeable sapling sleeve designed to be planted directly in soil without disturbing roots or leaving poly-waste.",
    idealFor: ["Plant Nurseries", "Forestry Drives", "Agri-Estates", "Landscapers"],
    colors: ["Charcoal Black", "Earth Green"],
    moqKg: 25,
    customPrintMoqKg: null,
    customPrintable: false,
    heavyDuty: false,
    variants: [
      {
        size: '6" × 8"',
        loadLabel: "0.75 kg soil",
        micron: "50 micron",
        approxPcsPerKg: "~110 pcs/kg",
      },
      {
        size: '8" × 10"',
        loadLabel: "1.5 kg soil",
        micron: "50 micron",
        approxPcsPerKg: "~70 pcs/kg",
      },
      {
        size: '10" × 12"',
        loadLabel: "3 kg soil",
        micron: "55 micron",
        approxPcsPerKg: "~44 pcs/kg",
      },
    ],
    materialComposition: "Cornstarch + PBAT Bio-polymer",
    complianceStandard: "CPCB Certified | IS/ISO 17088:2021",
    shelfLife: "6–9 months",
  },
];
