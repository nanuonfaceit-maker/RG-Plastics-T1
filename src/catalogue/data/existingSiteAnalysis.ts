export interface DesignProblemFinding {
  id: string;
  number: number; // 1..6 matching R1 bullets
  title: string;
  summary: string;
  observations: ReadonlyArray<{
    component: string;
    filePath: string;
    lines: string;
    evidence: string;
    impact: string;
  }>;
}

export const EXISTING_SITE_PROBLEMS: ReadonlyArray<DesignProblemFinding> = [
  {
    id: 'density-overcrowding',
    number: 1,
    title: 'Excessive content and UI elements concentrated in small areas',
    summary:
      'High-priority surfaces—including the sticky header, hero viewport, doctor portrait, flagship service cards, and overall vertical page flow—pack competing badges, micro-strips, overlays, and action triggers into tightly bounded containers.',
    observations: [
      {
        component: 'Navbar',
        filePath: 'src/dental/components/Navbar.tsx',
        lines: '118-240',
        evidence:
          'Stacks a fixed ScrollProgressBar (line 118), a two-column dark utility strip with live ClinicStatusBadge, address, pulsing emergency button, and Class-B badge (lines 121-144), and a main bar containing a monogram box, serif brand title, monospace "Paharganj" pill (line 163), subtitle (line 167), 5 uppercase nav links (lines 174-185), and 3 distinct CTAs: Phone, WhatsApp, and Book Visit (lines 188-216).',
        impact:
          'Header chrome consumes excessive above-the-fold height and creates immediate visual competition on 1024px–1280px laptop viewports before the patient reads the primary value proposition.',
      },
      {
        component: 'HeroSection',
        filePath: 'src/dental/components/HeroSection.tsx',
        lines: '20-174',
        evidence:
          'Left column (lines 23-118) stacks a 3-part eyebrow credential strip (lines 26-40), H1 + paragraph (lines 43-50), a 3-column pillar ribbon (lines 53-78), 2 primary/secondary buttons (lines 81-100), and 2 text links (lines 103-117). Right column (lines 125-169) wraps an aspect-[4/3] operatory photo with a dark bottom text overlay (lines 136-145), an embedded 5-star Joe Payne review card (lines 149-162), and an hours micro-strip (lines 165-168) inside one bordered card.',
        impact:
          'More than 10 distinct typographic blocks, icons, badges, and calls-to-action compete simultaneously inside a single above-the-fold screen.',
      },
      {
        component: 'DoctorProfile',
        filePath: 'src/dental/components/DoctorProfile.tsx',
        lines: '20-74',
        evidence:
          'Overlays a backdrop-blur-md dark caption card with 4 text rows—including an amber "BDS · Fellowship in Face PRP & Micro-Needling" pill (lines 32-39)—over the lower third of Dr. Afreen\'s 3:4 portrait, stacks a 3-column metrics strip below (lines 43-60), and repeats the exact same credential pill at lines 71-73.',
        impact:
          'Crowds the portrait frame with dark overlay chrome and duplicates credential metadata within the same two-column grid.',
      },
      {
        component: 'ServicesGrid',
        filePath: 'src/dental/components/ServicesGrid.tsx',
        lines: '54-190',
        evidence:
          'Each of the two flagship procedure cards (lines 54-119 and 124-190) packs a category pill + monospace price chip (lines 56-63), H3 + description (lines 65-72), a 2-column spec divider (lines 75-84), 4 checkmark benefit rows (lines 87-96), and 2 footer buttons (lines 100-118) inside a single card.',
        impact:
          'Turns each treatment card into a dense mini-landing-page, slowing side-by-side comparison between Root Canal Therapy and Dental Implants.',
      },
      {
        component: 'MikaelDentalApp',
        filePath: 'src/dental/MikaelDentalApp.tsx',
        lines: '77-244',
        evidence:
          'Concatenates 13 consecutive bands in one continuous scroll: Navbar, HeroSection, EmergencyBanner, ClinicTour, ServicesGrid, CostEstimator, SmileQuiz, DoctorProfile, BeforeAfterGallery, TestimonialsSection, FAQSection, LocationHours, a 4-column footer (lines 136-232), plus MobileStickyBar (lines 242-244).',
        impact:
          'Creates cumulative information fatigue, especially for anxious patients seeking fast clarity on a single concern.',
      },
    ],
  },
  {
    id: 'spacing-hierarchy',
    number: 2,
    title: 'Poor spacing and inconsistent visual hierarchy',
    summary:
      'Vertical rhythm, CTA color semantics, eyebrow scales, and micro-typography vary unpredictably across sections, eroding a clear visual priority order.',
    observations: [
      {
        component: 'LocationHours',
        filePath: 'src/dental/components/LocationHours.tsx',
        lines: '16-25',
        evidence:
          'Lines 17-18 render an empty `<p className="text-xs font-semibold tracking-wide uppercase text-mikael-teal">` element inside a `space-y-3` header block directly above the H2 (line 19).',
        impact:
          'Introduces unintended dead vertical whitespace above the section heading and breaks the eyebrow pattern shared by all sibling sections.',
      },
      {
        component: 'Cross-Section Primary CTAs',
        filePath: 'src/dental/components/HeroSection.tsx',
        lines: '81-100',
        evidence:
          'Primary conversion triggers shift color identity without semantic distinction: `bg-mikael-teal` (HeroSection.tsx:84, BookingModal.tsx:437), `bg-mikael-slate-dark` (Navbar.tsx:211, ServicesGrid.tsx:103,173, DoctorProfile.tsx:128, BeforeAfterGallery.tsx:171, MobileStickyBar.tsx:39), `bg-mikael-crimson` (EmergencyBanner.tsx:36), and `#25D366` WhatsApp green (CostEstimator.tsx:203, SmileQuiz.tsx:198, FAQSection.tsx:141, BookingModal.tsx:444).',
        impact:
          'Prevents patients from building instant visual recognition of the primary booking action versus secondary messaging channels.',
      },
      {
        component: 'Section Padding & Eyebrow Scale',
        filePath: 'src/dental/components/DoctorProfile.tsx',
        lines: '67-70',
        evidence:
          'DoctorProfile uses `text-[11px] font-bold tracking-widest uppercase` (line 68), whereas ClinicTour (line 58), ServicesGrid (line 32), CostEstimator (line 41), SmileQuiz (line 67), TestimonialsSection (line 14), and FAQSection (line 63) use `text-xs font-semibold tracking-wide uppercase`. Meanwhile vertical section padding fluctuates between `pt-8 pb-12` (HeroSection.tsx:18), `py-8` (EmergencyBanner.tsx:14), `py-12 sm:py-16 lg:py-28` (middle sections), and `py-14` (MikaelDentalApp.tsx:136).',
        impact:
          'Subtle spacing and typographic scale drift weakens page-level cadence and structural polish.',
      },
      {
        component: 'Micro-Label Proliferation & Heading Drift',
        filePath: 'src/dental/components/BookingModal.tsx',
        lines: '467-469',
        evidence:
          'Components rely heavily on sub-12px `text-[10px]` and `text-[11px]` labels for key metadata (Navbar.tsx:121,163,167; HeroSection.tsx:138,154,159,165; DoctorProfile.tsx:35,38,48,54,58; ServicesGrid.tsx:57,77,127,147,251; CostEstimator.tsx:130,134,147; FAQSection.tsx:92; LocationHours.tsx:40,90,117,128). In BookingModal.tsx, the confirmation `<h2>` switches from `font-serif` (line 256) to `font-bold` sans-serif (line 467).',
        impact:
          'Reduces scannability on dense cards and breaks typographic continuity inside the booking flow.',
      },
    ],
  },
  {
    id: 'generic-patterns',
    number: 3,
    title: 'Generic AI-generated layouts and repetitive component patterns',
    summary:
      'Almost every band follows the same SaaS landing-page formula: centered eyebrow-heading-subtitle intro, 12-column split, ScrollReveal slide-in, and identical card grids.',
    observations: [
      {
        component: 'Centered Section Header Boilerplate',
        filePath: 'src/dental/components/ServicesGrid.tsx',
        lines: '31-41',
        evidence:
          'Seven separate sections—ClinicTour.tsx:57-67, ServicesGrid.tsx:31-41, CostEstimator.tsx:40-55, SmileQuiz.tsx:66-76, BeforeAfterGallery.tsx:21-31, FAQSection.tsx:62-72, and LocationHours.tsx:16-25—repeat the exact `<ScrollReveal direction="up" className="text-center ... space-y-3">` + teal eyebrow + `text-3xl sm:text-4xl lg:text-5xl font-serif` H2 + `text-sm sm:text-base` subtitle template.',
        impact:
          'Flattens editorial pacing by forcing clinical tours, pricing, quizzes, FAQs, and transit info through one repetitive visual template.',
      },
      {
        component: 'Repetitive 12-Column Asymmetric Splits',
        filePath: 'src/dental/components/ClinicTour.tsx',
        lines: '106-135',
        evidence:
          'Repeats `grid lg:grid-cols-12` (or `md:grid-cols-12`) across 6 sections: HeroSection.tsx:20 (7/5), ClinicTour.tsx:106 (7/5), CostEstimator.tsx:92 (7/5), DoctorProfile.tsx:16 (5/7), BeforeAfterGallery.tsx:91 (7/5), and LocationHours.tsx:28 (6/6).',
        impact:
          'Creates structural monotony across sections regardless of whether the content is architectural photography, fee selection, or map coordinates.',
      },
      {
        component: 'ScrollReveal Choreography & Duplicated Mobile Selects',
        filePath: 'src/dental/components/ScrollReveal.tsx',
        lines: '14-105',
        evidence:
          'Wraps nearly every section header, column, and card in `<ScrollReveal direction="up|left|right">` (e.g., HeroSection.tsx:23,121; EmergencyBanner.tsx:16; ClinicTour.tsx:57; ServicesGrid.tsx:31,53,123; FAQSection.tsx:62,79,126). Simultaneously, ClinicTour.tsx:70-103, ServicesGrid.tsx:203-228, CostEstimator.tsx:58-89, and BeforeAfterGallery.tsx:35-65 duplicate desktop button bars with mobile `<select>` dropdowns.',
        impact:
          'Produces a synthetic, template-assembled scroll cadence and inconsistent mobile-vs-desktop navigation affordances.',
      },
      {
        component: 'Template Clichés (Cost Calculator, Review Grid, 4-Col Footer)',
        filePath: 'src/dental/MikaelDentalApp.tsx',
        lines: '102-232',
        evidence:
          'Line 102 literally comments `{/* Aspen Dental Style Cost Calculator */}`; TestimonialsSection.tsx:41-88 renders a standard 3-column card grid with circular initials avatars (line 70), 5 amber stars (lines 50-53), and green "Google Review" pills (lines 55-58); MikaelDentalApp.tsx:136-232 closes with a conventional 4-column dark footer.',
        impact:
          'Makes an authentic neighborhood clinical practice feel like a generic generated SaaS/healthcare boilerplate.',
      },
    ],
  },
  {
    id: 'decorative-overuse',
    number: 4,
    title: 'Overuse of cards, borders, shadows, gradients, and decorative elements',
    summary:
      'Nested rounded boxes, hairline section dividers, drop shadows, backdrop blurs, pulsing indicator dots, and badge pills wrap content layers in redundant chrome.',
    observations: [
      {
        component: 'Nested Card-in-Card Containment',
        filePath: 'src/dental/components/SmileQuiz.tsx',
        lines: '79-192',
        evidence:
          'Wraps `bg-mikael-charcoal rounded-xl border shadow-lg` (line 79) around bordered `rounded-xl` option cards (lines 122-126) and a `bg-mikael-slate-dark/80 rounded-xl border` results card (line 174) containing 3 nested `bg-mikael-charcoal rounded-lg border` sub-cards (lines 179-190). Similar nesting appears in HeroSection.tsx:125-169, DoctorProfile.tsx:20-61, BeforeAfterGallery.tsx:90-181, and LocationHours.tsx:34-162 (5 separate dark cards).',
        impact:
          'Box-within-box framing adds heavy visual borders that obscure content hierarchy rather than organizing it.',
      },
      {
        component: 'Pervasive Borders, Shadows, Blurs & Gradients',
        filePath: 'src/dental/components/ScrollProgressBar.tsx',
        lines: '26-38',
        evidence:
          'Uses a multi-stop `bg-gradient-to-r from-mikael-teal via-mikael-teal-hover to-mikael-amber` progress bar (line 32), dark image scrim gradients in HeroSection.tsx:136 (`bg-gradient-to-t from-mikael-charcoal/85`) and ClinicTour.tsx:119 (`bg-gradient-to-t from-black/75`), and `backdrop-blur-md`/`backdrop-blur-xs` overlays across Navbar.tsx:119, DoctorProfile.tsx:32, BeforeAfterSlider.tsx:65,85,113, BookingModal.tsx:228,428, and MobileStickyBar.tsx:11.',
        impact:
          'Soft blurs, gradients, and ubiquitous `rounded-xl border shadow-*` boxes dilute architectural crispness and surface contrast.',
      },
      {
        component: 'Pulsing Status Dots & Pill-Badge Proliferation',
        filePath: 'src/dental/components/ClinicStatusBadge.tsx',
        lines: '59-97',
        evidence:
          'Combines simultaneous `animate-ping` / `animate-pulse` dots in ClinicStatusBadge.tsx:62,94, Navbar.tsx:134, and EmergencyBanner.tsx:21 with status/category pills across Navbar.tsx:163, DoctorProfile.tsx:35,71, ServicesGrid.tsx:57,60,127,130,242, CostEstimator.tsx:51,130,134, TestimonialsSection.tsx:55, and BeforeAfterGallery.tsx:116,135,147.',
        impact:
          'Continuous ambient animation and pill clutter compete with calm medical reassurance.',
      },
    ],
  },
  {
    id: 'typography-colour-identity',
    number: 5,
    title: 'Typography and colour combinations that lack a distinctive identity',
    summary:
      'The site mixes a generic editorial-SaaS serif/sans pairing and unstyled system monospace with a fragmented multi-theme stylesheet and borderline small-text teal contrast.',
    observations: [
      {
        component: 'Generic Font Pairing & Default System Monospace',
        filePath: 'tailwind.config.js',
        lines: '6-9',
        evidence:
          'Configures `Plus Jakarta Sans` + `Newsreader` (loaded in index.html:29) while leaving all `font-mono` badges, prices, and clinic timings (Navbar.tsx:163,195; HeroSection.tsx:138; ServicesGrid.tsx:60,130,242; CostEstimator.tsx:144,192; LocationHours.tsx:98,102) on Tailwind\'s default system monospace fallback.',
        impact:
          'Produces a familiar AI-editorial aesthetic without bespoke typographic character or cohesive technical/numeral styling.',
      },
      {
        component: 'Fragmented Multi-Theme Config & Global Selection Token',
        filePath: 'tailwind.config.js',
        lines: '11-189',
        evidence:
          'Bundles three unrelated color systems—`tally` (`#004b6e`/`#fed843`, lines 12-31), `mikael` (`#1E8E82`/`#384955`/`#FAF7F2`, lines 33-93), and `ctp` Catppuccin Mocha (`#1e1e2e`/`#cba6f7`, lines 95-122)—alongside global `--tally-*` CSS variables and `::selection { background-color: #fed843 }` in src/index.css:5-16,92-95. Components also mix `mikael-*` tokens with `stone-*`, `slate-*`, `emerald-*`, `amber-*`, and hardcoded `#25D366` WhatsApp green.',
        impact:
          'Dilutes brand discipline and leaks unrelated theme tokens (such as Tally yellow selection) into the global stylesheet.',
      },
      {
        component: 'Predictable Surface Alternation & WCAG Contrast Failures',
        filePath: 'src/dental/components/HeroSection.tsx',
        lines: '27-73',
        evidence:
          'Alternates light/warm/dark backgrounds mechanically across all 12 bands while using `text-mikael-teal` (`#1E8E82`) on `#FFFFFF`—yielding ~4.01:1 contrast, below WCAG 2.1 AA 4.5:1 for small normal text—on `text-xs` and `text-[11px]` eyebrows and labels (HeroSection.tsx:27,55,63,71,106; ClinicTour.tsx:58,138; ServicesGrid.tsx:32,57,82,254; CostEstimator.tsx:41,98; FAQSection.tsx:63,92; LocationHours.tsx:45,90).',
        impact:
          'Degrades legibility on small metadata/eyebrow labels and creates an unmemorable visual signature.',
      },
    ],
  },
  {
    id: 'unnecessary-complexity',
    number: 6,
    title: 'Sections that feel unnecessarily complicated or visually overwhelming',
    summary:
      'Interactive calculators, mid-page multi-step wizards, multi-stage booking modals, and dual-mode stock-photo sliders add cognitive friction where clear tables and direct booking would serve patients faster.',
    observations: [
      {
        component: 'CostEstimator',
        filePath: 'src/dental/components/CostEstimator.tsx',
        lines: '11-231',
        evidence:
          'Constructs a 2-column e-commerce cart interface with 5 category filters (lines 15, 58-89), 8 multi-line toggle cards with EMI pills (lines 100-153), and a sticky dark summary panel with AnimatedCounter and scrollable selections (lines 157-224), even though the disclaimer at line 52 states "Exact fee determined during clinical examination."',
        impact:
          'Forces patients into multi-click cart assembly just to inspect indicative starting fee ranges.',
      },
      {
        component: 'SmileQuiz',
        filePath: 'src/dental/components/SmileQuiz.tsx',
        lines: '30-230',
        evidence:
          'Places a dark-mode 3-step interactive triage questionnaire with segmented progress bars, 2x2 option cards, and a 3-card results matrix (lines 62-227) ahead of DoctorProfile in MikaelDentalApp.tsx:108-115, even though every option funnels to standard treatments (lines 10-28).',
        impact:
          'Interrupts mid-page reading flow with decision fatigue before establishing Dr. Afreen Fatima\'s clinical authority.',
      },
      {
        component: 'BookingModal',
        filePath: 'src/dental/components/BookingModal.tsx',
        lines: '47-458',
        evidence:
          'Requires 3 sequential steps (`["Appointment", "Your details", "Review"]`, line 47), 6 inputs/controls, consent confirmation, a sticky frosted footer (lines 428-458), and split submission actions (`Confirm via WhatsApp` vs. `Request a call`, lines 444-451) primarily to launch a pre-filled `wa.me` link.',
        impact:
          'Introduces multi-step form friction for anxious patients who simply want a quick slot or WhatsApp message.',
      },
      {
        component: 'BeforeAfterGallery & BeforeAfterSlider',
        filePath: 'src/dental/components/BeforeAfterGallery.tsx',
        lines: '34-180',
        evidence:
          'Combines 3 case tabs (lines 34-65), a 2-mode toggle (`Interactive Slider` vs. `Side-by-Side`, lines 67-86), and a custom pointer/range slider (`BeforeAfterSlider.tsx:43-110`), while `BEFORE_AFTER_CASES` in `src/dental/dentalData.ts:275-296` loads external `images.unsplash.com` stock photography—contradicting ClinicTour.tsx:65 ("No stock imagery or generic 3D renders").',
        impact:
          'Over-engineered comparison chrome around external stock photos undermines clinical authenticity.',
      },
      {
        component: 'ClinicTour',
        filePath: 'src/dental/components/ClinicTour.tsx',
        lines: '70-175',
        evidence:
          'Packs space switcher tabs/select (lines 70-103), a full-bleed photo with dark gradient, badge, title, and caption overlay (lines 109-132), plus a 4-row architectural specification table and Est. 2018 footer bar (lines 135-173) into one dense split widget.',
        impact:
          'Compresses an architectural photo gallery and technical spec sheet into a single visually heavy block.',
      },
    ],
  },
];
