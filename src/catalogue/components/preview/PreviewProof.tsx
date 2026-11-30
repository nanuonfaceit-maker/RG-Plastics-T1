import type { AestheticDirection } from '../../data/aesthetics';
import {
  AESTHETIC_MEDIA_PROFILES,
  CLINIC_SNAPSHOT,
  handlePreviewImageError,
  type PreviewMode,
} from './previewContent';

export interface PreviewProofProps {
  direction: AestheticDirection;
  mode: PreviewMode;
  onInteract: (label: string) => void;
}

export function PreviewProof({
  direction,
  mode,
  onInteract,
}: PreviewProofProps): JSX.Element {
  const { proofVariant } = direction.structuralArchetype;
  const media = AESTHETIC_MEDIA_PROFILES[direction.id];
  const { doctor, primaryReview, secondaryReview } = CLINIC_SNAPSHOT;
  const tabIndex = mode === 'thumbnail' ? -1 : undefined;
  const isFull = mode === 'full';
  const isThumbnail = mode === 'thumbnail';

  const renderPortrait = (extraClass = '') => (
    <figure className={`ap-media ap-portrait-frame ${extraClass}`.trim()}>
      <img
        src={doctor.portraitSrc}
        alt={doctor.portraitAlt}
        className="ap-portrait-img"
        loading="lazy"
        decoding="async"
        onError={handlePreviewImageError}
      />
    </figure>
  );

  const renderClinicPhoto = (extraClass = '') => (
    <figure className={`ap-media ap-proof-photo ${extraClass}`.trim()}>
      <img
        src={media.proofPhoto.src}
        alt={media.proofPhoto.alt}
        loading="lazy"
        decoding="async"
        onError={handlePreviewImageError}
      />
      {!isThumbnail ? (
        <figcaption className="ap-media-caption">{media.proofPhoto.caption}</figcaption>
      ) : null}
    </figure>
  );

  const renderPillars = () =>
    isFull ? (
      <ul className="ap-pillars-list" aria-label="Clinical care protocols">
        {doctor.pillars.map((pillar) => (
          <li key={pillar.title} className="ap-pillar-item">
            <strong className="ap-pillar-title">{pillar.title}</strong>
            <span className="ap-pillar-detail">{pillar.detail}</span>
          </li>
        ))}
      </ul>
    ) : null;

  const renderReviewCard = (extraClass = '') => (
    <div className={`ap-review-block ${extraClass}`.trim()}>
      <div className="ap-review-top">
        <span className="ap-rating-badge">{CLINIC_SNAPSHOT.ratingLabel}</span>
        <span className="ap-review-source">{primaryReview.source}</span>
      </div>
      <blockquote className="ap-review-quote">“{primaryReview.reviewText}”</blockquote>
      <p className="ap-review-author">
        — {primaryReview.patientName} · {primaryReview.procedure}
      </p>
      {isFull ? (
        <div className="ap-secondary-review">
          <blockquote className="ap-review-quote">“{secondaryReview.reviewText}”</blockquote>
          <p className="ap-review-author">
            — {secondaryReview.patientName} · {secondaryReview.procedure}
          </p>
        </div>
      ) : null}
    </div>
  );

  if (proofVariant === 'sticker-box') {
    return (
      <section className="ap-proof ap-proof--sticker-box" aria-label="Doctor credentials and patient reviews">
        <div className="ap-sticker-header">
          <h3>{doctor.name}</h3>
          <span>{doctor.experience} · {doctor.patientsTreated}</span>
        </div>
        <div className="ap-sticker-grid">
          <div className="ap-sticker-doctor">
            {renderPortrait()}
            <div className="ap-doctor-copy">
              <p className="ap-credential">{doctor.credential}</p>
              <p className="ap-doctor-quote">“{doctor.quote}”</p>
              {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
              {renderPillars()}
              <button
                type="button"
                tabIndex={tabIndex}
                className="ap-btn-secondary"
                onClick={() => onInteract(`Doctor Profile: ${doctor.name}`)}
              >
                Meet Dr. Afreen
              </button>
            </div>
          </div>
          <div className="ap-sticker-evidence">
            {renderClinicPhoto()}
            {renderReviewCard('ap-review-boxed')}
          </div>
        </div>
      </section>
    );
  }

  if (proofVariant === 'centered-vignette') {
    return (
      <section className="ap-proof ap-proof--centered-vignette" aria-label="Doctor and patient proof">
        <div className="ap-ma-spine-inner">
          <div className="ap-vignette-card">
            <div className="ap-vignette-doctor">
              {renderPortrait('ap-vignette-portrait')}
              <p className="ap-kicker">{doctor.credential}</p>
              <h3 className="ap-section-title">{doctor.name}</h3>
              <p className="ap-doctor-quote">“{doctor.quote}”</p>
              <p className="ap-vignette-stats">
                {doctor.experience} · {doctor.patientsTreated}
              </p>
              {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
              {renderPillars()}
            </div>
            <div className="ap-vignette-split">
              {renderClinicPhoto()}
              {renderReviewCard()}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (proofVariant === 'type-wall') {
    return (
      <section className="ap-proof ap-proof--type-wall" aria-label="Doctor philosophy and reviews">
        <div className="ap-type-wall-quote-band">
          <p className="ap-kicker">CLINICAL PHILOSOPHY · {doctor.experience}</p>
          <h3 className="ap-type-wall-headline">“{doctor.quote}”</h3>
        </div>
        <div className="ap-type-wall-grid">
          <div className="ap-type-wall-doctor">
            {renderPortrait()}
            <div>
              <p className="ap-doctor-name">{doctor.name}</p>
              <p className="ap-credential">{doctor.credential}</p>
              <p className="ap-vignette-stats">{doctor.patientsTreated}</p>
              {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
            </div>
          </div>
          <div className="ap-type-wall-review">
            <div className="ap-type-wall-metric">{CLINIC_SNAPSHOT.ratingLabel}</div>
            {renderReviewCard()}
          </div>
          <div className="ap-type-wall-photo">{renderClinicPhoto()}</div>
        </div>
        {renderPillars()}
      </section>
    );
  }

  if (proofVariant === 'cobalt-band') {
    return (
      <section className="ap-proof ap-proof--cobalt-band ap-band-accent" aria-label="Doctor credentials and patient reviews">
        <div className="ap-cobalt-grid">
          <div className="ap-cobalt-doctor">
            {renderPortrait()}
            <div className="ap-doctor-copy">
              <p className="ap-kicker">{doctor.credential}</p>
              <h3 className="ap-section-title">{doctor.name}</h3>
              <p className="ap-doctor-quote">“{doctor.quote}”</p>
              <p className="ap-vignette-stats">
                {doctor.experience} · {doctor.patientsTreated}
              </p>
              {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
              {renderPillars()}
              <button
                type="button"
                tabIndex={tabIndex}
                className="ap-btn-primary ap-btn-on-accent"
                onClick={() => onInteract(`Book with ${doctor.name}`)}
              >
                Consult Dr. Afreen
              </button>
            </div>
          </div>
          <div className="ap-cobalt-right">
            {renderClinicPhoto()}
            <div className="ap-cobalt-review-surface">{renderReviewCard()}</div>
          </div>
        </div>
      </section>
    );
  }

  if (proofVariant === 'caption-plate') {
    return (
      <section className="ap-proof ap-proof--caption-plate" aria-label="Clinical documentation and patient proof">
        <div className="ap-section-head">
          <div>
            <p className="ap-kicker">DOC-03 // CLINICAL AUTHORITY</p>
            <h3 className="ap-section-title">{doctor.name}</h3>
          </div>
          <span className="ap-mono-tag">
            {doctor.experience} · {doctor.patientsTreated}
          </span>
        </div>
        <div className="ap-plates-grid">
          <div className="ap-plate-card">
            <div className="ap-plate-bar">FIG. 01 // LEAD DENTAL SURGEON</div>
            {renderPortrait()}
            <div className="ap-plate-body">
              <p className="ap-credential">{doctor.credential}</p>
              <p className="ap-doctor-quote">“{doctor.quote}”</p>
              {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
            </div>
          </div>
          <div className="ap-plate-card">
            <div className="ap-plate-bar">FIG. 02 // PAHARGANJ FACILITY &amp; AUDIT</div>
            {renderClinicPhoto()}
            <div className="ap-plate-body">{renderReviewCard()}</div>
          </div>
        </div>
        {renderPillars()}
      </section>
    );
  }

  if (proofVariant === 'bento-trust') {
    return (
      <section className="ap-proof ap-proof--bento-trust" aria-label="Doctor telemetry and verified reviews">
        <div className="ap-bento-trust-grid">
          <div className="ap-bento-cell ap-bento-doctor-cell">
            {renderPortrait()}
            <div className="ap-doctor-copy">
              <p className="ap-kicker">{doctor.credential}</p>
              <h3 className="ap-section-title">{doctor.name}</h3>
              <div className="ap-kpi-strip">
                <span>{doctor.experience}</span>
                <span>{doctor.patientsTreated}</span>
              </div>
              <p className="ap-doctor-quote">“{doctor.quote}”</p>
            </div>
          </div>
          <div className="ap-bento-cell ap-bento-facility-cell">
            {renderClinicPhoto()}
            {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
            {renderPillars()}
          </div>
          <div className="ap-bento-cell ap-bento-review-cell">
            {renderReviewCard()}
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-btn-primary"
              onClick={() => onInteract(`Book with ${doctor.name}`)}
            >
              Schedule with Dr. Afreen
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Remaining structured split layouts:
  // split-4-8, pullquote-marginalia, trust-panel, lounge-50-50, dark-dossier, soft-hospitality
  return (
    <section className={`ap-proof ap-proof--${proofVariant}`} aria-label="Doctor credentials and patient reviews">
      <div className={`ap-proof-layout ap-proof-layout--${proofVariant}`}>
        <div className="ap-proof-lead">
          {renderPortrait()}
          <div className="ap-proof-stats">
            <span>{doctor.experience}</span>
            <span>{doctor.patientsTreated}</span>
          </div>
        </div>
        <div className="ap-proof-body">
          <p className="ap-kicker">{doctor.credential}</p>
          <h3 className="ap-section-title">{doctor.name}</h3>
          <p className="ap-doctor-quote">“{doctor.quote}”</p>
          {isFull ? <p className="ap-doctor-bio">{doctor.bio}</p> : null}
          {renderPillars()}
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-btn-secondary ap-proof-cta"
            onClick={() => onInteract(`Doctor Profile: ${doctor.name}`)}
          >
            About Dr. Afreen Fatima
          </button>
        </div>
        <div className="ap-proof-aside">
          {renderClinicPhoto()}
          {renderReviewCard()}
        </div>
      </div>
    </section>
  );
}
