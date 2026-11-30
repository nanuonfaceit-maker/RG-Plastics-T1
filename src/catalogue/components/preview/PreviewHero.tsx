import type { AestheticDirection } from '../../data/aesthetics';
import {
  AESTHETIC_MEDIA_PROFILES,
  CLINIC_SNAPSHOT,
  HERO_CLINICAL_FACTS,
  handlePreviewImageError,
  type PreviewMode,
} from './previewContent';

export interface PreviewHeroProps {
  direction: AestheticDirection;
  mode: PreviewMode;
  onInteract: (label: string) => void;
}

export function PreviewHero({
  direction,
  mode,
  onInteract,
}: PreviewHeroProps): JSX.Element {
  const { heroVariant } = direction.structuralArchetype;
  const media = AESTHETIC_MEDIA_PROFILES[direction.id];
  const tabIndex = mode === 'thumbnail' ? -1 : undefined;
  const isThumbnail = mode === 'thumbnail';

  const renderButtons = (primaryExtraClass = '') => (
    <div className="ap-hero-actions">
      <button
        type="button"
        tabIndex={tabIndex}
        className={`ap-btn-primary ${primaryExtraClass}`.trim()}
        onClick={() => onInteract(`Hero CTA: ${media.primaryCta}`)}
      >
        {media.primaryCta}
      </button>
      <button
        type="button"
        tabIndex={tabIndex}
        className="ap-btn-secondary"
        onClick={() => onInteract(`Hero Secondary: ${media.secondaryCta}`)}
      >
        {media.secondaryCta}
      </button>
    </div>
  );

  const renderFacts = () => (
    <ul className="ap-hero-facts" aria-label="Key clinical standards">
      {HERO_CLINICAL_FACTS.map((fact) => (
        <li key={fact} className="ap-hero-fact-item">
          {fact}
        </li>
      ))}
    </ul>
  );

  const renderPhoto = (extraClass = '') => (
    <figure className={`ap-media ap-hero-media ${extraClass}`.trim()}>
      <img
        src={media.heroPhoto.src}
        alt={media.heroPhoto.alt}
        loading="lazy"
        decoding="async"
        onError={handlePreviewImageError}
      />
      {!isThumbnail ? (
        <figcaption className="ap-media-caption">{media.heroPhoto.caption}</figcaption>
      ) : null}
    </figure>
  );

  if (heroVariant === 'oversized-type') {
    return (
      <section className="ap-hero ap-hero--oversized-type" aria-label="Clinic overview">
        <div className="ap-hero-top-display">
          <p className="ap-kicker">{media.eyebrow}</p>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
        </div>
        <div className="ap-hero-sub-split">
          <div className="ap-hero-copy">
            <p className="ap-hero-subline">{media.heroSubline}</p>
            {renderFacts()}
            {renderButtons()}
          </div>
          <div className="ap-hero-visual">{renderPhoto()}</div>
        </div>
      </section>
    );
  }

  if (heroVariant === 'daylight-centered') {
    return (
      <section className="ap-hero ap-hero--daylight-centered" aria-label="Clinic overview">
        <div className="ap-hero-centered-stack">
          <p className="ap-kicker">{media.eyebrow}</p>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderButtons()}
          {renderFacts()}
        </div>
        <div className="ap-hero-wide-media">{renderPhoto()}</div>
      </section>
    );
  }

  if (heroVariant === 'ma-spine') {
    return (
      <section className="ap-hero ap-hero--ma-spine" aria-label="Clinic overview">
        <div className="ap-ma-spine-inner">
          <div className="ap-ma-title-rail">
            <p className="ap-kicker">{media.eyebrow}</p>
            <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          </div>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderFacts()}
          {renderButtons()}
          {renderPhoto('ap-ma-media')}
        </div>
      </section>
    );
  }

  if (heroVariant === 'color-block') {
    return (
      <section className="ap-hero ap-hero--color-block" aria-label="Clinic overview">
        <div className="ap-hero-color-panel ap-band-accent">
          <p className="ap-kicker">{media.eyebrow}</p>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderFacts()}
          {renderButtons('ap-btn-on-accent')}
        </div>
        <div className="ap-hero-plaster-panel">
          {renderPhoto()}
          <div className="ap-agency-stat-bar">
            <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
            <span>{CLINIC_SNAPSHOT.shortAddress}</span>
          </div>
        </div>
      </section>
    );
  }

  if (heroVariant === 'poster-split') {
    return (
      <section className="ap-hero ap-hero--poster-split" aria-label="Clinic overview">
        <div className="ap-hero-copy">
          <span className="ap-brutal-sticker">{media.eyebrow}</span>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderFacts()}
          {renderButtons()}
        </div>
        <div className="ap-hero-visual ap-brutal-frame">
          {renderPhoto()}
          <div className="ap-brutal-caption-strip">
            <span>{CLINIC_SNAPSHOT.shortAddress}</span>
            <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
          </div>
        </div>
      </section>
    );
  }

  if (heroVariant === 'blueprint-zone') {
    return (
      <section className="ap-hero ap-hero--blueprint-zone" aria-label="Clinic overview">
        <div className="ap-blueprint-zone-a">
          <div className="ap-blueprint-meta-row">
            <span className="ap-kicker">{media.eyebrow}</span>
            <span className="ap-mono-tag">SCALE 1:1 · DELHI 110055</span>
          </div>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderFacts()}
          {renderButtons()}
        </div>
        <div className="ap-blueprint-zone-b">
          <div className="ap-blueprint-plate-header">
            <span>FIG. 00 // OPERATORY SUITE</span>
            <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
          </div>
          {renderPhoto()}
        </div>
      </section>
    );
  }

  if (heroVariant === 'bento-hero') {
    return (
      <section className="ap-hero ap-hero--bento-hero" aria-label="Clinic overview">
        <div className="ap-bento-hero-main">
          <p className="ap-kicker">{media.eyebrow}</p>
          <h2 className="ap-hero-title">{media.heroHeadline}</h2>
          <p className="ap-hero-subline">{media.heroSubline}</p>
          {renderFacts()}
          {renderButtons()}
        </div>
        <div className="ap-bento-hero-side">
          {renderPhoto()}
          <div className="ap-bento-telemetry-row">
            <span>{CLINIC_SNAPSHOT.hoursWeekdays}</span>
            <span>{CLINIC_SNAPSHOT.phoneDisplay}</span>
          </div>
        </div>
      </section>
    );
  }

  if (heroVariant === 'soft-oasis') {
    return (
      <section className="ap-hero ap-hero--soft-oasis" aria-label="Clinic overview">
        <div className="ap-soft-oasis-card">
          <div className="ap-hero-copy">
            <span className="ap-soft-pill-badge">{media.eyebrow}</span>
            <h2 className="ap-hero-title">{media.heroHeadline}</h2>
            <p className="ap-hero-subline">{media.heroSubline}</p>
            {renderFacts()}
            {renderButtons()}
          </div>
          <div className="ap-hero-visual">{renderPhoto()}</div>
        </div>
      </section>
    );
  }

  // Remaining 4 heroVariants: swiss-12col, asymmetric-magazine, corporate-band, dark-gallery
  return (
    <section className={`ap-hero ap-hero--${heroVariant}`} aria-label="Clinic overview">
      <div className="ap-hero-copy">
        <p className="ap-kicker">{media.eyebrow}</p>
        <h2 className="ap-hero-title">{media.heroHeadline}</h2>
        <p className="ap-hero-subline">{media.heroSubline}</p>
        {renderFacts()}
        {renderButtons()}
      </div>
      <div className="ap-hero-visual">
        {renderPhoto()}
        <div className="ap-hero-meta-footnote">
          <span>{CLINIC_SNAPSHOT.shortAddress}</span>
          <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
        </div>
      </div>
    </section>
  );
}
