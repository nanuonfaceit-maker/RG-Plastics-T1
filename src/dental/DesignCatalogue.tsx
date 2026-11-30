import React, { useMemo, useState } from 'react';
import './designCatalogue.css';

type Aesthetic = {
  id: string;
  name: string;
  discipline: string;
  description: string;
  personality: string;
  typography: string;
  palette: string;
  layout: string;
  navigation: string;
  components: string;
  previewClass: string;
  colors: {
    background: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
  };
};

const AESTHETICS: Aesthetic[] = [
  {
    id: 'swiss',
    name: 'Swiss International',
    discipline: 'Grid-led clinical clarity',
    description: 'A disciplined grid, high-contrast typography, and one confident signal colour make decisions feel immediate.',
    personality: 'Precise, direct, trustworthy.',
    typography: 'Helvetica/Arial-style grotesk; bold display sizes; numerical details in a monospace face.',
    palette: 'Paper white, near-black, signal red, cool grey.',
    layout: 'A strict 12-column desktop grid; 8px baseline rhythm; wide gutters and clear horizontal rules.',
    navigation: 'Text links only; compact red appointment action; active state as an underline or solid bar.',
    components: 'Flat informational panels, square corners, thin rules; cards only when they group a decision.',
    previewClass: 'swiss',
    colors: { background: '#f5f5f1', surface: '#ffffff', ink: '#141414', muted: '#6c6c67', accent: '#df3026' },
  },
  {
    id: 'editorial',
    name: 'Editorial Minimalism',
    discipline: 'Calm magazine-like storytelling',
    description: 'The clinic is introduced with a considered voice, more like an excellent health journal than a marketing landing page.',
    personality: 'Measured, human, quietly expert.',
    typography: 'A literary serif for headlines paired with a neutral sans-serif for clinical facts.',
    palette: 'Warm ivory, ink, soft moss, muted terracotta.',
    layout: 'Asymmetric editorial columns with generous white space and a deliberate reading sequence.',
    navigation: 'Sparse wordmark and low-key links; one understated text-forward booking action.',
    components: 'Pull quotes, rules, and labelled facts replace promotional cards and badges.',
    previewClass: 'editorial',
    colors: { background: '#f4f0e9', surface: '#fbfaf7', ink: '#24251f', muted: '#727166', accent: '#65745d' },
  },
  {
    id: 'nordic',
    name: 'Scandinavian Care',
    discipline: 'Warm functional minimalism',
    description: 'Soft daylight, natural restraint, and calm hierarchy make a potentially stressful clinic visit feel manageable.',
    personality: 'Gentle, open, reassuring.',
    typography: 'Humanist sans-serif with medium weights and unhurried line lengths.',
    palette: 'Cloud white, pale stone, deep pine, soft clay.',
    layout: 'Large breathing room, simple stacked sections, and mobile layouts that feel like a clear checklist.',
    navigation: 'Quiet top bar with a dark pine button; contact options remain secondary.',
    components: 'Barely-there borders, low-radius surfaces, no ornamental shadows or gradients.',
    previewClass: 'nordic',
    colors: { background: '#edf0eb', surface: '#fbfcfa', ink: '#23332d', muted: '#6f7b74', accent: '#2d6655' },
  },
  {
    id: 'architectural',
    name: 'Industrial / Architectural',
    discipline: 'Material honesty and spatial order',
    description: 'An architectural system that borrows from clinic wayfinding, materials, and plan drawings instead of generic health-tech tropes.',
    personality: 'Grounded, rigorous, metropolitan.',
    typography: 'Condensed grotesk headings, restrained sans-serif body copy, technical numerals.',
    palette: 'Limestone, charcoal, oxidised teal, brushed aluminium.',
    layout: 'Strong alignment lines, labelled zones, and an information rail that makes location and hours tangible.',
    navigation: 'Numbered sections and practical actions; selected navigation is a filled block.',
    components: 'Structured modules, exposed rules, square corners, and image captions rather than decorative cards.',
    previewClass: 'architectural',
    colors: { background: '#e7e4df', surface: '#f7f5f1', ink: '#202521', muted: '#68706b', accent: '#16736b' },
  },
  {
    id: 'japanese',
    name: 'Japanese Quiet',
    discipline: 'Intentional reduction',
    description: 'Every element earns its place. Calm negative space and finely weighted type signal care without making clinical claims louder.',
    personality: 'Composed, attentive, restorative.',
    typography: 'Refined serif display paired with a compact sans-serif; generous letter spacing only for utility labels.',
    palette: 'Rice paper, sumi ink, indigo, muted vermilion.',
    layout: 'One clear column on mobile; deliberate pauses between information groups; almost no visual containers.',
    navigation: 'Simple text links and a single indigo appointment button, never competing actions.',
    components: 'Hairline dividers, gentle inset blocks, no shadows; details appear only when useful.',
    previewClass: 'japanese',
    colors: { background: '#f4f0e7', surface: '#fbf9f4', ink: '#242a2e', muted: '#788086', accent: '#273c68' },
  },
  {
    id: 'luxury',
    name: 'Private Practice Luxury',
    discipline: 'Discreet hospitality',
    description: 'A restrained premium direction for a boutique practice: tailored, dark, and quietly generous without jewellery-box excess.',
    personality: 'Assured, discreet, personal.',
    typography: 'High-contrast serif with a clean, small-caps-inspired sans-serif utility layer.',
    palette: 'Ink navy, bone, brushed brass, warm grey.',
    layout: 'Long elegant lines, large editorial margins, and a calm split between care promise and appointment details.',
    navigation: 'Minimal wordmark, thin text links, and a brass-toned appointment control.',
    components: 'Dark fields, fine metallic rules, no pill badges, minimal rounding, no gradients.',
    previewClass: 'luxury',
    colors: { background: '#111b28', surface: '#172534', ink: '#f3eee3', muted: '#b9b2a5', accent: '#b89a62' },
  },
  {
    id: 'corporate',
    name: 'Modern Corporate Health',
    discipline: 'Confident service clarity',
    description: 'A polished, scalable practice system that prioritises trust, operational clarity, and fast access to the next useful action.',
    personality: 'Reliable, contemporary, organised.',
    typography: 'Neutral UI sans-serif, compact labels, and strong numerical hierarchy.',
    palette: 'Midnight blue, bright white, mineral blue, fresh mint.',
    layout: 'Clear content bands; prominent service summary; predictable grids without visual repetition.',
    navigation: 'Structured nav with one high-contrast book action and utility contact information.',
    components: 'Useful panels with semantic headings; modest radii and a single depth level.',
    previewClass: 'corporate',
    colors: { background: '#eef4f8', surface: '#ffffff', ink: '#142b45', muted: '#587088', accent: '#1669c9' },
  },
  {
    id: 'brutalist',
    name: 'Neo-Brutalist',
    discipline: 'Blunt personality and contrast',
    description: 'A deliberately forceful direction that makes the practice memorable through direct language, raw borders, and unapologetic hierarchy.',
    personality: 'Bold, candid, unconventional.',
    typography: 'Heavy grotesk headlines, monospace utilities, aggressively plain body text.',
    palette: 'Warm white, black, acid yellow, cobalt blue.',
    layout: 'Big blocks, hard lines, intentional asymmetry, and no ornamental empty panels.',
    navigation: 'Full-text action buttons, obvious routes, and a clear visual priority on booking.',
    components: 'Black keylines, hard corners, offset shadows only where they reinforce interaction.',
    previewClass: 'brutalist',
    colors: { background: '#fbf5e9', surface: '#fffdf7', ink: '#111111', muted: '#434343', accent: '#f5db37' },
  },
  {
    id: 'agency',
    name: 'Contemporary Agency',
    discipline: 'Confident brand system',
    description: 'A bolder brand-forward approach built around one distinctive typographic gesture and a restrained but memorable colour signal.',
    personality: 'Modern, optimistic, decisive.',
    typography: 'Oversized sans-serif display with compact editorial supporting copy.',
    palette: 'Soft stone, near-black, cobalt, coral.',
    layout: 'Dramatic hero scale, modular editorial bands, and one visual focal point per section.',
    navigation: 'Reduced nav; active page marker; appointment action treated as a clear brand signal.',
    components: 'Broad colour fields and concise information modules instead of stacks of cards.',
    previewClass: 'agency',
    colors: { background: '#e8e8e3', surface: '#f7f7f3', ink: '#1d1b22', muted: '#655f6b', accent: '#4d48da' },
  },
  {
    id: 'soft',
    name: 'Soft Clinical Minimalism',
    discipline: 'Low-anxiety appointment design',
    description: 'A calm clinical direction that removes visual friction first: softer rhythm, fewer claims, and clearly grouped care decisions.',
    personality: 'Kind, clear, low-pressure.',
    typography: 'Readable sans-serif throughout with one warm serif note for the care promise.',
    palette: 'Oat, cloud, muted sage, inky green.',
    layout: 'Single-column reading on mobile; compact care summaries; noticeably more room around headings and actions.',
    navigation: 'Direct utility controls and one gentle primary action; no action duplication.',
    components: 'Soft surfaces without shadow stacks; rounded only when it helps a control feel touchable.',
    previewClass: 'soft',
    colors: { background: '#f2f1eb', surface: '#fbfaf6', ink: '#2b3a33', muted: '#728078', accent: '#547c67' },
  },
];

type PreviewStyle = React.CSSProperties & {
  '--preview-background': string;
  '--preview-surface': string;
  '--preview-ink': string;
  '--preview-muted': string;
  '--preview-accent': string;
};

const previewStyle = (aesthetic: Aesthetic): PreviewStyle => ({
  '--preview-background': aesthetic.colors.background,
  '--preview-surface': aesthetic.colors.surface,
  '--preview-ink': aesthetic.colors.ink,
  '--preview-muted': aesthetic.colors.muted,
  '--preview-accent': aesthetic.colors.accent,
});

const Preview: React.FC<{ aesthetic: Aesthetic; compact?: boolean }> = ({ aesthetic, compact = false }) => (
  <div
    className={`aesthetic-preview aesthetic-${aesthetic.previewClass}${compact ? ' is-compact' : ''}`}
    style={previewStyle(aesthetic)}
    aria-label={`${aesthetic.name} preview using Mikael Dental content`}
  >
    <div className="preview-nav">
      <span className="preview-brand">Mikael <em>Dental</em></span>
      <span className="preview-links">Care&nbsp;&nbsp; Fees&nbsp;&nbsp; Visit</span>
      <span className="preview-nav-action">Book</span>
    </div>
    <div className="preview-hero">
      <div className="preview-kicker">Paharganj · Central Delhi</div>
      <h3>Anxiety-free dentistry, practiced with gentle precision.</h3>
      <p>Clear fees. Considered care. A real clinic, without the hard sell.</p>
      <div className="preview-action-row">
        <span className="preview-primary">Schedule consultation</span>
        <span className="preview-secondary">View treatments</span>
      </div>
    </div>
    <div className="preview-detail-row">
      <span>Root canal · 1 visit</span>
      <span>From ₹3,500</span>
      <span>Open today · 10–9</span>
    </div>
  </div>
);

const DetailList: React.FC<{ aesthetic: Aesthetic }> = ({ aesthetic }) => (
  <dl className="aesthetic-specs">
    <div><dt>Type</dt><dd>{aesthetic.typography}</dd></div>
    <div><dt>Palette</dt><dd>{aesthetic.palette}</dd></div>
    <div><dt>Layout & spacing</dt><dd>{aesthetic.layout}</dd></div>
    <div><dt>Navigation & actions</dt><dd>{aesthetic.navigation}</dd></div>
    <div><dt>Components</dt><dd>{aesthetic.components}</dd></div>
    <div><dt>Personality</dt><dd>{aesthetic.personality}</dd></div>
  </dl>
);

export const DesignCatalogue: React.FC = () => {
  const [selectedId, setSelectedId] = useState(AESTHETICS[0].id);
  const [comparisonIds, setComparisonIds] = useState<string[]>([AESTHETICS[0].id, AESTHETICS[1].id]);
  const [mode, setMode] = useState<'browse' | 'compare'>('browse');
  const selected = useMemo(() => AESTHETICS.find((aesthetic) => aesthetic.id === selectedId) ?? AESTHETICS[0], [selectedId]);
  const compared = comparisonIds.map((id) => AESTHETICS.find((aesthetic) => aesthetic.id === id)).filter((aesthetic): aesthetic is Aesthetic => Boolean(aesthetic));

  const toggleComparison = (id: string) => {
    setComparisonIds((current) => {
      if (current.includes(id)) return current.filter((currentId) => currentId !== id);
      if (current.length === 2) return [current[1], id];
      return [...current, id];
    });
  };

  return (
    <main className="design-catalogue">
      <header className="catalogue-header">
        <a className="catalogue-return" href="/" aria-label="Return to Mikael Dental">← Mikael Dental</a>
        <p className="catalogue-eyebrow">Design exploration · no production UI changed</p>
        <h1>Choose the clinic’s visual point of view.</h1>
        <p className="catalogue-intro">The content, primary action, and information hierarchy stay constant in every direction. Compare how each design philosophy changes emphasis, pace, and trust.</p>
        <div className="catalogue-controls" aria-label="Catalogue view">
          <button type="button" className={mode === 'browse' ? 'is-active' : ''} onClick={() => setMode('browse')} aria-pressed={mode === 'browse'}>Browse all directions</button>
          <button type="button" className={mode === 'compare' ? 'is-active' : ''} onClick={() => setMode('compare')} aria-pressed={mode === 'compare'}>Compare selections ({comparisonIds.length}/2)</button>
        </div>
      </header>

      {mode === 'browse' ? (
        <>
          <section className="catalogue-grid" aria-label="Aesthetic directions">
            {AESTHETICS.map((aesthetic, index) => {
              const isSelected = selectedId === aesthetic.id;
              const isCompared = comparisonIds.includes(aesthetic.id);
              return (
                <article key={aesthetic.id} className={`aesthetic-option${isSelected ? ' is-selected' : ''}`}>
                  <div className="aesthetic-number">{String(index + 1).padStart(2, '0')}</div>
                  <Preview aesthetic={aesthetic} />
                  <div className="aesthetic-summary">
                    <p className="aesthetic-discipline">{aesthetic.discipline}</p>
                    <h2>{aesthetic.name}</h2>
                    <p>{aesthetic.description}</p>
                  </div>
                  <div className="aesthetic-actions">
                    <button type="button" className="select-direction" onClick={() => setSelectedId(aesthetic.id)} aria-pressed={isSelected}>{isSelected ? 'Selected direction' : 'Explore direction'}</button>
                    <button type="button" className="compare-direction" onClick={() => toggleComparison(aesthetic.id)} aria-pressed={isCompared}>{isCompared ? 'Remove comparison' : 'Add to compare'}</button>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="selected-direction" aria-live="polite" aria-label="Selected aesthetic details">
            <div>
              <p className="catalogue-eyebrow">Selected direction</p>
              <h2>{selected.name}</h2>
              <p>{selected.description}</p>
              <div className="palette-swatches" aria-label={`${selected.name} colour palette`}>
                {Object.entries(selected.colors).map(([name, color]) => <span key={name} style={{ backgroundColor: color }} title={`${name}: ${color}`} />)}
              </div>
            </div>
            <DetailList aesthetic={selected} />
          </section>
        </>
      ) : (
        <section className="comparison-view" aria-live="polite">
          {compared.length === 0 ? (
            <p className="comparison-empty">Choose up to two directions from Browse all directions to compare them here.</p>
          ) : compared.map((aesthetic) => (
            <article key={aesthetic.id} className="comparison-option">
              <Preview aesthetic={aesthetic} compact />
              <p className="aesthetic-discipline">{aesthetic.discipline}</p>
              <h2>{aesthetic.name}</h2>
              <p className="comparison-description">{aesthetic.description}</p>
              <DetailList aesthetic={aesthetic} />
              <button type="button" className="compare-direction" onClick={() => toggleComparison(aesthetic.id)}>Remove from comparison</button>
            </article>
          ))}
        </section>
      )}
    </main>
  );
};
