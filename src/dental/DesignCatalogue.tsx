/**
 * Design Catalogue — Mikael Dental Clinic
 *
 * Standalone aesthetic exploration environment.
 * Route: /design-catalogue (wired in src/main.tsx)
 *
 * ⚠ This file must NEVER import from src/dental/components/* or modify
 *   MikaelDentalApp.tsx. It only uses shared data (dentalData.ts via
 *   src/catalogue/clinicContent.ts) and the isolated catalogue preview engine.
 */

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { AestheticSitePreview } from '../catalogue/components/preview/AestheticSitePreview';
import '../catalogue/catalogue.css';
import { AESTHETIC_DIRECTIONS, formatDirectionMarkdown, type AestheticDirection } from '../catalogue/data/aesthetics';
import './designCatalogue.css';

// ─── Types ───────────────────────────────────────────────────────────────────

type ViewMode = 'browse' | 'full' | 'compare';

// ─── Colour swatch strip ─────────────────────────────────────────────────────

const SwatchStrip: React.FC<{ direction: AestheticDirection }> = ({ direction }) => (
  <div className="dc-swatch-strip" aria-label={`${direction.name} colour palette`}>
    {direction.palette.swatches.map((s, i) => (
      <span
        key={`${s.hex}-${i}`}
        className="dc-swatch"
        style={{ backgroundColor: s.hex }}
        title={`${s.label}: ${s.hex} — ${s.role}`}
        aria-label={`${s.label} ${s.hex}`}
      />
    ))}
  </div>
);

// ─── Thumbnail card ───────────────────────────────────────────────────────────

interface AestheticCardProps {
  direction: AestheticDirection;
  index: number;
  isSelected: boolean;
  isInComparison: boolean;
  onSelect: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onExpandFull: (id: string) => void;
}

const AestheticCard: React.FC<AestheticCardProps> = ({
  direction,
  index,
  isSelected,
  isInComparison,
  onSelect,
  onToggleCompare,
  onExpandFull,
}) => {
  return (
    <article
      className={`dc-card${isSelected ? ' dc-card--selected' : ''}`}
      data-aesthetic={direction.id}
    >
      {/* Number badge */}
      <div className="dc-card-number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Live thumbnail preview — interactive mode disabled (tabIndex -1) */}
      <div className="dc-card-thumbnail" aria-label={`${direction.name} visual preview`}>
        <div className="catalogue-shell" style={{ width: '100%', height: '100%' }}>
          <AestheticSitePreview
            direction={direction}
            mode="thumbnail"
            onInteractLabel={() => {/* thumbnails are non-interactive */}}
          />
        </div>
      </div>

      {/* Colour palette */}
      <SwatchStrip direction={direction} />

      {/* Text identity */}
      <div className="dc-card-body">
        <p className="dc-card-discipline">{direction.shortDescription.split('.')[0]}.</p>
        <h2 className="dc-card-name">{direction.name}</h2>
        <p className="dc-card-desc">{direction.shortDescription}</p>
      </div>

      {/* Typography token */}
      <p className="dc-card-typespec">
        <span className="dc-card-typespec-label">Display</span>{' '}
        {direction.typography.displayFont.split(',')[0].replace(/'/g, '')}
        {' · '}
        <span className="dc-card-typespec-label">Body</span>{' '}
        {direction.typography.bodyFont.split(',')[0].replace(/'/g, '')}
      </p>

      {/* Actions */}
      <div className="dc-card-actions">
        <button
          type="button"
          className={`dc-btn dc-btn--primary${isSelected ? ' dc-btn--active' : ''}`}
          onClick={() => onSelect(direction.id)}
          aria-pressed={isSelected}
        >
          {isSelected ? '✓ Selected' : 'Select direction'}
        </button>
        <button
          type="button"
          className={`dc-btn dc-btn--ghost${isInComparison ? ' dc-btn--active' : ''}`}
          onClick={() => onToggleCompare(direction.id)}
          aria-pressed={isInComparison}
        >
          {isInComparison ? 'Remove' : '+ Compare'}
        </button>
        <button
          type="button"
          className="dc-btn dc-btn--expand"
          onClick={() => onExpandFull(direction.id)}
          aria-label={`View ${direction.name} full-page preview`}
          title="Full-page preview"
        >
          ⤢
        </button>
      </div>
    </article>
  );
};

// ─── Full-page preview overlay ────────────────────────────────────────────────

interface FullPreviewOverlayProps {
  direction: AestheticDirection;
  directions: ReadonlyArray<AestheticDirection>;
  onClose: () => void;
  onSelect: (id: string) => void;
  onNavigate: (id: string) => void;
  isSelected: boolean;
}

const FullPreviewOverlay: React.FC<FullPreviewOverlayProps> = ({
  direction,
  directions,
  onClose,
  onSelect,
  onNavigate,
  isSelected,
}) => {
  const idx = directions.findIndex((d) => d.id === direction.id);
  const prev = directions[idx - 1] ?? null;
  const next = directions[idx + 1] ?? null;

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prev) onNavigate(prev.id);
      if (e.key === 'ArrowRight' && next) onNavigate(next.id);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next, onClose, onNavigate]);

  return (
    <div
      className="dc-full-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Full preview: ${direction.name}`}
      onClick={handleBackdropClick}
    >
      <div className="dc-full-overlay-inner">
        {/* Overlay header */}
        <div className="dc-full-header">
          <div className="dc-full-header-identity">
            <span className="dc-full-index">{String(direction.order).padStart(2, '0')} / 12</span>
            <h2 className="dc-full-name">{direction.name}</h2>
            <p className="dc-full-personality">{direction.personality}</p>
          </div>
          <div className="dc-full-header-actions">
            <button
              type="button"
              className={`dc-btn dc-btn--primary${isSelected ? ' dc-btn--active' : ''}`}
              onClick={() => onSelect(direction.id)}
              aria-pressed={isSelected}
            >
              {isSelected ? '✓ Selected' : 'Select this direction'}
            </button>
            <button
              type="button"
              className="dc-btn dc-btn--ghost"
              onClick={onClose}
              aria-label="Close full preview"
            >
              ✕ Close
            </button>
          </div>
        </div>

        {/* Navigation arrows */}
        {prev && (
          <button
            type="button"
            className="dc-full-nav dc-full-nav--prev"
            onClick={() => onNavigate(prev.id)}
            aria-label={`Previous: ${prev.name}`}
            title={prev.name}
          >
            ‹
          </button>
        )}
        {next && (
          <button
            type="button"
            className="dc-full-nav dc-full-nav--next"
            onClick={() => onNavigate(next.id)}
            aria-label={`Next: ${next.name}`}
            title={next.name}
          >
            ›
          </button>
        )}

        {/* Full-width preview */}
        <div className="dc-full-preview-stage">
          <div className="catalogue-shell">
            <AestheticSitePreview
              direction={direction}
              mode="full"
              onInteractLabel={() => {/* full preview — read-only */}}
            />
          </div>
        </div>

        {/* Spec footer */}
        <div className="dc-full-spec">
          <div className="dc-full-spec-group">
            <dt>Layout philosophy</dt>
            <dd>{direction.layoutPhilosophy}</dd>
          </div>
          <div className="dc-full-spec-group">
            <dt>Navigation &amp; buttons</dt>
            <dd>{direction.navAndButtonStyle}</dd>
          </div>
          <div className="dc-full-spec-group">
            <dt>Card &amp; component treatment</dt>
            <dd>{direction.cardAndComponentTreatment}</dd>
          </div>
          <div className="dc-full-spec-group">
            <dt>Typography</dt>
            <dd>
              Display: {direction.typography.displayFont.split(',')[0].replace(/'/g, '')}
              {' · '}
              Body: {direction.typography.bodyFont.split(',')[0].replace(/'/g, '')}
              {' · '}
              {direction.typography.scaleNotes}
            </dd>
          </div>
          <div className="dc-full-spec-group dc-full-spec-swatches">
            <dt>Palette</dt>
            <dd>
              <SwatchStrip direction={direction} />
            </dd>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Side-by-side comparison view ────────────────────────────────────────────

interface ComparisonViewProps {
  directions: ReadonlyArray<AestheticDirection>;
  comparisonIds: ReadonlyArray<string>;
  selectedId: string;
  onRemove: (id: string) => void;
  onSelect: (id: string) => void;
  onExpandFull: (id: string) => void;
}

const ComparisonView: React.FC<ComparisonViewProps> = ({
  directions,
  comparisonIds,
  selectedId,
  onRemove,
  onSelect,
  onExpandFull,
}) => {
  const compared = comparisonIds
    .map((id) => directions.find((d) => d.id === id))
    .filter((d): d is AestheticDirection => d !== undefined);

  if (compared.length === 0) {
    return (
      <div className="dc-compare-empty">
        <p>No aesthetics selected for comparison.</p>
        <p className="dc-compare-hint">
          Switch to <em>Browse</em> and click <strong>+ Compare</strong> on up to 2 directions.
        </p>
      </div>
    );
  }

  return (
    <div className="dc-compare-grid" data-count={compared.length}>
      {compared.map((direction) => {
        const isSel = selectedId === direction.id;
        return (
          <div key={direction.id} className="dc-compare-col">
            {/* Header strip */}
            <div className="dc-compare-col-header">
              <span className="dc-compare-col-index">
                {String(direction.order).padStart(2, '0')}
              </span>
              <div>
                <h3 className="dc-compare-col-name">{direction.name}</h3>
                <p className="dc-compare-col-personality">{direction.shortDescription}</p>
              </div>
            </div>

            {/* Preview */}
            <div className="dc-compare-preview">
              <div className="catalogue-shell" style={{ width: '100%', height: '100%' }}>
                <AestheticSitePreview
                  direction={direction}
                  mode="compare"
                  onInteractLabel={() => {}}
                />
              </div>
            </div>

            {/* Swatches */}
            <SwatchStrip direction={direction} />

            {/* Spec comparison */}
            <dl className="dc-compare-spec">
              <div>
                <dt>Layout</dt>
                <dd>{direction.layoutPhilosophy}</dd>
              </div>
              <div>
                <dt>Navigation &amp; Buttons</dt>
                <dd>{direction.navAndButtonStyle}</dd>
              </div>
              <div>
                <dt>Components</dt>
                <dd>{direction.cardAndComponentTreatment}</dd>
              </div>
              <div>
                <dt>Typography</dt>
                <dd>
                  {direction.typography.displayFont.split(',')[0].replace(/'/g, '')} /{' '}
                  {direction.typography.bodyFont.split(',')[0].replace(/'/g, '')}
                </dd>
              </div>
              <div>
                <dt>Personality</dt>
                <dd>{direction.personality}</dd>
              </div>
            </dl>

            {/* Actions */}
            <div className="dc-compare-col-actions">
              <button
                type="button"
                className={`dc-btn dc-btn--primary${isSel ? ' dc-btn--active' : ''}`}
                onClick={() => onSelect(direction.id)}
                aria-pressed={isSel}
              >
                {isSel ? '✓ Selected' : 'Select direction'}
              </button>
              <button
                type="button"
                className="dc-btn dc-btn--expand"
                onClick={() => onExpandFull(direction.id)}
                title="Full-page preview"
                aria-label={`View ${direction.name} full preview`}
              >
                ⤢ Full preview
              </button>
              <button
                type="button"
                className="dc-btn dc-btn--ghost"
                onClick={() => onRemove(direction.id)}
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Selection summary + export panel ────────────────────────────────────────

interface SelectionPanelProps {
  direction: AestheticDirection;
  onExpandFull: (id: string) => void;
}

const SelectionPanel: React.FC<SelectionPanelProps> = ({ direction, onExpandFull }) => {
  const [copied, setCopied] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const markdown = useMemo(() => formatDirectionMarkdown(direction), [direction]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: select textarea
      textAreaRef.current?.select();
    }
  };

  return (
    <section className="dc-selection-panel" aria-label="Selected direction detail">
      <div className="dc-selection-header">
        <div>
          <p className="dc-selection-eyebrow">Selected direction</p>
          <h2 className="dc-selection-name">{direction.name}</h2>
          <p className="dc-selection-personality">{direction.personality}</p>
        </div>
        <div className="dc-selection-actions">
          <button
            type="button"
            className="dc-btn dc-btn--expand"
            onClick={() => onExpandFull(direction.id)}
          >
            ⤢ Full-page preview
          </button>
          <button type="button" className="dc-btn dc-btn--primary" onClick={handleCopy}>
            {copied ? '✓ Copied!' : '⎘ Copy direction brief'}
          </button>
        </div>
      </div>

      <SwatchStrip direction={direction} />

      <dl className="dc-selection-spec">
        <div>
          <dt>Layout philosophy</dt>
          <dd>{direction.layoutPhilosophy}</dd>
        </div>
        <div>
          <dt>Navigation &amp; buttons</dt>
          <dd>{direction.navAndButtonStyle}</dd>
        </div>
        <div>
          <dt>Card &amp; component treatment</dt>
          <dd>{direction.cardAndComponentTreatment}</dd>
        </div>
        <div>
          <dt>Display font</dt>
          <dd>
            {direction.typography.displayFont.split(',')[0].replace(/'/g, '')}
            {' — '}
            <span className="dc-selection-spec-note">{direction.typography.scaleNotes}</span>
          </dd>
        </div>
      </dl>

      {/* Exportable markdown — hidden textarea for copy fallback */}
      <textarea
        ref={textAreaRef}
        className="dc-selection-export"
        readOnly
        value={markdown}
        aria-label="Direction brief — ready to copy"
        rows={6}
      />
    </section>
  );
};

// ─── Root component ───────────────────────────────────────────────────────────

export const DesignCatalogue: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('browse');
  const [selectedId, setSelectedId] = useState<string>(AESTHETIC_DIRECTIONS[0].id);
  const [comparisonIds, setComparisonIds] = useState<string[]>([
    AESTHETIC_DIRECTIONS[0].id,
    AESTHETIC_DIRECTIONS[1].id,
  ]);
  const [fullPreviewId, setFullPreviewId] = useState<string | null>(null);

  const selected = useMemo(
    () => AESTHETIC_DIRECTIONS.find((d) => d.id === selectedId) ?? AESTHETIC_DIRECTIONS[0],
    [selectedId],
  );

  const fullPreviewDirection = useMemo(
    () => (fullPreviewId ? AESTHETIC_DIRECTIONS.find((d) => d.id === fullPreviewId) ?? null : null),
    [fullPreviewId],
  );

  const handleSelect = useCallback((id: string) => setSelectedId(id), []);

  const handleToggleCompare = useCallback((id: string) => {
    setComparisonIds((current) => {
      if (current.includes(id)) return current.filter((cid) => cid !== id);
      if (current.length >= 2) return [current[1], id];
      return [...current, id];
    });
  }, []);

  const handleExpandFull = useCallback((id: string) => {
    setFullPreviewId(id);
  }, []);

  const handleCloseFull = useCallback(() => setFullPreviewId(null), []);

  const handleFullPreviewNavigate = useCallback((id: string) => {
    setFullPreviewId(id);
  }, []);

  const handleFullPreviewSelect = useCallback(
    (id: string) => {
      setSelectedId(id);
    },
    [],
  );

  return (
    <>
      <main className="design-catalogue dc-root">
        {/* ── Header ── */}
        <header className="dc-header">
          <div className="dc-header-top">
            <a className="dc-return" href="/" aria-label="Return to Mikael Dental website">
              ← Mikael Dental
            </a>
            <span className="dc-header-badge">Design exploration · no production UI changed</span>
          </div>
          <h1 className="dc-heading">Choose the clinic's visual identity.</h1>
          <p className="dc-subheading">
            12 distinct design philosophies — same content, same information hierarchy, radically
            different character. Pick a direction, then we'll build it.
          </p>

          {/* View controls */}
          <nav className="dc-controls" aria-label="Catalogue view mode">
            <button
              type="button"
              className={`dc-control-btn${viewMode === 'browse' ? ' is-active' : ''}`}
              onClick={() => setViewMode('browse')}
              aria-pressed={viewMode === 'browse'}
            >
              Browse all 12
            </button>
            <button
              type="button"
              className={`dc-control-btn${viewMode === 'compare' ? ' is-active' : ''}`}
              onClick={() => setViewMode('compare')}
              aria-pressed={viewMode === 'compare'}
            >
              Side-by-side ({comparisonIds.length}/2)
            </button>
          </nav>
        </header>

        {/* ── Browse grid ── */}
        {viewMode === 'browse' && (
          <>
            <section className="dc-grid" aria-label="All aesthetic directions">
              {AESTHETIC_DIRECTIONS.map((direction, index) => (
                <AestheticCard
                  key={direction.id}
                  direction={direction}
                  index={index}
                  isSelected={selectedId === direction.id}
                  isInComparison={comparisonIds.includes(direction.id)}
                  onSelect={handleSelect}
                  onToggleCompare={handleToggleCompare}
                  onExpandFull={handleExpandFull}
                />
              ))}
            </section>

            {/* Selection detail panel */}
            <SelectionPanel direction={selected} onExpandFull={handleExpandFull} />
          </>
        )}

        {/* ── Compare view ── */}
        {viewMode === 'compare' && (
          <ComparisonView
            directions={AESTHETIC_DIRECTIONS}
            comparisonIds={comparisonIds}
            selectedId={selectedId}
            onRemove={handleToggleCompare}
            onSelect={handleSelect}
            onExpandFull={handleExpandFull}
          />
        )}
      </main>

      {/* ── Full-page overlay ── */}
      {fullPreviewDirection && (
        <FullPreviewOverlay
          direction={fullPreviewDirection}
          directions={AESTHETIC_DIRECTIONS}
          onClose={handleCloseFull}
          onSelect={handleFullPreviewSelect}
          onNavigate={handleFullPreviewNavigate}
          isSelected={selectedId === fullPreviewDirection.id}
        />
      )}
    </>
  );
};
