# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript), Tailwind CSS, Three.js (`@react-three/fiber` + `@react-three/drei`), Framer Motion, Lucide Icons, Zod

## Users

- **Primary users:** Indian B2B retail and wholesale buyers (kirana stores, sabzi mandis, supermarkets, sweet shops, restaurants) sourcing CPCB-compliant compostable carry, grocery, and garbage bags in bulk (25 kg+ MOQ) to replace banned single-use plastics.
- **Secondary users:** Garment showrooms, D2C & e-commerce brands (custom-printed mailers and branded bags, 100 kg+ MOQ), hospitals/clinics (color-coded biomedical bags), apartments/hotels, and households.

## Product Purpose

Deliver a reusable, SEO-first, high-trust web storefront and Request-for-Quote (RFQ) system for a 100% bio-compostable cornstarch/PBAT polybag brand in India. Success means B2B buyers can verify CPCB and IS/ISO 17088 compliance quickly, browse exact dimensions/load/micron specs without pricing friction, assemble a multi-SKU Quote Cart, and submit structured bulk enquiries routed cleanly to Email or WhatsApp.

## Positioning

100% bio-compostable PBAT + cornstarch film bags engineered for everyday Indian trade—moisture-resilient for monsoons and wet produce (unlike paper) and compliant with Indian single-use plastic bans (unlike conventional polythene), backed by CPCB QR verification, IS/ISO 17088:2021 certification, CIPET lab testing, and a zero-price bulk Quote Cart starting at 25 kg MOQ.

## Operating Context

- **Buyer evaluation:** Buyers verify municipal CPCB QR compliance to avoid plastic-ban fines, check bag dimensions (inches), load capacity (kg / liters), micron thickness (`20–60 micron`), approximate pieces per kg, custom print availability, and 6–9 month shelf life.
- **Template-first operation:** Built first as a clean template using the `PrakritiFold Compostables` placeholder profile so real company details, SKUs, photos, and Email/WhatsApp credentials can be swapped in quickly before live deployment.
- **Lead routing:** Quote Cart drawer (`localStorage` persisted) and `/contact` form submit to a single `/api/enquiry` endpoint and pluggable `src/lib/enquiryDispatcher.ts` (`console_store` default for template, with `email` and `whatsapp` adapters ready).

## Capabilities and Constraints

- **Zero prices anywhere:** Never display prices, currency symbols, or per-kg rates in UI copy or JSON-LD structured data; every conversion path routes through the Quote Cart or Contact RFQ.
- **2-file centralized data:** All brand info, compliance IDs, contact details, and the 12 Indian bag SKUs must live in `src/data/siteConfig.ts` and `src/data/products.ts`.
- **4 public routes + 1 API route:** `/` (Landing), `/products` (Filterable 12-SKU catalog + Size Guide modal), `/about` (4-step manufacturing + CPCB compliance), `/contact` (RFQ form syncing with Quote Cart + factory card), and `/api/enquiry`.
- **WebGL & mobile performance:** Load Three.js scenes (`HeroBioBagCanvas` and `CompostLifecycleCanvas`) dynamically (`ssr: false`) inside fixed aspect containers (`CLS = 0`), clamp `dpr` to `[1, 1.5]`, pause rendering off-screen via `IntersectionObserver`, and provide static SVG fallbacks for `prefers-reduced-motion` or unavailable WebGL.
- **Low-text trade scannability:** Short headlines (4–8 words), tabular `IBM Plex Mono` spec pills, concise 1–2 sentence answers, and zero generic eco-fluff.
- **Explicitly undecided / pending go-live:** Real company legal name/GSTIN/CPCB registration, downloadable sample CPCB certificate PDF, studio product photography, live Resend/SMTP or WhatsApp Business API credentials, and any regional-language (e.g., Hindi) localization.

## Brand Commitments

- **Template placeholder brand:** PrakritiFold Compostables — *"Cornstarch Strength. Zero Plastic Fines."* (`https://prakritifold.example.in`, `+91 98765 00108`, `quotes@prakritifold.example.in`, Jigani Link Road, Bengaluru, `CPCB/PWM/2026/DEMO-0419`, `IS/ISO 17088:2021`, `CIPET Tested`, `GSTIN: 29AABCP0000A1Z5`).
- **Binding visual & craft constraints (from `plan.md`):** Tactile Cornstarch, Kraft & Soil palette (`#F6F3EC`, `#EBE4D6`, `#1B211A`, `#5A6157`, `#255238` primary CTA moss, `#C25E32` secondary clay badge/highlight, `#D6CEBE`); typography (`Bricolage Grotesque` headings + `Plus Jakarta Sans` body/UI/specs with `tabular-nums`); industrial `4px–8px` radius, `1px` dividers, subtle `0.03` grain overlay; strictly no single-word italic headline tricks, no ALL-CAPS eyebrows or middle-dot strings above headings, no arrow chrome (`->`/`→`) on CTAs, no monospace micro-labels for everyday specs, no dark-mode neon/glassmorphism/bubbly 24px pills/generic clip-art.

## Evidence on Hand

- `plan.md`: Complete 5-phase implementation specification, 12 Indian bag SKUs with sizes/loads/microns, dummy brand profile, and SEO/JSON-LD requirements.
- **Absences (do not fabricate):** No real customer testimonials, no real pricing, no real CPCB PDF document on disk, and no product photographs yet (use custom vector SVGs in `ProductVisualSvg.tsx` on `#F6F3EC` backdrops until studio photos are provided).

## Product Principles

1. **Zero-price RFQ discipline:** Every product view and structured data entity leads to a bulk Quote Cart or Contact enquiry without exposing rates.
2. **Trade specs before prose:** Surface dimensions, load capacity, micron thickness, and CPCB/ISO compliance ahead of marketing copy.
3. **Single-source template isolation:** Keep all dummy brand data, SKUs, and enquiry transport adapters isolated for one-pass production swap.
4. **Progressive 3D with zero layout shift:** Guarantee instant SSR readability, crisp SVG fallbacks, and bounded GPU work on mobile devices.

## Accessibility & Inclusion

- Respect `prefers-reduced-motion` by falling back to crisp static SVG visuals for 3D scenes.
- Maintain zero horizontal overflow across desktop (`1440px`) and mobile (`390px`) viewports and high-contrast legibility on matte off-white/kraft surfaces.
