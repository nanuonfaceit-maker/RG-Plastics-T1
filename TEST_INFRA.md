# Test Infrastructure & Opaque-Box E2E Testing Guide: Mikael Dental Clinic

## 1. Executive Summary & Testing Philosophy

The automated test infrastructure for **Mikael Dental Clinic** is architected to guarantee deterministic, opaque-box, requirement-driven verification across all public patient touchpoints, appointment reservation workflows, WhatsApp automated messaging integrations, and architectural design tokens.

### Opaque-Box Requirement-Driven Strategy
- **Decoupled from Transient Internal State**: Tests treat UI components and data services as black boxes, verifying inputs, visible DOM structures, accessible aria semantics, generated external URLs, and clinical triage flows without relying on brittle private implementation hooks.
- **Pure In-Memory Isolation & Zero Network Flakiness**: The test harness executes directly within Node.js using React Server-Side static markup rendering and in-memory transpilation (`esbuild`). Tests run with zero external HTTP latency, zero live Meta WhatsApp API dependencies, and zero headless browser flakiness.
- **Sub-Second Deterministic Execution**: All 103 automated test cases execute end-to-end in ~400ms via `node scratch/test_e2e_dental.mjs`.

---

## 2. Test Execution Environment & Toolchain

### Runner Environment
- **Runtime**: Node.js (v20+; validated on Node.js v24.19.0).
- **Test Framework**: Native Node.js test runner (`node:test`, `describe`, `it`).
- **Assertion Library**: Native Node.js strict assertions (`node:assert/strict`).
- **JSX/TSX Transpiler**: `esbuild` in-memory CommonJS bundling (packaged via Vite/Vite ecosystem).
- **SSR Virtual DOM Engine**: `react-dom/server` (`renderToStaticMarkup`) for high-fidelity HTML and component markup evaluation.
- **SSR Environment Polyfill**: Lightweight global mock for browser-only CSS layout queries (`globalThis.CSS = { supports: () => false }`) ensuring safe server rendering of modern scroll-driven animations without DOMException crashes.

### Single Canonical Execution Command
```bash
node scratch/test_e2e_dental.mjs
```

---

## 3. Comprehensive Feature Inventory (15 Core Areas)

| # | Feature Area | Primary Component(s) | Source File | Contract / Requirement | Tier 1 Tests |
|---|--------------|----------------------|-------------|------------------------|--------------|
| 1 | **Navbar** | `Navbar`, `ScrollProgressBar`, `ClinicStatusBadge` | `src/dental/components/Navbar.tsx` | R3, R5, PROJECT § 4 | 6 tests |
| 2 | **Hero Section** | `HeroSection`, `ScrollReveal` | `src/dental/components/HeroSection.tsx` | R2, R3, PROJECT § 5 | 6 tests |
| 3 | **Emergency Triage** | `EmergencyBanner`, `EMERGENCY_STEPS` | `src/dental/components/EmergencyBanner.tsx` | R3, R4, PROJECT § 6 | 5 tests |
| 4 | **Clinic Tour** | `ClinicTour`, `CLINIC_PHOTOS` | `src/dental/components/ClinicTour.tsx` | R2, R3, PROJECT § 7 | 5 tests |
| 5 | **Services Grid** | `ServicesGrid`, `TREATMENTS` | `src/dental/components/ServicesGrid.tsx` | R3, R4, PROJECT § 8 | 6 tests |
| 6 | **Cost Estimator** | `CostEstimator`, `COST_ITEMS` | `src/dental/components/CostEstimator.tsx` | R3, R4, PROJECT § 9 | 6 tests |
| 7 | **Smile Quiz** | `SmileQuiz`, `QUIZ_QUESTIONS` | `src/dental/components/SmileQuiz.tsx` | R3, R4, PROJECT § 10 | 5 tests |
| 8 | **Doctor Profile** | `DoctorProfile`, `CLINIC_INFO` | `src/dental/components/DoctorProfile.tsx` | R3, PROJECT § 11 | 5 tests |
| 9 | **Before/After Gallery** | `BeforeAfterGallery`, `BEFORE_AFTER_CASES` | `src/dental/components/BeforeAfterGallery.tsx` | R3, PROJECT § 12 | 5 tests |
| 10 | **Testimonials** | `TestimonialsSection`, `TESTIMONIALS` | `src/dental/components/TestimonialsSection.tsx` | R3, PROJECT § 13 | 5 tests |
| 11 | **FAQ Section** | `FAQSection` | `src/dental/components/FAQSection.tsx` | R3, PROJECT § 14 | 5 tests |
| 12 | **Location & Hours** | `LocationHours`, `ClinicStatusBadge` | `src/dental/components/LocationHours.tsx` | R3, PROJECT § 15 | 5 tests |
| 13 | **Booking Modal** | `BookingModal` | `src/dental/components/BookingModal.tsx` | R3, R4, PROJECT § 16 | 5 tests |
| 14 | **Mobile Sticky Bar** | `MobileStickyBar` | `src/dental/components/MobileStickyBar.tsx` | R3, R5, PROJECT § 17 | 5 tests |
| 15 | **WhatsApp Link Format** | `createWhatsAppBookingUrl`, `getTreatmentWhatsAppUrl`, `getEmergencyWhatsAppUrl` | `src/dental/dentalData.ts` | R4, PROJECT § 18 | 5 tests |

---

## 4. Tiered Testing Architecture & Thresholds

The automated test suite (`scratch/test_e2e_dental.mjs`) is organized into four distinct tiers of testing depth, supplemented by an architectural integrity validation tier:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        MIKAEL DENTAL E2E SUITE                         │
├────────────────────────────────────────────────────────────────────────┤
│  Tier 1: Feature Coverage (79 tests)                                   │
│  ├── Navbar (6)              ├── Clinic Tour (5)   ├── Services (6)    │
│  ├── Hero Section (6)        ├── Emergency (5)     ├── Estimator (6)   │
│  ├── Smile Quiz (5)          ├── Doctor Bio (5)    ├── Gallery (5)     │
│  ├── Testimonials (5)        ├── FAQ (5)           ├── Location (5)    │
│  ├── Booking Modal (5)       ├── Sticky Bar (5)    ├── WhatsApp (5)    │
├────────────────────────────────────────────────────────────────────────┤
│  Tier 2: Boundary & Corner Cases (8 tests)                             │
│  ├── Empty form validation   ├── Indian phone sanitization             │
│  ├── Non-standard options    ├── UTF-8 Hindi / emoji URL encoding      │
│  ├── Viewport <640px classes ├── Zero / Full selection cost sums       │
│  └── IST operating schedule boundary transitions                       │
├────────────────────────────────────────────────────────────────────────┤
│  Tier 3: Cross-Feature Combinations (6 tests)                          │
│  ├── Quiz completion -> WhatsApp message synthesis                    │
│  ├── Service card select -> Prefilled treatment WhatsApp link          │
│  ├── Cost Estimator multi-select -> Aggregate WhatsApp itemization     │
│  ├── Doctor profile -> Direct consult CTA message                      │
│  ├── Emergency Banner -> Urgent booking modal prefilled flow           │
│  └── Services Grid flagship cards -> Booking modal title flow          │
├────────────────────────────────────────────────────────────────────────┤
│  Tier 4: Real-World Acceptance Scenarios (4 tests)                     │
│  ├── Scenario 4.1: Acute toothache emergency triage journey            │
│  ├── Scenario 4.2: High-value dental implant consultation flow         │
│  ├── Scenario 4.3: Sunday off-hours inquiry journey                    │
│  └── Scenario 4.4: Dental anxiety patient reassurance flow             │
├────────────────────────────────────────────────────────────────────────┤
│  Architectural Integrity: Tailwind Design Tokens Contract (6 tests)    │
│  ├── mikael-teal (#1E8E82)   ├── mikael-slate (#384955)                │
│  ├── mikael-teak (#C49258)   ├── mikael-crimson (#DC2626)              │
│  ├── mikael-amber (#E5A93B)  └── Restored amber-400 (#fbbf24)          │
└────────────────────────────────────────────────────────────────────────┘
```

### Coverage Thresholds vs. Actual Results

| Testing Tier | Mandated Threshold | Actual Implemented | Passing | Pass Rate | Status |
|---|---|---|---|---|---|
| **Tier 1: Feature Coverage** | >= 5 tests per area (>= 75 total) | 79 tests | 79 | 100% | **PASSED** |
| **Tier 2: Boundary & Corner Cases** | >= 5 edge cases | 8 tests | 8 | 100% | **PASSED** |
| **Tier 3: Cross-Feature Combinations** | >= 4 journeys | 6 tests | 6 | 100% | **PASSED** |
| **Tier 4: Real-World Scenarios** | >= 3 end-to-end flows | 4 tests | 4 | 100% | **PASSED** |
| **Architectural Integrity** | Strict token conformance | 6 tests | 6 | 100% | **PASSED** |
| **Total Test Suite** | **>= 87 tests** | **103 tests** | **103** | **100%** | **PASSED** |

---

## 5. Authoritative Contracts & Sources of Truth

### A. WhatsApp Link Generation Contract (`PROJECT.md § Interface Contracts`)
1. **Base URL Format**: `https://wa.me/919910944124?text=${encodeURIComponent(message)}`
2. **Director Phone**: `919910944124` (Dr. Afreen Fatima)
3. **Secondary Helpline**: `+91 70118 83131` / `917011883131`
4. **Message Templates Asserted**:
   - General enquiry template
   - Treatment-specific template with starting price
   - Emergency toothache triage template with `🚨 *DENTAL EMERGENCY ALERT*` prefix
   - Appointment booking template with structured markdown fields (Name, Phone, Treatment, Date, Window)
   - Cost estimator export with itemized bullet points and aggregate starting total

### B. Color Tokens Contract (`PROJECT.md § Color Tokens Contract`)
- `mikael-teal`: `#1E8E82` (hover `#166E65`) — Verified
- `mikael-slate`: `#384955` (dark `#26323C`) — Verified
- `mikael-teak`: `#C49258` (dark `#986831`) — Verified
- `mikael-crimson`: `#DC2626` (hover `#B91C1C`) — Verified
- `mikael-amber`: `#E5A93B` (soft `#FEF9EE`) — Verified
- Standard Tailwind `amber-400`: `#fbbf24` (restored, zero collision with Catppuccin) — Verified

### C. Zero Fabrication Standards (`ORIGINAL_REQUEST.md § Acceptance Criteria`)
- Doctor verified: Dr. Afreen Fatima (Founder & Lead Dental Surgeon, 10+ Yrs Exp).
- Address verified: 7317-7318, Babu Ram Solanki Marg, near Mezban Restaurant, Opposite Fauji Dhaba, Aram Nagar, Paharganj, New Delhi, Delhi 110055.
- Operating Hours verified: Mon–Sat 10:00 AM – 9:00 PM, Sunday 10:00 AM – 5:00 PM, 24/7 on-call emergency triage.
- Testimonials verified: 5 real Google reviews (Joe Payne, Owais Ahmad, Kanishka Bidlan, Shilpi Nagar, Meraj Ahamad).

---

## 6. Verification and Maintenance

To verify the test suite at any point:
```bash
# Run the complete test suite
node scratch/test_e2e_dental.mjs

# Run with Node.js built-in spec reporter
node --test-reporter=spec scratch/test_e2e_dental.mjs
```
The test suite is completely independent of external servers, APIs, or database connections. All tests are isolated, stateless, and safe for continuous integration.
