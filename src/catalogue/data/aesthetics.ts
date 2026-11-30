export type AestheticId =
  | 'swiss-grid'
  | 'editorial-minimalism'
  | 'modern-corporate'
  | 'brutalist'
  | 'scandinavian-minimalism'
  | 'luxury-premium'
  | 'japanese-minimalism'
  | 'modernist-typography'
  | 'contemporary-agency'
  | 'soft-minimalism'
  | 'industrial-architectural'
  | 'high-end-saas';

export interface AestheticPalette {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  border: string;
  swatches: ReadonlyArray<{ label: string; hex: string; role: string }>;
}

export interface AestheticDirection {
  id: AestheticId;
  order: number; // 1..12
  name: string; // Exact required R2 name
  shortDescription: string;
  personality: string;
  typography: {
    displayFont: string;
    bodyFont: string;
    monoFont: string;
    scaleNotes: string;
  };
  palette: AestheticPalette;
  layoutPhilosophy: string;
  navAndButtonStyle: string;
  cardAndComponentTreatment: string;
  structuralArchetype: {
    navVariant:
      | 'ruled-bar'
      | 'editorial-center'
      | 'utility-sticky'
      | 'bordered-cells'
      | 'airy-minimal'
      | 'brass-split'
      | 'washi-hairline'
      | 'numbered-index'
      | 'dot-compact'
      | 'pill-quiet'
      | 'technical-tabs'
      | 'saas-bar';
    heroVariant:
      | 'swiss-12col'
      | 'asymmetric-magazine'
      | 'corporate-band'
      | 'poster-split'
      | 'daylight-centered'
      | 'dark-gallery'
      | 'ma-spine'
      | 'oversized-type'
      | 'color-block'
      | 'soft-oasis'
      | 'blueprint-zone'
      | 'bento-hero';
    servicesVariant:
      | 'spec-table'
      | 'ruled-index'
      | 'cards-2x2'
      | 'brutal-rows'
      | 'borderless-list'
      | 'dark-menu'
      | 'minimal-spine'
      | 'giant-numerals'
      | 'bento-blocks'
      | 'oat-pills'
      | 'schedule-board'
      | 'saas-bento';
    proofVariant:
      | 'split-4-8'
      | 'pullquote-marginalia'
      | 'trust-panel'
      | 'sticker-box'
      | 'lounge-50-50'
      | 'dark-dossier'
      | 'centered-vignette'
      | 'type-wall'
      | 'cobalt-band'
      | 'soft-hospitality'
      | 'caption-plate'
      | 'bento-trust';
    footerVariant:
      | 'coordinate-ledger'
      | 'colophon'
      | 'enterprise-4col'
      | 'marquee-blocks'
      | 'quiet-3col'
      | 'brass-boutique'
      | 'single-hairline'
      | 'monumental-wordmark'
      | 'agency-split'
      | 'rounded-soft'
      | 'title-block'
      | 'product-4col';
  };
}

export const AESTHETIC_DIRECTIONS: ReadonlyArray<AestheticDirection> = [
  {
    id: 'swiss-grid',
    order: 1,
    name: 'Swiss International / Swiss Grid',
    shortDescription:
      'Objective 12-column mathematical grid, 1px hairline divisions, zero border-radius, and signal-red clinical clarity.',
    personality:
      'Clinical precision without coldness: an empirical, daylight-bright Swiss medical dossier where fees, timings, and doctor credentials read like an exact specification sheet.',
    typography: {
      displayFont: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      bodyFont: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Tight-tracked Inter grotesk display (clamp(1.75rem, 1rem + 3vw, 3.5rem), line-height 1.04) paired with 0.9375rem–1rem body copy and IBM Plex Mono tabular numerals for INR fees and coordinates.',
    },
    palette: {
      bg: '#F5F5F1',
      surface: '#FFFFFF',
      ink: '#111111',
      muted: '#52524E',
      accent: '#C42018',
      accentInk: '#FFFFFF',
      border: '#C8C8C1',
      swatches: [
        { label: 'Chalk Paper', hex: '#F5F5F1', role: 'Primary grid canvas (ink contrast 17.28:1)' },
        { label: 'Sheet White', hex: '#FFFFFF', role: 'Data table & card surface (ink contrast 18.88:1)' },
        { label: 'Carbon Ink', hex: '#111111', role: 'Primary headlines, rules, and body copy' },
        { label: 'Graphite Muted', hex: '#52524E', role: 'Secondary metadata & captions (7.18:1 on bg)' },
        { label: 'Signal Vermilion', hex: '#C42018', role: 'Primary CTA fill & index markers (5.38:1 on bg, 5.89:1 with #FFFFFF)' },
        { label: 'Hairline Stone', hex: '#C8C8C1', role: '1px structural column & row dividers' },
      ],
    },
    layoutPhilosophy:
      'Constructs every band on a visible 12-column orthogonal grid with flush-left alignment, 0px border radii, and strict horizontal hairline rules replacing floating cards.',
    navAndButtonStyle:
      'Ruled single-row header separated into coordinate cells with a compact, sharp-cornered signal-red primary booking rectangle and crisp monochrome phone/WhatsApp links.',
    cardAndComponentTreatment:
      'Eliminates rounded shadows in favor of tabular specification rows for treatments and pricing, plus an asymmetric 4/8 split pairing Dr. Afreen\'s unobstructed portrait with structured practice pillars and a coordinate-ledger footer.',
    structuralArchetype: {
      navVariant: 'ruled-bar',
      heroVariant: 'swiss-12col',
      servicesVariant: 'spec-table',
      proofVariant: 'split-4-8',
      footerVariant: 'coordinate-ledger',
    },
  },
  {
    id: 'editorial-minimalism',
    order: 2,
    name: 'Editorial Minimalism',
    shortDescription:
      'Ivory magazine cadence, Cormorant Garamond headlines, ruled treatment indexes, and pull-quote marginalia.',
    personality:
      'Unhurried, trustworthy, and deeply human—reading like an authoritative health journal that calms dental anxiety through literary pacing and open margins.',
    typography: {
      displayFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'High-contrast editorial serif headings (clamp(1.9rem, 1.1rem + 3.2vw, 3.75rem), line-height 1.08, text-wrap: balance) set over 60ch Plus Jakarta Sans prose at 1.6 line-height.',
    },
    palette: {
      bg: '#F4F0E9',
      surface: '#FBFAF7',
      ink: '#21221C',
      muted: '#57564D',
      accent: '#4B5B44',
      accentInk: '#FBFAF7',
      border: '#DAD4C8',
      swatches: [
        { label: 'Warm Rag Paper', hex: '#F4F0E9', role: 'Primary editorial canvas (ink contrast 14.13:1)' },
        { label: 'Porcelain Ivory', hex: '#FBFAF7', role: 'Inset article & quote surface (ink contrast 15.38:1)' },
        { label: 'Obsidian Olive', hex: '#21221C', role: 'Editorial serif display & body text' },
        { label: 'Folio Umber', hex: '#57564D', role: 'Byline & marginalia notes (6.50:1 on bg)' },
        { label: 'Botanical Sage', hex: '#4B5B44', role: 'Booking accent & inline emphasis (6.42:1 on bg, 6.99:1 with #FBFAF7)' },
        { label: 'Linen Rule', hex: '#DAD4C8', role: 'Fine horizontal index dividers' },
      ],
    },
    layoutPhilosophy:
      'Employs generous asymmetric magazine margins and vertical whitespace so every section breathes like a print spread rather than a stacked widget list.',
    navAndButtonStyle:
      'Centered masthead navigation with quiet spaced links and a restrained, underlined text-forward booking action paired with a refined sage-filled primary button.',
    cardAndComponentTreatment:
      'Replaces promotional boxes with a ruled treatment index, side-margin patient pull-quotes, clean framed clinic photography, and a classic book-style colophon footer.',
    structuralArchetype: {
      navVariant: 'editorial-center',
      heroVariant: 'asymmetric-magazine',
      servicesVariant: 'ruled-index',
      proofVariant: 'pullquote-marginalia',
      footerVariant: 'colophon',
    },
  },
  {
    id: 'modern-corporate',
    order: 3,
    name: 'Modern Corporate',
    shortDescription:
      'Structured healthcare clarity with cool clinical blues, utility top bar, 2×2 procedure cards, and trust panel.',
    personality:
      'Dependable, organized, and institutionally reassuring—ideal for first-time families and corporate professionals seeking transparent standards and predictable scheduling.',
    typography: {
      displayFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Crisp geometric sans headings (clamp(1.65rem, 1rem + 2.4vw, 3rem), weight 700, line-height 1.15) paired with Inter body copy (1.55 line-height) and mono hours/fee badges.',
    },
    palette: {
      bg: '#EEF4F8',
      surface: '#FFFFFF',
      ink: '#122740',
      muted: '#475D73',
      accent: '#135CB3',
      accentInk: '#FFFFFF',
      border: '#CBD8E4',
      swatches: [
        { label: 'Clinical Ice', hex: '#EEF4F8', role: 'Structured page backdrop (ink contrast 13.62:1)' },
        { label: 'Sterile White', hex: '#FFFFFF', role: 'Primary card & trust panel surface (15.11:1)' },
        { label: 'Hospital Navy', hex: '#122740', role: 'Primary headings & clinical copy' },
        { label: 'Slate Blue', hex: '#475D73', role: 'Metadata & supporting copy (6.14:1 on bg)' },
        { label: 'Trust Cobalt', hex: '#135CB3', role: 'Primary booking CTA & active links (5.90:1 on bg, 6.54:1 with #FFFFFF)' },
        { label: 'Cool Hairline', hex: '#CBD8E4', role: '1px card & table borders' },
      ],
    },
    layoutPhilosophy:
      'Organizes clinical pathways into predictable, scannable bands anchored by consistent container widths, clear 2×2 symmetry, and zero decorative clutter.',
    navAndButtonStyle:
      'Two-tier enterprise header featuring a concise hours/helpline utility strip over a clean navigation bar with solid cobalt rectangular CTAs (6px radius).',
    cardAndComponentTreatment:
      'Uses disciplined single-border 2×2 treatment cards with clear fee alignment, a dedicated doctor-and-accreditation trust panel, and a structured 4-column enterprise footer.',
    structuralArchetype: {
      navVariant: 'utility-sticky',
      heroVariant: 'corporate-band',
      servicesVariant: 'cards-2x2',
      proofVariant: 'trust-panel',
      footerVariant: 'enterprise-4col',
    },
  },
  {
    id: 'brutalist',
    order: 4,
    name: 'Brutalist / Neo-Brutalist',
    shortDescription:
      'Unapologetic 2px–3px black keylines, Archivo Black poster display, hard offset shadows, and acid-yellow fills.',
    personality:
      'Bold, direct, and radically anti-generic—stripping away soft medical clichés in favor of blunt honesty about transparent prices, instant WhatsApp access, and zero hidden fees.',
    typography: {
      displayFont: "'Archivo Black', Impact, sans-serif",
      bodyFont: "'Space Grotesk', sans-serif",
      monoFont: "'Space Mono', monospace",
      scaleNotes:
        'Heavy poster-scale Archivo Black headlines (clamp(1.85rem, 1.1rem + 3.4vw, 3.6rem), uppercase/tight leading 1.0) paired with Space Grotesk body and Space Mono pricing stamps.',
    },
    palette: {
      bg: '#FBF5E9',
      surface: '#FFFDF7',
      ink: '#111111',
      muted: '#3D3D3D',
      accent: '#F5DB37',
      accentInk: '#111111',
      border: '#111111',
      swatches: [
        { label: 'Raw Cream', hex: '#FBF5E9', role: 'High-visibility paper base (ink contrast 17.39:1)' },
        { label: 'Stark Card', hex: '#FFFDF7', role: 'Offset-shadow container fill (ink contrast 18.62:1)' },
        { label: 'Solid Ink', hex: '#111111', role: 'Text, 2px–3px borders, and 4px hard drop shadows' },
        { label: 'Charcoal Note', hex: '#3D3D3D', role: 'Secondary descriptions (10.00:1 on bg)' },
        { label: 'Acid Yellow (Fill-Only)', hex: '#F5DB37', role: 'Fill-only CTA & highlight surface paired strictly with #111111 ink (13.55:1); never use as text on light bg' },
        { label: 'Hard Keyline', hex: '#111111', role: 'Structural cell borders & dividers' },
      ],
    },
    layoutPhilosophy:
      'Exposes the underlying box model with zero rounded corners, heavy 2px–3px black borders, hard offset shadows (`4px 4px 0 #111111`), and high-contrast poster proportions.',
    navAndButtonStyle:
      'Cell-bordered navigation segments joined edge-to-edge with a fill-only acid-yellow `#F5DB37` CTA button carrying `#111111` ink and a hard black offset shadow.',
    cardAndComponentTreatment:
      'Presents services as stark full-width brutalist rows with thick dividers, frames Dr. Afreen\'s portrait and Joe Payne\'s review inside a sticker-style proof box, and ends with blocky marquee-style footer tiles.',
    structuralArchetype: {
      navVariant: 'bordered-cells',
      heroVariant: 'poster-split',
      servicesVariant: 'brutal-rows',
      proofVariant: 'sticker-box',
      footerVariant: 'marquee-blocks',
    },
  },
  {
    id: 'scandinavian-minimalism',
    order: 5,
    name: 'Scandinavian Minimalism',
    shortDescription:
      'Nordic daylight calm, generous negative space, DM Sans clarity, borderless lists, and a 50/50 lounge split.',
    personality:
      'Warmly humane, tranquil, and restorative—mirroring Mikael Dental\'s low-anxiety travertine lounge with calm spacing and unadorned clarity.',
    typography: {
      displayFont: "'DM Sans', sans-serif",
      bodyFont: "'DM Sans', sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Medium-weight geometric humanist DM Sans (clamp(1.7rem, 1rem + 2.6vw, 3.25rem), weight 500, line-height 1.12) with airy 1.65 body leading and subtle mono price notes.',
    },
    palette: {
      bg: '#EDF0EB',
      surface: '#FBFDFA',
      ink: '#1F2E28',
      muted: '#4D5953',
      accent: '#24594A',
      accentInk: '#FBFDFA',
      border: '#D2DBD5',
      swatches: [
        { label: 'Birch Mist', hex: '#EDF0EB', role: 'Daylight-soft page canvas (ink contrast 12.36:1)' },
        { label: 'Nordic White', hex: '#FBFDFA', role: 'Clean open card/lounge surface (13.87:1)' },
        { label: 'Pine Charcoal', hex: '#1F2E28', role: 'Primary typography & headings' },
        { label: 'Moss Stone', hex: '#4D5953', role: 'Calm secondary labels (6.37:1 on bg)' },
        { label: 'Fjord Spruce', hex: '#24594A', role: 'Primary CTA & subtle highlights (7.02:1 on bg, 7.88:1 with #FBFDFA)' },
        { label: 'Frost Rule', hex: '#D2DBD5', role: 'Whisper-thin section separators' },
      ],
    },
    layoutPhilosophy:
      'Prioritizes breathing room over container boxes, relying on balanced daylight whitespace, centered focal calmness, and gentle 50/50 visual splits.',
    navAndButtonStyle:
      'Airy single-line navigation with generous horizontal spacing and soft-pill fjord-spruce buttons that feel calm rather than urgent.',
    cardAndComponentTreatment:
      'Strips away heavy borders on the service catalog in favor of a borderless, quietly spaced treatment list, paired with a balanced 50/50 clinic lounge + doctor bio split and a 3-column quiet footer.',
    structuralArchetype: {
      navVariant: 'airy-minimal',
      heroVariant: 'daylight-centered',
      servicesVariant: 'borderless-list',
      proofVariant: 'lounge-50-50',
      footerVariant: 'quiet-3col',
    },
  },
  {
    id: 'luxury-premium',
    order: 6,
    name: 'Luxury / Premium',
    shortDescription:
      'Nocturnal navy-charcoal gallery canvas, warm brushed brass accents, Cormorant Garamond elegance, and dark dossier proof.',
    personality:
      'Private-atelier exclusivity and architectural warmth—elevating the clinic\'s fluted teakwood operatory into a composed, concierge-grade clinical experience.',
    typography: {
      displayFont: "'Cormorant Garamond', Georgia, serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Luminous Cormorant Garamond titles (clamp(1.85rem, 1.1rem + 3vw, 3.6rem), line-height 1.08) paired with tracked small-caps labels and clean Plus Jakarta Sans body prose.',
    },
    palette: {
      bg: '#111B28',
      surface: '#172534',
      ink: '#F3EEE3',
      muted: '#B9B2A5',
      accent: '#C8A96E',
      accentInk: '#111B28',
      border: '#2E3E50',
      swatches: [
        { label: 'Midnight Slate', hex: '#111B28', role: 'Primary nocturnal canvas (ink contrast 14.98:1)' },
        { label: 'Deep Salon', hex: '#172534', role: 'Elevated dossier & menu surface (13.45:1)' },
        { label: 'Alabaster Cream', hex: '#F3EEE3', role: 'Primary display & reading text' },
        { label: 'Warm Pewter', hex: '#B9B2A5', role: 'Secondary credentials & captions (8.23:1 on bg)' },
        { label: 'Brushed Brass', hex: '#C8A96E', role: 'Fine rules & CTA fill paired strictly with dark #111B28 accentInk (7.72:1); never white text on brass' },
        { label: 'Steel Divider', hex: '#2E3E50', role: 'Subtle 1px structural framing' },
      ],
    },
    layoutPhilosophy:
      'Composes sections like an architectural gallery and concierge dossier—generous dark negative space, disciplined brass rules, and restrained horizontal rhythm.',
    navAndButtonStyle:
      'Split brass-accented header with tracked uppercase navigation and high-contrast brushed-brass CTA buttons using `#111B28` dark ink for crisp WCAG AA+ legibility.',
    cardAndComponentTreatment:
      'Renders services as a refined dark boutique fee menu with dotted/hairline alignments, presents Dr. Afreen\'s credentials in an intimate dark dossier, and closes with a boutique brass-ruled footer.',
    structuralArchetype: {
      navVariant: 'brass-split',
      heroVariant: 'dark-gallery',
      servicesVariant: 'dark-menu',
      proofVariant: 'dark-dossier',
      footerVariant: 'brass-boutique',
    },
  },
  {
    id: 'japanese-minimalism',
    order: 7,
    name: 'Japanese Minimalism',
    shortDescription:
      'Washi paper warmth, Ma negative-space spine, Instrument Serif poise, and indigo-ink hairline restraint.',
    personality:
      'Meditative stillness and meticulous craftsmanship—quietly reassuring dental-phobic patients through disciplined restraint, calm vertical flow, and zero visual noise.',
    typography: {
      displayFont: "'Instrument Serif', Georgia, serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Graceful Instrument Serif headlines (clamp(1.85rem, 1.1rem + 2.9vw, 3.4rem), line-height 1.1) anchored above unhurried Inter body text (line-height 1.65) and slender mono indices.',
    },
    palette: {
      bg: '#F4F0E7',
      surface: '#FBF9F4',
      ink: '#22272B',
      muted: '#535A60',
      accent: '#253A63',
      accentInk: '#FBF9F4',
      border: '#D8D2C5',
      swatches: [
        { label: 'Washi Paper', hex: '#F4F0E7', role: 'Primary warm parchment canvas (ink contrast 13.26:1)' },
        { label: 'Shoji Ivory', hex: '#FBF9F4', role: 'Subtle vignette & inset surface (14.37:1)' },
        { label: 'Sumi Ink', hex: '#22272B', role: 'Primary headings & body text' },
        { label: 'River Slate', hex: '#535A60', role: 'Quiet annotations & timings (6.15:1 on bg)' },
        { label: 'Aizome Indigo', hex: '#253A63', role: 'Primary CTA & hairline markers (9.91:1 on bg, 10.73:1 with #FBF9F4)' },
        { label: 'Tatami Sand', hex: '#D8D2C5', role: 'Delicate 1px structural rules' },
      ],
    },
    layoutPhilosophy:
      'Celebrates Ma (intentional negative space) around a disciplined central reading spine, letting every line, treatment row, and clinic photograph sit without clutter.',
    navAndButtonStyle:
      'Washi-paper hairline header with minimal spaced links and an understated indigo rectangular CTA free of heavy shadows or icons.',
    cardAndComponentTreatment:
      'Eliminates card boxes completely in favor of a single-spine treatment list, a centered portrait & patient-review vignette, and a single-hairline closing footer.',
    structuralArchetype: {
      navVariant: 'washi-hairline',
      heroVariant: 'ma-spine',
      servicesVariant: 'minimal-spine',
      proofVariant: 'centered-vignette',
      footerVariant: 'single-hairline',
    },
  },
  {
    id: 'modernist-typography',
    order: 8,
    name: 'Modernist Typography',
    shortDescription:
      'Monumental Syne display scale, numbered 01/02/03 navigation, giant numeral rows, and typographic proof wall.',
    personality:
      'Expressive, museum-poster confident, and unapologetically type-led—using scale, weight contrast, and editorial numerals instead of decorative UI chrome.',
    typography: {
      displayFont: "'Syne', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      monoFont: "'Space Mono', monospace",
      scaleNotes:
        'Sculptural Syne extrabold display (clamp(2rem, 1.2rem + 4vw, 4.25rem), line-height 0.96, text-wrap: balance) paired with crisp Inter prose and oversized Space Mono index numerals.',
    },
    palette: {
      bg: '#F7F6F2',
      surface: '#FFFFFF',
      ink: '#0D0D0D',
      muted: '#4E4E4A',
      accent: '#B83614',
      accentInk: '#FFFFFF',
      border: '#1F1F1D',
      swatches: [
        { label: 'Poster Chalk', hex: '#F7F6F2', role: 'Primary gallery background (ink contrast 17.99:1)' },
        { label: 'Bright Sheet', hex: '#FFFFFF', role: 'High-contrast type block fill (19.44:1)' },
        { label: 'Jet Black', hex: '#0D0D0D', role: 'Monumental display & body typography' },
        { label: 'Zinc Charcoal', hex: '#4E4E4A', role: 'Index captions & metadata (7.73:1 on bg)' },
        { label: 'Terracotta Ink', hex: '#B83614', role: 'Accent numerals & primary CTA (5.43:1 on bg, 5.87:1 with #FFFFFF)' },
        { label: 'Press Rule', hex: '#1F1F1D', role: 'Bold 1px–2px typographic dividers' },
      ],
    },
    layoutPhilosophy:
      'Treats typography itself as the primary architecture—replacing cards and badges with oversized display headlines, vertical rhythm rules, and full-width typographic bands.',
    navAndButtonStyle:
      'Numbered `01 / 02 / 03` editorial index navigation bar paired with sharp-edged terracotta or solid-black action buttons.',
    cardAndComponentTreatment:
      'Lists treatments alongside giant `01–06` index numerals, builds a full-width typographic pull-wall around Dr. Afreen\'s philosophy and Google review proof, and closes with a monumental full-width wordmark.',
    structuralArchetype: {
      navVariant: 'numbered-index',
      heroVariant: 'oversized-type',
      servicesVariant: 'giant-numerals',
      proofVariant: 'type-wall',
      footerVariant: 'monumental-wordmark',
    },
  },
  {
    id: 'contemporary-agency',
    order: 9,
    name: 'Contemporary Agency',
    shortDescription:
      'Space Grotesk studio energy, electric cobalt color-block hero, asymmetric bento services, and bold proof band.',
    personality:
      'Modern, energetic, and design-forward—positioning Mikael Dental as Central Delhi\'s contemporary, tech-enabled aesthetic and implant studio.',
    typography: {
      displayFont: "'Space Grotesk', system-ui, sans-serif",
      bodyFont: "'DM Sans', system-ui, sans-serif",
      monoFont: "'Space Mono', monospace",
      scaleNotes:
        'Punchy Space Grotesk headings (clamp(1.75rem, 1rem + 3vw, 3.4rem), tight -0.025em tracking) matched with clean DM Sans descriptions and Space Mono category tags.',
    },
    palette: {
      bg: '#EAEAE5',
      surface: '#F7F7F3',
      ink: '#1A1821',
      muted: '#4E4A56',
      accent: '#433ECA',
      accentInk: '#FFFFFF',
      border: '#CFCFC7',
      swatches: [
        { label: 'Studio Concrete', hex: '#EAEAE5', role: 'Neutral studio backdrop (ink contrast 14.55:1)' },
        { label: 'Warm Plaster', hex: '#F7F7F3', role: 'Bento block surface (ink contrast 16.39:1)' },
        { label: 'Deep Aubergine', hex: '#1A1821', role: 'Primary display & body ink' },
        { label: 'Muted Violet-Grey', hex: '#4E4A56', role: 'Captions & metadata (7.14:1 on bg)' },
        { label: 'Electric Cobalt', hex: '#433ECA', role: 'Hero color block, proof band & CTA (6.25:1 on bg, 7.55:1 with #FFFFFF)' },
        { label: 'Drafting Border', hex: '#CFCFC7', role: 'Crisp bento block framing' },
      ],
    },
    layoutPhilosophy:
      'Balances bold asymmetric color-blocking with disciplined studio bento grids, shifting intentionally between warm concrete neutrals and saturated cobalt bands.',
    navAndButtonStyle:
      'Compact dot-accented studio header with crisp pill/rounded-square cobalt CTAs and high-contrast inline hover states.',
    cardAndComponentTreatment:
      'Uses staggered asymmetric bento blocks for services and pricing, switches to an immersive cobalt proof band highlighting Dr. Afreen and patient reviews, and concludes with a split agency footer.',
    structuralArchetype: {
      navVariant: 'dot-compact',
      heroVariant: 'color-block',
      servicesVariant: 'bento-blocks',
      proofVariant: 'cobalt-band',
      footerVariant: 'agency-split',
    },
  },
  {
    id: 'soft-minimalism',
    order: 10,
    name: 'Soft Minimalism',
    shortDescription:
      'Gentle warm oat surfaces, organic 16px–20px radii, Newsreader warmth, and anxiety-lowering sage hospitality.',
    personality:
      'Uncommonly gentle, tactile, and calming—purpose-built for needle-phobic and pediatric patients who need immediate emotional reassurance.',
    typography: {
      displayFont: "'Newsreader', Georgia, serif",
      bodyFont: "'Plus Jakarta Sans', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Soft, approachable Newsreader serif headlines (clamp(1.75rem, 1rem + 2.7vw, 3.2rem), weight 400, line-height 1.15) paired with Plus Jakarta Sans body copy at 1.6 line-height.',
    },
    palette: {
      bg: '#F2F1EB',
      surface: '#FBFAF6',
      ink: '#25332C',
      muted: '#515E57',
      accent: '#385E4B',
      accentInk: '#FBFAF6',
      border: '#D8D6CC',
      swatches: [
        { label: 'Warm Oat', hex: '#F2F1EB', role: 'Soothing base canvas (ink contrast 11.69:1)' },
        { label: 'Cream Linen', hex: '#FBFAF6', role: 'Soft unshadowed tile fill (12.66:1)' },
        { label: 'Deep Forest', hex: '#25332C', role: 'Primary warm ink (never harsh pure black)' },
        { label: 'Eucalyptus Muted', hex: '#515E57', role: 'Subtitles & comfort notes (6.01:1 on bg)' },
        { label: 'Calming Sage', hex: '#385E4B', role: 'Primary CTA & reassuring accents (6.47:1 on bg, 7.00:1 with #FBFAF6)' },
        { label: 'Pebble Hairline', hex: '#D8D6CC', role: 'Soft 1px contour without drop shadows' },
      ],
    },
    layoutPhilosophy:
      'Replaces sharp corners and heavy shadows with generous organic radii (14px–20px), flat tonal layering, and uncrowded hospitality proportions.',
    navAndButtonStyle:
      'Quiet pill-accented navigation bar with soft rounded sage booking buttons and gentle tonal contrast instead of harsh borders.',
    cardAndComponentTreatment:
      'Groups treatments inside shadow-free warm oat pill tiles, frames Dr. Afreen and patient reviews inside an inviting hospitality section, and closes with a softly rounded footer container.',
    structuralArchetype: {
      navVariant: 'pill-quiet',
      heroVariant: 'soft-oasis',
      servicesVariant: 'oat-pills',
      proofVariant: 'soft-hospitality',
      footerVariant: 'rounded-soft',
    },
  },
  {
    id: 'industrial-architectural',
    order: 11,
    name: 'Industrial / Architectural',
    shortDescription:
      'Barlow Condensed wayfinding headings, blueprint zones, CAD-style schedule boards, and captioned plate proof.',
    personality:
      'Tactile, engineered, and transparent—echoing precision dental implants, CAD/CAM zirconia crowns, and Class-B hospital sterilization protocols.',
    typography: {
      displayFont: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Tall architectural Barlow Condensed uppercase/semibold display (clamp(1.85rem, 1rem + 3.2vw, 3.5rem), line-height 1.02) paired with clean Inter copy and IBM Plex Mono sheet codes.',
    },
    palette: {
      bg: '#E7E4DF',
      surface: '#F7F5F1',
      ink: '#1D221E',
      muted: '#4E5651',
      accent: '#12615A',
      accentInk: '#F7F5F1',
      border: '#B7B3AA',
      swatches: [
        { label: 'Architectural Concrete', hex: '#E7E4DF', role: 'Drafting-sheet ground (ink contrast 12.76:1)' },
        { label: 'Vellum Sheet', hex: '#F7F5F1', role: 'Schedule & plate surface (14.79:1)' },
        { label: 'Drafting Charcoal', hex: '#1D221E', role: 'Primary technical copy & rules' },
        { label: 'Slate Mortar', hex: '#4E5651', role: 'Coordinate annotations & durations (5.97:1 on bg)' },
        { label: 'Patina Copper-Teal', hex: '#12615A', role: 'Wayfinding markers & CTA (5.74:1 on bg, 6.66:1 with #F7F5F1)' },
        { label: 'Blueprint Rule', hex: '#B7B3AA', role: 'Exposed structural sheet gridlines' },
      ],
    },
    layoutPhilosophy:
      'Draws directly from architectural specification sheets and hospital wayfinding: zoned blueprint grids, exposed coordinate rulers, and crisp tabular alignment.',
    navAndButtonStyle:
      'Technical tab-style header bar with monospace section markers and sharp 2px-radius patina-teal action triggers.',
    cardAndComponentTreatment:
      'Presents services and pricing as an architectural schedule board, displays Dr. Afreen\'s portrait and clinic photo as captioned architectural plates, and closes with a CAD-style title-block footer.',
    structuralArchetype: {
      navVariant: 'technical-tabs',
      heroVariant: 'blueprint-zone',
      servicesVariant: 'schedule-board',
      proofVariant: 'caption-plate',
      footerVariant: 'title-block',
    },
  },
  {
    id: 'high-end-saas',
    order: 12,
    name: 'High-End SaaS',
    shortDescription:
      'Dark obsidian slate shell, 1px hairline bento grid, tabular-nums pricing matrix, and crisp cyan-teal CTAs.',
    personality:
      'Fast, hyper-legible, and precision-engineered—translating digital 3D aligner scans, rotary endodontics, and instant WhatsApp booking into a flagship dark-mode interface.',
    typography: {
      displayFont: "'Inter', system-ui, sans-serif",
      bodyFont: "'Inter', system-ui, sans-serif",
      monoFont: "'IBM Plex Mono', monospace",
      scaleNotes:
        'Crisp optical-tight Inter headings (clamp(1.75rem, 1rem + 2.8vw, 3.35rem), tracking -0.03em, weight 600) with tabular-nums INR pricing and IBM Plex Mono telemetry badges.',
    },
    palette: {
      bg: '#0B0F17',
      surface: '#131A26',
      ink: '#F1F5F9',
      muted: '#9BA6B8',
      accent: '#2DD4BF',
      accentInk: '#08141E',
      border: '#243044',
      swatches: [
        { label: 'Obsidian Night', hex: '#0B0F17', role: 'Primary dark interface ground (ink contrast 17.52:1)' },
        { label: 'Elevated Slate', hex: '#131A26', role: 'Bento cell & matrix surface (15.92:1)' },
        { label: 'Frost White', hex: '#F1F5F9', role: 'Primary display & body text' },
        { label: 'Cool Pewter', hex: '#9BA6B8', role: 'Secondary labels & descriptions (7.81:1 on bg)' },
        { label: 'Biomedical Cyan', hex: '#2DD4BF', role: 'Primary CTA & status highlight paired strictly with dark #08141E accentInk (9.90:1); never white text on cyan' },
        { label: 'Hairline Steel', hex: '#243044', role: '1px precision bento gridlines' },
      ],
    },
    layoutPhilosophy:
      'Uses a precision dark-slate bento architecture separated by crisp 1px `#243044` hairlines, avoiding heavy drop shadows in favor of subtle surface-step contrast.',
    navAndButtonStyle:
      'Translucent-free dark top bar with compact status badge (`4.9 ★ · 154 Reviews`) and high-contrast `#2DD4BF` CTA buttons rendered with `#08141E` dark ink.',
    cardAndComponentTreatment:
      'Structures treatments and fees as an interactive-looking SaaS bento matrix with tabular numerals, aligns doctor proof and patient ratings in a telemetry bento block, and closes with a 4-column product footer.',
    structuralArchetype: {
      navVariant: 'saas-bar',
      heroVariant: 'bento-hero',
      servicesVariant: 'saas-bento',
      proofVariant: 'bento-trust',
      footerVariant: 'product-4col',
    },
  },
];

export function formatDirectionMarkdown(direction: AestheticDirection): string {
  const swatchLines = direction.palette.swatches
    .map((swatch) => `- **${swatch.label}** (\`${swatch.hex}\`): ${swatch.role}`)
    .join('\n');

  return [
    `# ${direction.order}. ${direction.name}`,
    '',
    `> ${direction.shortDescription}`,
    '',
    '## Overall Visual Personality',
    direction.personality,
    '',
    '## Typography Recommendations',
    `- **Display Font:** ${direction.typography.displayFont}`,
    `- **Body Font:** ${direction.typography.bodyFont}`,
    `- **Monospace / Numeric Font:** ${direction.typography.monoFont}`,
    `- **Scale & Readability Notes:** ${direction.typography.scaleNotes}`,
    '',
    '## Colour Palette',
    `- **Background:** \`${direction.palette.bg}\``,
    `- **Surface:** \`${direction.palette.surface}\``,
    `- **Primary Ink:** \`${direction.palette.ink}\``,
    `- **Muted Ink:** \`${direction.palette.muted}\``,
    `- **Accent:** \`${direction.palette.accent}\` (Ink on Accent: \`${direction.palette.accentInk}\`)`,
    `- **Border:** \`${direction.palette.border}\``,
    '',
    '### Swatches & Contrast Roles',
    swatchLines,
    '',
    '## Layout & Spacing Philosophy',
    direction.layoutPhilosophy,
    '',
    '## Navigation & Button Styling',
    direction.navAndButtonStyle,
    '',
    '## Card & Component Treatment',
    direction.cardAndComponentTreatment,
    '',
    '## Structural Archetype Variants',
    `- **Navigation:** \`${direction.structuralArchetype.navVariant}\``,
    `- **Hero:** \`${direction.structuralArchetype.heroVariant}\``,
    `- **Services & Pricing:** \`${direction.structuralArchetype.servicesVariant}\``,
    `- **Clinical Proof:** \`${direction.structuralArchetype.proofVariant}\``,
    `- **Footer:** \`${direction.structuralArchetype.footerVariant}\``,
    '',
  ].join('\n');
}

export function formatDirectionJson(direction: AestheticDirection): string {
  return JSON.stringify(direction, null, 2);
}
