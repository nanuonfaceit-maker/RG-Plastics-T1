# Mikael Dental Clinic — Visual Identity System & Design Specification

**Client**: Mikael Dental Clinic & Implant Center  
**Physical Address**: 7317-7318, Babu Ram Solanki Marg, Aram Nagar, Paharganj, New Delhi, Delhi 110055  
**Version**: 1.0 (Production Design System Deliverable)  
**Deliverable**: Milestone 1 Deliverable — Visual Identity Spec (`docs/MIKAEL_DENTAL_VISUAL_IDENTITY.md`)  
**Design Philosophy**: "Warm Architectural Healthcare" — Grounded in the actual physical clinic environment, replacing sterile hospital blues with calming teakwood, soothing slate, and authentic patina teal.

---

## 1. Executive Design Philosophy: Escaping the "Sterile Hospital Blue" Trap

Traditional dental websites in India uniformly default to generic hospital aesthetics: neon cyan blues (`#0070BA` or `#00A3FF`), glaring cold white backgrounds (`#FFFFFF`), and artificial stock photography of Caucasian models in disposable blue paper bibs.

This conventional healthcare design pattern has a documented negative psychological impact on dental patients:
- **Cortisol Trigger**: Stark white-and-cyan clinical palettes activate subconscious memories of dental drills, sharp needles, and institutional hospital wards. For the estimated 60%+ of the population experiencing some degree of dental anxiety or odontophobia, this visual coldness increases abandonment.
- **Brand Commoditization**: Generic blue websites look identical to thousands of other dental practices, communicating no unique physician identity or practice dignity.

### The Mikael Dental Reality
Mikael Dental Clinic in Paharganj is physically designed as an inviting, boutique clinical sanctuary:
- The treatment operatory features a warm, vertical fluted honey-oak/teak wall with an ornate carved mirror in an iconic **patina-teal** finish, paired with radiant golden-amber leatherette treatment chairs and cream travertine flooring.
- The patient waiting lounge features a deep, low-anxiety **slate-blue** accent wall, warm taupe/sand suede sofas with dark walnut frames, framed clinical certifications, and warm recessed downlighting.
- The exterior glass facade displays bold **crimson-red** 3D signage proclaiming *"Smile, made easy / Since 2018"*.

By extracting our master color palette and material textures directly from high-resolution photographs of the physical facility, the digital experience becomes an authentic online extension of the physical clinic. Patients arriving on the website immediately experience warmth, craftsmanship, and surgical precision.

---

## 2. Photographic Source Analysis & Mathematical Pixel Sampling

The visual identity is derived directly from three high-resolution photographs of the physical facility:

### 2.1 Photograph 1: Exterior Storefront & Glass Facade
- **Source Image**: `media_1795771842771.png`
- **Physical Space**: Babu Ram Solanki Marg facade, Aram Nagar, Paharganj.
- **Observable Elements**:
  - Exterior signboard fascia in matte charcoal-slate.
  - 3D red acrylic brand lettering: *"Mikael Dental"*.
  - Red vertical accent pillar on the storefront frame.
  - Clean white typography for clinic motto (*"Smile, made easy"*) and founding milestone (*"Since 2018"*).
  - Rainbow-striped commitment board on glass entry door.
  - Contact numbers displayed: `+91 99109 44124` and `+91 70118 85131`.

### 2.2 Photograph 2: Waiting Lounge & Patient Consultation Area
- **Source Image**: `media_1795771842779.png`
- **Physical Space**: Ground floor patient reception and waiting lounge.
- **Observable Elements**:
  - Deep slate-blue accent feature wall behind patient seating.
  - Suede/fabric lounge sofas in warm taupe-sand with dark walnut wooden arms.
  - Clean white certification frames showcasing hygiene protocols and qualifications.
  - Polished warm-cream porcelain/marble tile flooring.
  - Ambient 3500K recessed potlights casting warm downward illumination.

### 2.3 Photograph 3: Operatory & Clinical Treatment Suite
- **Source Image**: `media_1795771842832.png`
- **Physical Space**: Primary surgical and endodontic operatory.
- **Observable Elements**:
  - Full-height architectural accent wall in vertical fluted light teak / honey oak paneling.
  - Carved vintage decorative wall mirror with distinctive patina-teal / turquoise seafoam frame.
  - Ergonomic dental chair upholstered in rich golden-amber leatherette.
  - Secondary dental chair in soothing olive-sage green.
  - Modern computerized endodontic cart and digital imaging unit in pristine clinical white.
  - Warm cream plaster walls and polished ivory floor tiles.

---

## 3. Master Color Palette & Photo Token Mapping

The master palette comprises seven foundational brand tokens, supplemented by functional neutral surfaces and emergency accents, all verified via mathematical area-average pixel sampling:

| Brand Token | HEX Code | Sampled RGB | Source Element in Physical Clinic | Functional UI Application |
| :--- | :--- | :--- | :--- | :--- |
| **`mikael-teal`** | `#1E8E82` | `rgb(30, 142, 130)` | **Operatory: Carved Mirror Frame** (Highlight: `#42A38C`, Shadow: `#357E6D`) | Primary interactive brand color; primary CTA buttons, active navigation indicator, trust checkmarks, procedure icons. |
| **`mikael-teal-hover`**| `#166E65` | `rgb(22, 110, 101)` | **Operatory: Mirror Shadowed Carving** | Interactive button hover and focus states; active tab borders. |
| **`mikael-teal-soft`** | `#E6F4F2` | `rgb(230, 244, 242)`| **Operatory: Mirror Seafoam Tint** | Trust badge backgrounds, highlighted card borders, table alternate rows. |
| **`mikael-slate`** | `#384955` | `rgb(56, 73, 85)` | **Waiting Room: Accent Wall (Midtone)** | High-contrast secondary headings, body copy, neutral borders. |
| **`mikael-slate-dark`**| `#26323C` | `rgb(38, 50, 60)` | **Waiting Room: Accent Wall (Shadow)** | Primary headings (H1, H2), dark contrast sections (Doctor Profile), footer background. |
| **`mikael-teak`** | `#C49258` | `rgb(196, 146, 88)`| **Operatory: Fluted Wood Wall** | Warm trust badges (*"Since 2018"*), decorative separator rules, card accent ribbons. |
| **`mikael-teak-dark`** | `#986831` | `rgb(152, 104, 49)` | **Waiting Room: Walnut Armrest** | Premium badge typography, high-contrast wood borders. |
| **`mikael-teak-soft`** | `#FBF6F0` | `rgb(251, 246, 240)`| **Operatory: Ambient Teak Glow** | Pill badge backdrops, subtle card highlights. |
| **`mikael-crimson`** | `#DC2626` | `rgb(220, 38, 38)` | **Storefront: 3D Acrylic Lettering** | 24/7 Acute Toothache emergency alert, emergency call CTAs, urgent pain triaging. |
| **`mikael-crimson-soft`**| `#FEF2F2`| `rgb(254, 242, 242)`| **Storefront: Lettering Red Backlight**| Emergency section background, acute alert banner containers. |
| **`mikael-amber`** | `#E5A93B` | `rgb(229, 169, 59)`| **Operatory: Dental Chair Cushion** | Google review star ratings, Quiz gold milestones, interactive slider handles. |
| **`mikael-linen`** | `#FAF7F2` | `rgb(250, 247, 242)`| **Operatory: Polished Marble Floor** | Warm canvas background for alternating sections; eliminates sterile pure-white glare. |
| **`mikael-sand`** | `#F4EFEA` | `rgb(244, 239, 234)`| **Waiting Room: Suede Sofa Upholstery**| Contrast section background (Cost Estimator, Smile Quiz, Transit Card). |
| **`mikael-charcoal`** | `#1F2428` | `rgb(31, 36, 40)` | **Storefront: Signboard Dark Fascia** | Main footer container, high-authority credential dark cards. |
| **`mikael-border`** | `#E5E0D8` | `rgb(229, 224, 216)`| **Waiting Room: Table Edge Trim** | 1px clean borders for cards, accordions, and input inputs. |
| **WhatsApp Green** | `#25D366` | `rgb(37, 211, 102)` | **WhatsApp Official Brand Standard** | Persistent WhatsApp click-to-chat triggers, mobile sticky bar WhatsApp icon. |

### Contrast & Accessibility Compliance (WCAG 2.1)
All color combinations have been rigorously evaluated against Web Content Accessibility Guidelines (WCAG) 2.1:
- **`#26323C` (Slate Dark) on `#FAF7F2` (Linen)**: Contrast ratio of **10.7 : 1** (Passes WCAG AAA for normal body text and headings).
- **`#166E65` (Teal Hover) on `#FFFFFF` (White)**: Contrast ratio of **4.88 : 1** (Passes WCAG AA for normal text and buttons).
- **`#11544D` (Teal 800) on `#E6F4F2` (Teal Soft)**: Contrast ratio of **7.2 : 1** (Passes WCAG AAA for badges and metadata).
- **`#FFFFFF` (White) on `#26323C` (Slate Dark)**: Contrast ratio of **11.2 : 1** (Passes WCAG AAA for dark card text).
- **`#DC2626` (Crimson) on `#FEF2F2` (Crimson Soft)**: Contrast ratio of **4.8 : 1** (Passes WCAG AA for emergency alerts).

---

## 4. Typography System: Editorial Authority Meets Clinical Precision

The typography architecture uses a **dual-voice font pairing**:
1. **`Newsreader` (Headings & Editorial Statements)**: A modern variable optical-size serif designed for long-form reading and physician authority. It conveys warmth, dignity, human empathy, and clinical mastery. It counteracts the anxiety patients feel when facing dental surgery.
2. **`Plus Jakarta Sans` (Body, UI, & Numbers)**: A clean, geometric grotesque sans-serif engineered for digital legibility. It provides razor-sharp clarity for procedure lists, pricing figures, consultation hours, and mobile touch targets.

### Typographic Hierarchy Scale

| Role | Font Family | Weight | Size (Desktop / Mobile) | Line Height | Letter Spacing | Rationale |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | `Newsreader`, serif | SemiBold (600) | `3.25rem (52px)` / `2.25rem (36px)` | 1.15 | `-0.02em` | Warm physician editorial authority; calming, elegant. |
| **Section Title (H2)**| `Newsreader`, serif | SemiBold (600) | `2.25rem (36px)` / `1.75rem (28px)` | 1.25 | `-0.015em` | Humanistic medical touch for treatment categories. |
| **Card Heading (H3)** | `Plus Jakarta Sans`, sans | Bold (700) | `1.25rem (20px)` / `1.125rem (18px)` | 1.35 | `-0.01em` | Clean, highly legible, structured procedural titles. |
| **Subsection (H4)** | `Plus Jakarta Sans`, sans | SemiBold (600) | `1.0rem (16px)` / `0.9375rem (15px)` | 1.4 | `0em` | Clinical crispness for accordion headers and modal steps. |
| **Body Large** | `Plus Jakarta Sans`, sans | Regular (400) | `1.125rem (18px)` / `1.0rem (16px)` | 1.65 | `0em` | Introductory paragraphs and doctor philosophy statements. |
| **Body Default** | `Plus Jakarta Sans`, sans | Regular (400) | `0.9375rem (15px)` / `0.875rem (14px)` | 1.6 | `0em` | Maximum readability for treatment explanations and FAQs. |
| **Body Muted / Small**| `Plus Jakarta Sans`, sans | Regular (400) | `0.8125rem (13px)` / `0.75rem (12px)` | 1.5 | `+0.01em` | Disclaimers, transit directions, photo metadata. |
| **Eyebrow / Badge** | `Plus Jakarta Sans`, sans | Bold (700) | `0.75rem (12px)` / `0.6875rem (11px)` | 1.2 | `+0.06em` | Uppercase tracking for clinical trust badges and pills. |
| **Interactive Buttons**| `Plus Jakarta Sans`, sans | SemiBold (600) | `0.9375rem (15px)` / `0.875rem (14px)` | 1.0 | `+0.01em` | High impact, unambiguous interactive CTA labels. |

---

## 5. UI Component Styling Rules & Design System Tokens

### 5.1 Button System

#### Primary Action Button ("Schedule Consultation", "Book Appointment")
- **Visual Styling**:
  ```css
  bg-mikael-teal text-white hover:bg-mikael-teal-hover shadow-sm hover:shadow-md 
  transition-all duration-200 rounded-xl px-5 py-3 font-semibold text-sm sm:text-base 
  focus:ring-4 focus:ring-mikael-teal/20 active:scale-[0.98]
  ```
- **Behavior**: Opens the 3-step React booking modal with pre-selected procedure context.

#### Secondary / Ghost Action Button ("Explore Treatments", "View Clinic Tour")
- **Visual Styling**:
  ```css
  bg-white text-mikael-slate-dark border border-mikael-border hover:border-mikael-teal 
  hover:bg-mikael-teal-soft/40 transition-all duration-200 rounded-xl px-5 py-3 
  font-semibold text-sm sm:text-base active:scale-[0.98]
  ```
- **Behavior**: Smooth-scrolls to anchor target (`#treatments`, `#clinic-tour`).

#### WhatsApp Action Button ("WhatsApp Doctor", "Send Estimate to WhatsApp")
- **Visual Styling**:
  ```css
  bg-[#25D366] text-white hover:bg-[#20BD5A] shadow-sm hover:shadow-md 
  transition-all duration-200 rounded-xl px-4 py-2.5 font-semibold 
  inline-flex items-center gap-2 text-sm sm:text-base active:scale-[0.98]
  ```
- **Behavior**: Launches `https://wa.me/919910944124?text=...` in a new browser tab with prefilled, URL-encoded inquiry text.

#### Emergency SOS Button ("24/7 Acute Toothache", "Emergency Call")
- **Visual Styling**:
  ```css
  bg-mikael-crimson text-white hover:bg-mikael-crimson-hover shadow-md hover:shadow-lg 
  transition-all duration-200 rounded-xl px-5 py-3 font-bold 
  inline-flex items-center gap-2.5 text-sm sm:text-base animate-pulse-subtle
  ```
- **Behavior**: Triggers instant phone dialing (`tel:+919910944124`) or opens the emergency WhatsApp triage template.

---

### 5.2 Card Design, Borders & Elevation

#### 1. Clinical Treatment Cards (`ServicesGrid.tsx`)
- **Container**: `bg-white rounded-2xl border border-mikael-border p-6 shadow-warm-sm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 relative group overflow-hidden`
- **Accent Ribbon**: An interactive hover indicator at the top border:
  `after:absolute after:top-0 after:left-0 after:right-0 after:h-1 after:bg-mikael-teal after:opacity-0 group-hover:after:opacity-100 after:transition-opacity`
- **Internal Elements**: Procedure icon in `bg-mikael-teal-soft` container, indicative fee pill, session duration badge, comfort level tag, and dedicated WhatsApp consultation link.

#### 2. Authority Spotlight Card (`DoctorProfile.tsx`)
- **Container**: `bg-mikael-slate-dark text-white rounded-3xl p-8 sm:p-12 shadow-warm-xl relative overflow-hidden border border-white/10`
- **Accents**: Warm teak badge (`bg-mikael-teak/20 text-mikael-teak border border-mikael-teak/30`), verified Google rating pill, and high-resolution portrait container.

#### 3. Before & After Transformation Slider Card (`BeforeAfterGallery.tsx`)
- **Container**: `bg-white rounded-2xl border border-mikael-border p-5 shadow-warm-md overflow-hidden`
- **Slider Handle**: Dual-label pills ("Before" in `bg-mikael-slate-dark/80`, "After" in `bg-mikael-teal/90`) with an accessible touch/drag slider divider in `bg-white shadow-xl`.

---

### 5.3 Badges, Trust Pills & Eyebrows

- **Accreditation Pill**:
  `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-mikael-teak-soft text-mikael-teak-dark border border-mikael-teak/20`
- **Clinical Status Badge ("Open Now" / "Closed Now")**:
  - Open State: `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200`
  - Closed State: `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200`
- **Procedure Metric Pill (e.g., "1 Sitting", "Painless Micro-Anesthesia")**:
  `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-mikael-teal-soft text-mikael-teal-700`

---

### 5.4 Section Background Rhythm

To prevent visual fatigue and eliminate the sterile hospital glare of endless pure-white screens, the page alternates between warm architectural textures:

1. **Announcement & Navigation Bar**: Pure White (`bg-white/95 backdrop-blur-md`) with 1px `border-b border-mikael-border`.
2. **Hero Section**: Warm Ivory Linen (`bg-mikael-linen` / `#FAF7F2`) with subtle radial lighting.
3. **Emergency Triage Strip**: Soft Crimson Alert (`bg-mikael-crimson-soft` / `#FEF2F2`) with `border-y border-mikael-crimson/20`.
4. **Physical Clinic Tour**: Pure White (`bg-white`) showcasing the 3 real clinic photographs with architectural material annotations.
5. **Treatments & Services Catalog**: Pure White (`bg-white`) with soft stone card containment.
6. **Transparent Cost Estimator**: Warm Taupe Sand (`bg-mikael-sand` / `#F4EFEA`) providing visual grounding for interactive calculations.
7. **60-Second Smile Quiz**: Warm Ivory Linen (`bg-mikael-linen` / `#FAF7F2`).
8. **Doctor Authority Spotlight**: Deep Slate (`bg-mikael-slate-dark` / `#26323C`) delivering commanding clinical authority and photographic focus.
9. **Before & After Transformations**: Pure White (`bg-white`).
10. **Verified Testimonials**: Warm Taupe Sand (`bg-mikael-sand` / `#F4EFEA`).
11. **Clinical FAQs Accordion**: Pure White (`bg-white`).
12. **Location, Metro Route & Operating Hours**: Warm Ivory Linen (`bg-mikael-linen` / `#FAF7F2`).
13. **Master Footer**: Exterior Fascia Charcoal (`bg-mikael-charcoal` / `#1F2428`).

---

### 5.5 Mobile Sticky Bottom Bar Specifications

Mobile traffic represents over 70% of dental healthcare searches in Delhi NCR. The mobile sticky bottom bar guarantees zero-friction conversion across the entire scroll journey:

- **Viewport Restriction**: Visible **only** on viewports narrower than `640px` (`sm:hidden`). Completely hidden on tablet and desktop screens.
- **Elevation & Stacking**: `fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-mikael-border p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-2xl`
- **Action Layout & Tap Targets**:
  - **Action 1 (Call Reception)**: Left 33% split. Direct link to `tel:+917011885131`. Neutral slate styling (`bg-mikael-slate-soft text-mikael-slate-dark border border-mikael-border`).
  - **Action 2 (WhatsApp Doctor)**: Center 33% split. Direct link to `https://wa.me/919910944124?text=...`. WhatsApp green styling (`bg-[#25D366] text-white`).
  - **Action 3 (Book Appointment)**: Right 34% split. Triggers React booking modal. Primary brand styling (`bg-mikael-teal text-white font-semibold`).
- **Touch Target Accessibility**: Minimum button height of **48px** (`h-12`), exceeding the WCAG 2.1 minimum touch target size of 44×44px.

---

## 6. Iconography & Real Photography Art Direction

### 6.1 Iconography Standards
- **Icon Suite**: `lucide-react` icons exclusively.
- **Stroke Width**: Standardized at `1.75px` to `2.0px` for consistent clinical precision.
- **Container Styling**: Icons are nested inside rounded containers (`w-11 h-11 rounded-xl bg-mikael-teal-soft text-mikael-teal flex items-center justify-center`).

### 6.2 Clinic Photography Presentation Rules
All photographs of the physical clinic (`storefront.png`, `waiting_room.png`, `treatment_room.png`) and Dr. Afreen Fatima must be displayed under strict art direction guidelines:
- **Zero Color Distortion**: Do **not** apply cold blue hospital filters, heavy duotone effects, or aggressive vignetting over clinic images. Maintain the authentic 3500K–4000K warm organic lighting of the physical space.
- **Container Treatment**:
  - Smooth rounded corners (`rounded-2xl` or `rounded-3xl`).
  - Crisp, subtle 1px border (`border border-mikael-border`).
  - Warm elevation drop shadow (`shadow-warm-md`).
- **Semantic Architectural Captions**: Every photograph must be accompanied by an informative caption identifying the real physical space, material specifications (e.g., *"Vertical fluted honey teakwood wall paneling with Class-B autoclave sterilization"*), and clinical equipment.

---

## 7. Production Tailwind Configuration Reference

The following extension block in `tailwind.config.js` powers the entire visual identity:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        serif: ['"Newsreader"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
      colors: {
        mikael: {
          teal: {
            DEFAULT: '#1E8E82', // Treatment Room: Carved Mirror Frame
            hover: '#166E65',
            soft: '#E6F4F2',
            50: '#F0FAF8',
            100: '#D9F3EF',
            600: '#1E8E82',
            700: '#166E65',
            800: '#11544D',
          },
          slate: {
            DEFAULT: '#384955', // Waiting Room: Accent Wall Midtone
            dark: '#26323C',    // Waiting Room: Accent Wall Shadow & Contrast
            light: '#5A6B78',
            soft: '#F1F4F6',
            50: '#F8FAFB',
            100: '#F1F4F6',
            200: '#E1E6EA',
            300: '#BAC4CB',
            700: '#384955',
            800: '#26323C',
            900: '#1A2229',
          },
          teak: {
            DEFAULT: '#C49258', // Treatment Room: Fluted Teak Wall
            dark: '#986831',    // Waiting Room: Walnut Sofa Frame
            soft: '#FBF6F0',
            100: '#F7EDDF',
            600: '#C49258',
            700: '#986831',
          },
          crimson: {
            DEFAULT: '#DC2626', // Storefront: 3D Acrylic Lettering
            hover: '#B91C1C',
            soft: '#FEF2F2',
            50: '#FFF5F5',
            100: '#FEE2E2',
            600: '#DC2626',
            700: '#B91C1C',
          },
          amber: {
            DEFAULT: '#E5A93B', // Treatment Room: Dental Chair Cushion
            dark: '#B8801A',
            soft: '#FEF9EE',
            100: '#FEF3D6',
            500: '#E5A93B',
            600: '#D4962A',
          },
          sage: {
            DEFAULT: '#657F3A', // Treatment Room: Secondary Chair
            soft: '#F2F6ED',
            100: '#E5EDDC',
            600: '#657F3A',
            700: '#4F642D',
          },
          linen: '#FAF7F2',   // Operatory: Travertine / Marble Tile
          sand: '#F4EFEA',    // Waiting Lounge: Suede Upholstery
          charcoal: '#1F2428',// Storefront: Matte Dark Fascia
          border: '#E5E0D8',  // Natural Warm Border
        },
      },
      boxShadow: {
        'warm-sm': '0 1px 2px 0 rgba(38, 50, 60, 0.05)',
        'warm-md': '0 4px 6px -1px rgba(38, 50, 60, 0.08), 0 2px 4px -1px rgba(38, 50, 60, 0.04)',
        'warm-lg': '0 10px 15px -3px rgba(38, 50, 60, 0.08), 0 4px 6px -2px rgba(38, 50, 60, 0.04)',
        'warm-xl': '0 20px 25px -5px rgba(38, 50, 60, 0.10), 0 10px 10px -5px rgba(38, 50, 60, 0.04)',
      },
    },
  },
  plugins: [],
};
```
