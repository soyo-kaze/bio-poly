# Bio-Compostable Polybag Website — Phased Plan & Build Instructions

> **Purpose:** This document organizes the full website specification into **Phase 0 + 5 sequential, self-contained build phases**, paired with exact **Google Antigravity skill commands** (`/frontend-design`, `/impeccable`, `/emil-design-eng`, `/vercel-react-best-practices`, `/threejs-skills`, `/web-design-guidelines`, and `/browser`). Execute one phase at a time, run its skill gates, inspect the result, and move to the next.

## 1. Project Snapshot & Core Rules

* **Target Market:** Indian retail, wholesale, and D2C buyers (kirana stores, sabzi mandis, supermarkets, sweet shops, restaurants, garment showrooms, e-commerce sellers, hospitals, and households).
* **Primary Goal:** Build an earthy, tactile, high-trust, SEO-first website for a **100% Bio-Compostable Polybag** brand that avoids generic "AI slop" design.
* **Tech Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Three.js (`@react-three/fiber` + `@react-three/drei`), Framer Motion, Lucide Icons, Zod.
* **Non-Negotiable Business Rules:**
  1. **Zero Prices Anywhere:** Never show prices, currency symbols, or per-kg rates anywhere on the site. Customers add bags to a **Quote Cart (Enquiry List)** and submit a Request for Quote (RFQ).
  2. **Less Text, Faster Scanning:** Keep copy punchy (4–8 word headlines, clean spec lists like `16" x 20" / 5 kg / 50 micron`, visual tables, and 1–2 sentence answers).
  3. **Template-First Architecture:** All dummy brand info, contact details, compliance IDs, and product SKUs must live in just two files (`src/data/siteConfig.ts` and `src/data/products.ts`) for fast go-live replacement. Never let any skill invent addresses, stories, or prices.
  4. **Future-Proof Lead Delivery:** Route all Quote Cart and Contact enquiries through a single API (`/api/enquiry`) and modular dispatcher (`src/lib/enquiryDispatcher.ts`) ready for **Email (Resend/SMTP)** or **WhatsApp (Cloud API / `wa.me`)** later.
  5. **SEO & Mobile Speed First:** Server-rendered pages, clean metadata, JSON-LD structured data, and dynamically loaded Three.js canvases with zero layout shift.

## 2. Design System & Anti-AI-Slop Guardrails

### Color Palette (Brief-Mandated: Cornstarch, Kraft & Soil)
> **Note for `/frontend-design`:** This earthy palette is explicitly brief-mandated to mirror physical cornstarch/PBAT bio-film, kraft cartons, and Indian soil. Do not override it; use **Botanical Moss (`#255238`)** as the primary action color and **Earth Clay (`#C25E32`)** strictly as a secondary highlight for cart badges and high-intent states.

| Token | Hex | Role |
| ----- | ----- | ----- |
| `--bg-starch` | `#F6F3EC` | Primary page background (matte translucent cornstarch film tone) |
| `--bg-kraft` | `#EBE4D6` | Secondary surfaces, spec bars, cards (unbleached kraft paper) |
| `--ink-soil` | `#1B211A` | Primary text & dark anchor (deep charcoal-olive, never pure black) |
| `--ink-husk` | `#5A6157` | Secondary text, labels, muted captions |
| `--brand-moss` | `#255238` | Primary brand & CTA green (CPCB-compliant botanical moss) |
| `--accent-clay` | `#C25E32` | Secondary warm earth accent (cart count badge, active highlights) |
| `--border-fiber` | `#D6CEBE` | Crisp 1px structural hairline dividers |

### Typography (`next/font/google`)

* **Headings:** `Bricolage Grotesque` (weights 500, 600, 700) — clean, warm industrial character.
* **Body, UI & Specs:** `Plus Jakarta Sans` (weights 400, 500, 600) with `tabular-nums` enabled for dimensions (`13" x 16"`), micron ratings (`50 micron`), load capacities (`5 kg`), and CPCB/ISO codes.

### Strict "Never Do" Rules (Anti-AI-Slop)

* **No** single-word italic or dual-color headline tricks (do not italicize one word in a heading for artificial editorial flair).
* **No** tracked-out ALL-CAPS eyebrows or middle-dot strings above headings (e.g., avoid `CPCB CERTIFIED · IS/ISO 17088 · MADE IN INDIA`). Use normal sentence-case labels or clean inline compliance badges instead.
* **No** arrow chrome (`->` or `→`) tacked onto CTA buttons by default. Use direct, plain button labels (`Explore Bags`, `Build Quote List`, `Add to Quote Cart`).
* **No** monospace micro-labels for everyday specs—stick to `Plus Jakarta Sans` with `tabular-nums`.
* **No** dark-mode cyberpunk themes, neon gradients, glassmorphic blur cards, neon lime green overload, or generic floating leaf/globe clip-art.
* **No** filler AI copy ("Revolutionizing sustainability for a greener tomorrow...") or bubbly 24px pill cards—keep industrial packaging precision (`4px` to `8px` border radius, subtle SVG grain overlay at `opacity: 0.03`, crisp `1px` dividers).

## 3. Dummy Template Brand Profile (`src/data/siteConfig.ts`)

Use these placeholders throughout the template build:

* **Brand Name:** PrakritiFold Compostables
* **Tagline:** Cornstarch Strength. Zero Plastic Fines.
* **Domain:** `https://prakritifold.example.in`
* **Phone / WhatsApp:** `+91 98765 00108`
* **Email:** `quotes@prakritifold.example.in`
* **Factory & Office Address:** Plot No. 42, Phase-II Industrial Area, Jigani Link Road, Bengaluru, Karnataka - 560105, India
* **Hours:** Mon–Sat, 9:30 AM – 6:30 PM IST
* **Compliance IDs:**
  * CPCB Certificate No.: `CPCB/PWM/2026/DEMO-0419`
  * Standard: `IS/ISO 17088:2021` & `CIPET Tested`
  * GSTIN: `29AABCP0000A1Z5`
* **Supply Note:** Pan-India Retail, Wholesale & D2C Supply (MOQ starting 25 kg)

## 4. Antigravity Skill Gate Map (5-Skill Stack)

Never invoke `/frontend-design` and `/impeccable` in the same prompt. Split their roles cleanly: `/frontend-design` owns initial layout ideation and crisp UI copy; `/impeccable` owns token governance (`DESIGN.md`), hardening, and scored audits.

| Phase | Build Scope | Exact Skill Sequence | Gate Goal |
| ----- | ----- | ----- | ----- |
| **Phase 0** | Skill Init | `/impeccable init` | Lock Indian market & zero-price rules in `PRODUCT.md` |
| **Phase 1** | Foundation, Tokens & Data | `/frontend-design` (plan only) -> `/impeccable document` -> `/vercel-react-best-practices` | Lock cornstarch/moss palette in `DESIGN.md` & clean App Router shell |
| **Phase 2** | Nav, Quote Cart & `/api/enquiry` | `/frontend-design` (UX copy/states) -> `/impeccable harden` -> `/emil-design-eng` -> `/vercel-react-best-practices` | Bulletproof RFQ drawer/forms, crisp drawer physics, zero hydration issues |
| **Phase 3** | `/products`, `/about`, `/contact` | `/frontend-design` (build pages) -> `/impeccable critique` -> `/impeccable normalize` -> `/emil-design-eng` | Distinct section rhythm, zero prices, snapped to `DESIGN.md` tokens |
| **Phase 4** | Landing Page & Three.js Scenes | `/frontend-design` (hero/sections) -> `/threejs-skills` -> `/vercel-react-best-practices` | Tactile 3D bag & 180-day soil morph with zero SSR/bundle bloat |
| **Phase 5** | Technical SEO, Audit & Ship | `/impeccable audit` -> `/web-design-guidelines` -> `/impeccable polish` -> `/browser` | Zero P0/P1 blockers, verified JSON-LD, live desktop & mobile QA |

## 5. Phased Execution Plan

Execute the build in the exact order below. Only move to the next phase once the current phase compiles cleanly and passes its skill gates.

### Phase 0: Project Context Setup (Run Once Before Phase 1)

**Objective:** Ground Antigravity's skills in your Indian compostable packaging brief before writing code.

* [ ] Initialize Next.js (App Router, TypeScript, Tailwind CSS) and install dependencies:
  `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, `lucide-react`, `zod`.
* [ ] Confirm your 5-skill stack is installed in `.agents/skills/` (run `/skills reload` if added mid-session).
* [ ] **Run Skill Gate:**
  ```text
  /impeccable init
  ```
  *Confirm `PRODUCT.md` captures Indian retail/wholesale buyers, CPCB compliance, and strictly zero prices.*

### Phase 1: Project Foundation, Design Tokens & Centralized Data

**Objective:** Lock in the visual design system and create the centralized data layer.

**Tasks:**

* [ ] **Run Layout & Token Plan first:**
  ```text
  /frontend-design Read compostable_website_plan.md. Produce Pass 1 only: a compact token plan honoring our brief-mandated cornstarch/moss palette and ASCII wireframes for the layout shell. Do not invent copy or prices.
  ```
* [ ] Configure `src/app/globals.css` with all 7 color tokens, base typography rules, `tabular-nums` utility, and the subtle `0.03` opacity starch-paper grain overlay.
* [ ] Configure `src/app/layout.tsx` with `next/font/google` (`Bricolage Grotesque`, `Plus Jakarta Sans`) using `display: 'swap'`.
* [ ] Create `src/data/siteConfig.ts` containing all dummy brand, contact, address, compliance, and navigation data.
* [ ] Create `src/data/products.ts` containing **12 realistic Indian bio-compostable bag SKUs** (strictly zero prices):
   1. **W-Cut Everyday Kirana Carry Bag** — Sizes: `10" x 12"`, `11" x 14"`, `13" x 16"` | 1–3 kg | 25–40 micron
   2. **W-Cut Heavy-Duty Supermarket Bag** — Sizes: `16" x 20"`, `20" x 24"`, `24" x 30"` | 5–15 kg | 50–60 micron
   3. **D-Cut Retail & Boutique Carry Bag** — Sizes: `8" x 10"`, `10" x 12"`, `12" x 14"`, `16" x 20"` | 1–6 kg | 50–60 micron
   4. **D-Cut Custom Printed Brand Bag** — Sizes: `10" x 12"`, `14" x 16"`, `16" x 20"` | Eco-ink flexographic print | MOQ 100 kg
   5. **Kirana & Sabzi Grocery Pouch (No Handle)** — Sizes: `8" x 10"`, `10" x 12"`, `12" x 16"` | 0.5–2 kg | 25 micron
   6. **Perforated Produce Roll Bags** — Sizes: `10" x 14"`, `12" x 16"` | Supermarket rolls | 20–25 micron
   7. **Household Compostable Garbage Bag** — Sizes: `17" x 19"`, `19" x 21"` | 10–15 L | Star-seal leakproof
   8. **Commercial & Hotel Jumbo Garbage Bag** — Sizes: `24" x 32"`, `30" x 37"`, `38" x 48"` | 30–120 L | 40–60 micron
   9. **Tamper-Proof E-Commerce Courier Mailer** — Sizes: `8" x 10"`, `10" x 14"`, `12" x 16"`, `16" x 20"` | Self-adhesive strip | 60 micron
  10. **Breathable Apparel & Garment Bag** — Sizes: `10" x 14"`, `12" x 16"`, `14" x 18"` | Self-adhesive flap, frosted matte
  11. **Biomedical / Biohazard Compostable Bag** — Sizes: `19" x 21"`, `24" x 32"`, `30" x 37"` | Color-coded Yellow/Red/Black/Blue
  12. **Compostable Nursery Plant Grow Bag** — Sizes: `6" x 8"`, `8" x 10"`, `10" x 12"` | Direct-plant into soil

**End-of-Phase 1 Skill Gates:**
```text
/impeccable document
```
```text
/vercel-react-best-practices Review src/app/layout.tsx, globals.css, and font loading for Next.js App Router server/client boundaries and zero bundle overhead.
```

### Phase 2: Global Navigation, Quote Cart & Future-Proof Enquiry API

**Objective:** Build the persistent Quote Cart experience and backend enquiry pipeline before building individual pages.

**Tasks:**

* [ ] Build `src/context/QuoteCartContext.tsx` persisted in `localStorage` (`prakritifold_quote_cart_v1`) with `addItem`, `updateQuantity`, `updateVariant`, `toggleCustomPrint`, `removeItem`, `clearCart`, `openDrawer`, `closeDrawer`.
* [ ] Build `src/components/layout/Navbar.tsx` (brand wordmark + minimal folded-bag emblem, 4 page links, Quote Cart button with `#C25E32` count badge) and `src/components/layout/Footer.tsx`.
* [ ] Build `src/components/cart/QuoteCartDrawer.tsx` & `QuoteSuccessView.tsx`:
  * Step 1: Added bags list with size/variant selector, `Plain` / `Custom Brand Print` toggle, quantity input (kg/packs), and remove control.
  * Step 2: Compact **Request Quote Form** (Full Name\*, Business/Shop Name, 10-digit Indian Phone/WhatsApp\*, City & State\*, Email, Notes).
  * Confirmation state: Generated Reference ID (e.g., `PF-2026-8492`) + one-click **"Copy Quote Summary"** button.
* [ ] Build `src/lib/enquiryDispatcher.ts` and `src/app/api/enquiry/route.ts` with Zod validation, plain-text/WhatsApp summary, HTML email summary, and pluggable `process.env.ENQUIRY_CHANNEL` (`'console_store'`, `'email'`, `'whatsapp'`).

**End-of-Phase 2 Skill Gates:**
```text
/frontend-design Review the empty-cart state, form validation messages, and confirmation copy in QuoteCartDrawer. Keep copy direct, non-apologetic, and strictly zero-price.
```
```text
/impeccable harden the Navbar, QuoteCartDrawer, and /api/enquiry submission flow for long Indian business names, 10-digit phone validation, and mobile drawer overflow.
```
```text
/emil-design-eng Review QuoteCartDrawer slide-in physics (200-400ms), button feedback (100-160ms), and dropdown easing (150-250ms).
```
```text
/vercel-react-best-practices Review QuoteCartContext localStorage hydration and /api/enquiry for unnecessary re-renders and hydration safety.
```

### Phase 3: Inner Pages — Products Catalogue, About Us & Contact Us

**Objective:** Complete the three functional inner pages with zero prices, scannable layouts, and fast B2B/retail usability.

**Tasks:**

* [ ] **Products Page (`/products`):**
  * Build `src/components/products/ProductVisualSvg.tsx` — crisp custom vector bag illustrations matching each bag silhouette and earthy film tone.
  * Build `src/components/products/ProductsCatalog.tsx` & `ProductCard.tsx` with live search, category filter pills, quick chips (`Custom Printable`, `Heavy Duty 5kg+`), size dropdown, quantity selector (`25 kg`, `50 kg`, `100 kg`, `500 kg+`, or custom), Custom Logo Print checkbox, and **`Add to Quote Cart`** button (no arrow chrome).
  * Build `src/components/products/SizeGuideModal.tsx` (Inches -> Load in Kg -> Approx. Pieces per Kg).
* [ ] **About Us Page (`/about`):**
  * Short headline: *"Made in India to end single-use plastic without disrupting everyday trade."*
  * Practical 2-column mission (why paper fails in Indian monsoons and why banned plastic risks fines).
  * 4-step visual manufacturing strip: `01 Bio-Granules (PBAT + Cornstarch)` / `02 Film Blowing` / `03 Eco-Ink Printing & CPCB QR` / `04 Sealing & Load Test`.
  * Compliance & Certification cards (CPCB Registration, IS/ISO 17088:2021, CIPET Verified, Food-Safe) + placeholder *"Download Sample Certificate (PDF)"* button.
  * Compact capacity metrics bar (`180 Days`, `45 MT/Mo`, `25+ Cities`, `0% Plastic`).
* [ ] **Contact Us Page (`/contact`):**
  * Left column: Direct enquiry form wired to `/api/enquiry`, auto-detecting items in Quote Cart (*"Include X bags from my Quote Cart with this enquiry."*).
  * Right column: Clickable phone (`tel:`), email (`mailto:`), factory address, working hours, and lightweight styled location card with an *"Open in Google Maps"* link.

**End-of-Phase 3 Skill Gates:**
```text
/frontend-design Build /products, /about, and /contact using strictly siteConfig.ts and products.ts. Display ZERO prices, no ALL-CAPS eyebrows, and no arrow chrome on buttons.
```
```text
/impeccable critique the /products, /about, and /contact pages
```
```text
/impeccable normalize /products, /about, and /contact against DESIGN.md
```
```text
/emil-design-eng Review SizeGuideModal entrance, product filter transitions, and Add to Quote Cart button feedback.
```

### Phase 4: Landing Page & Performance-First Three.js Scenes

**Objective:** Build the flagship landing page (`/`) with strict low-text discipline and two tactile, lightweight Three.js experiences.

**Tasks:**

* [ ] **Three.js Scene 1 — Interactive 3D Cornstarch Carry Bag (`src/components/three/HeroBioBagCanvas.tsx` + `HeroBioBagScene.tsx`):**
  * Procedurally sculpted W-Cut / D-Cut carry bag mesh with realistic gusset folds and matte-translucent `MeshPhysicalMaterial` (`roughness: 0.48`, `transmission: 0.35`, `thickness: 0.4`, `clearcoat: 0.12`).
  * Procedural canvas texture with minimal print (*"100% Compostable | IS/ISO 17088 | Cornstarch"*) + subtle QR-style compliance stamp.
  * Live material color switcher controlled from the Hero UI: **Natural White**, **Earth Green**, **Charcoal Black**.
  * Gentle air-ripple vertex animation, damped cursor tilt on desktop, ambient sway on mobile, warm softbox studio lighting (`<Lightformer>` rig).
* [ ] **Three.js Scene 2 — 180-Day Soil Return Visualizer (`src/components/three/CompostLifecycleCanvas.tsx` + `CompostLifecycleScene.tsx`):**
  * Interactive timeline slider + 3 clickable milestones (**Day 0: Daily Use**, **Day 60: Microbial Breakdown**, **Day 180: Fertile Compost**) morphing a 3D bio-film sheet into organic humus granules.
* [ ] **Strict WebGL Performance Guardrails:**
  * Load both canvases via `next/dynamic({ ssr: false })` inside fixed aspect-ratio containers (`CLS = 0`).
  * Render crisp static SVG placeholders until WebGL hydrates (and as fallback if WebGL is unavailable or `prefers-reduced-motion` is enabled).
  * Clamp `dpr={[1, 1.5]}` and pause rendering via `IntersectionObserver` when scrolled out of view.
* [ ] **Assemble Landing Page (`src/app/page.tsx`) — 6 Tight Sections Only:**
  1. **Split Asymmetric Hero:** Sentence-case compliance badge (`CPCB Certified, IS/ISO 17088, Made in India`), punchy H1 (*"Carry bags made from cornstarch, not plastic."* — no single-word italic trick), 1-sentence subhead, plain CTAs (`Explore Bags` and `Request Bulk Quote`), film finish switcher, and Scene 1 3D Bag.
  2. **Compliance Strip:** 4 hairline-divided proof points (`CPCB Approved`, `IS/ISO 17088 Certified`, `CIPET Lab Tested`, `Decomposes in 90–180 Days`).
  3. **Curated 6-Category Showcase:** Visual cards linking directly to `/products?category=...` (zero prices).
  4. **Interactive 180-Day Composting Section:** Scene 2 + 3 one-line facts (`Plant Origin`, `Real Strength`, `Back to Earth` turning into non-toxic humus, water, and $\text{CO}_2$).
  5. **Indian Buyer Segments Strip:** 6 concise sector tiles (*Kirana & Supermarkets*, *Sweet Shops & Restaurants*, *Garment Showrooms*, *D2C & Courier Brands*, *Hospitals & Clinics*, *Apartments & Hotels*).
  6. **5-Question Indian Buyer FAQ Accordion + Closing CTA Band:** Short 2-sentence answers covering the Indian plastic ban, municipal QR verification, wet/heavy groceries, custom printing MOQ, and 6–9 month shelf life.

**End-of-Phase 4 Skill Gates:**
```text
/threejs-skills Audit HeroBioBagScene and CompostLifecycleScene for PBR material tuning, studio lighting, window resize handling, viewport-paused animation loops, and WebGL resource disposal.
```
```text
/vercel-react-best-practices Verify both Three.js canvases are dynamically imported with ssr: false, ship zero Three.js code on /products, /about, and /contact, and cause zero layout shift.
```

### Phase 5: Technical SEO, Full Audit & Pre-Ship Polish

**Objective:** Lock in top-tier Indian search visibility and verify production readiness.

**Tasks:**

* [ ] **Page-Specific Metadata:** Unique `title`, `description`, `keywords`, `alternates.canonical`, `openGraph`, and `twitter` metadata across `/`, `/products`, `/about`, and `/contact` targeting Indian buyer queries (*CPCB certified compostable bags India*, *biodegradable carry bags manufacturer*, *cornstarch polybag wholesale*, *IS/ISO 17088 garbage bags*, *single use plastic ban alternative India*).
* [ ] **JSON-LD Structured Data (`src/components/seo/JsonLd.tsx`):**
  * Global `Organization` + `LocalBusiness` (`areaServed: "IN"`).
  * Landing page `FAQPage` matching visible accordion questions.
  * Products page `ItemList` + `Product` entities (material: `"Cornstarch PBAT Bio-polymer"`, **no price fields**).
  * Inner pages `BreadcrumbList`.
* [ ] **Crawlability Files:** `src/app/sitemap.ts` and `src/app/robots.ts` (blocking `/api/`).
* [ ] Run `npx tsc --noEmit` and `npm run build` with zero errors.

**End-of-Phase 5 Skill Gates (Run in This Exact Order):**
```text
/impeccable audit the entire site across /, /products, /about, and /contact
```
*(Fix every `P0` and `P1` issue before continuing.)*
```text
/web-design-guidelines Review all 4 pages, QuoteCartDrawer, and SizeGuideModal for keyboard navigation, ARIA labels, contrast ratios, and form accessibility.
```
```text
/impeccable polish all 4 pages
```
```text
/browser Test /, /products, /about, and /contact at 1440px desktop and 390px mobile. Confirm zero prices appear anywhere, test adding 2 bags to the Quote Cart and submitting an enquiry, verify JSON-LD scripts in the DOM, and check for console/WebGL errors.
```

## 6. Folder Structure Reference

```text
src/
├── app/
│   ├── layout.tsx               # Fonts, global metadata, QuoteCartProvider, Navbar, Drawer, Footer
│   ├── globals.css              # Tailwind, cornstarch/soil palette tokens, grain overlay
│   ├── page.tsx                 # Landing Page
│   ├── products/page.tsx        # Filterable Catalogue, Size Guide & Add to Quote
│   ├── about/page.tsx           # Manufacturing Process & CPCB Certifications
│   ├── contact/page.tsx         # Contact Form + Factory Details
│   ├── api/enquiry/route.ts     # Quote & Contact API route
│   ├── sitemap.ts               # Dynamic XML sitemap
│   └── robots.ts                # Robots rules
├── components/
│   ├── layout/                  # Navbar.tsx, Footer.tsx
│   ├── cart/                    # QuoteCartDrawer.tsx, QuoteSuccessView.tsx
│   ├── products/                # ProductCard.tsx, ProductVisualSvg.tsx, ProductsCatalog.tsx, SizeGuideModal.tsx
│   ├── three/                   # HeroBioBagCanvas/Scene.tsx, CompostLifecycleCanvas/Scene.tsx
│   ├── sections/                # FaqAccordion.tsx, ComplianceStrip.tsx
│   └── seo/                     # JsonLd.tsx
├── context/
│   └── QuoteCartContext.tsx
├── data/
│   ├── siteConfig.ts            # Single source of truth for dummy brand/contact info
│   └── products.ts              # 12 Indian bag SKUs (zero prices)
└── lib/
    └── enquiryDispatcher.ts     # Pluggable Console / Email / WhatsApp dispatcher
```

## 7. Template-to-Live Go-Live Checklist (Post-Build)

When you are ready to replace dummy data with your real business details:

* [ ] Update brand name, phone, email, address, GSTIN, and CPCB certificate number in `src/data/siteConfig.ts`.
* [ ] Update SKU sizes, micron specs, and MOQs in `src/data/products.ts`.
* [ ] Replace placeholder bag SVGs in `ProductVisualSvg.tsx` with clean studio photos shot on a warm off-white (`#F6F3EC`) backdrop.
* [ ] Add your Resend/SMTP or WhatsApp Business credentials to `.env.local` and switch `ENQUIRY_CHANNEL` in `src/lib/enquiryDispatcher.ts`.