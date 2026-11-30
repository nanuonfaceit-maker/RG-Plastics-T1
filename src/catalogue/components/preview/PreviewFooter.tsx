import type { AestheticDirection } from '../../data/aesthetics';
import { CLINIC_SNAPSHOT, type PreviewMode } from './previewContent';

export interface PreviewFooterProps {
  direction: AestheticDirection;
  mode: PreviewMode;
  onInteract: (label: string) => void;
}

export function PreviewFooter({
  direction,
  mode,
  onInteract,
}: PreviewFooterProps): JSX.Element {
  const { footerVariant } = direction.structuralArchetype;
  const tabIndex = mode === 'thumbnail' ? -1 : undefined;

  const transitSummary = CLINIC_SNAPSHOT.transit
    .map((t) => `${t.line} (${t.distance})`)
    .join(' · ');

  const renderPhoneButton = (extraClass = '') => (
    <button
      type="button"
      tabIndex={tabIndex}
      className={`ap-footer-phone ${extraClass}`.trim()}
      onClick={() => onInteract(`Footer Call: ${CLINIC_SNAPSHOT.phoneDisplay}`)}
    >
      {CLINIC_SNAPSHOT.phoneDisplay}
    </button>
  );

  const renderDirectionsButton = () => (
    <button
      type="button"
      tabIndex={tabIndex}
      className="ap-footer-action"
      onClick={() => onInteract('Directions: Paharganj Clinic')}
    >
      Directions &amp; Map →
    </button>
  );

  if (footerVariant === 'colophon') {
    return (
      <footer className="ap-footer ap-footer--colophon">
        <div className="ap-colophon-inner">
          <p className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</p>
          <p className="ap-footer-prose">{CLINIC_SNAPSHOT.fullAddress}</p>
          <p className="ap-footer-prose">
            {CLINIC_SNAPSHOT.hoursWeekdays} · {CLINIC_SNAPSHOT.hoursSunday}
          </p>
          <p className="ap-footer-prose">{transitSummary}</p>
          <div className="ap-colophon-actions">
            {renderPhoneButton()}
            {renderDirectionsButton()}
          </div>
          <p className="ap-footer-legal">{CLINIC_SNAPSHOT.copyright}</p>
        </div>
      </footer>
    );
  }

  if (footerVariant === 'single-hairline') {
    return (
      <footer className="ap-footer ap-footer--single-hairline">
        <div className="ap-ma-spine-inner ap-single-hairline-inner">
          <p className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</p>
          <p className="ap-footer-prose">{CLINIC_SNAPSHOT.fullAddress}</p>
          <div className="ap-hairline-meta">
            <span>
              {CLINIC_SNAPSHOT.hoursWeekdays} · {CLINIC_SNAPSHOT.hoursSunday}
            </span>
            <span>{transitSummary}</span>
            {renderPhoneButton()}
          </div>
          <p className="ap-footer-legal">{CLINIC_SNAPSHOT.copyright}</p>
        </div>
      </footer>
    );
  }

  if (footerVariant === 'monumental-wordmark') {
    return (
      <footer className="ap-footer ap-footer--monumental-wordmark">
        <div className="ap-footer-cols ap-footer-cols--3">
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Address</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
          </div>
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Clinic Hours</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
          </div>
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Transit &amp; Line</h4>
            <p className="ap-footer-text">{transitSummary}</p>
            {renderPhoneButton()}
          </div>
        </div>
        <div className="ap-wordmark-banner" aria-hidden="true">
          MIKAEL DENTAL
        </div>
        <div className="ap-footer-bottom-bar">
          <span>{CLINIC_SNAPSHOT.copyright}</span>
          {renderDirectionsButton()}
        </div>
      </footer>
    );
  }

  if (footerVariant === 'marquee-blocks') {
    return (
      <footer className="ap-footer ap-footer--marquee-blocks">
        <div className="ap-marquee-tiles">
          <div className="ap-marquee-tile">
            <h4 className="ap-footer-heading">CLINIC ADDRESS</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
          </div>
          <div className="ap-marquee-tile">
            <h4 className="ap-footer-heading">HOURS</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
          </div>
          <div className="ap-marquee-tile">
            <h4 className="ap-footer-heading">METRO &amp; PHONE</h4>
            <p className="ap-footer-text">{transitSummary}</p>
            {renderPhoneButton()}
          </div>
        </div>
        <div className="ap-marquee-bottom">
          <span>{CLINIC_SNAPSHOT.brandFull}</span>
          <span>{CLINIC_SNAPSHOT.copyright}</span>
        </div>
      </footer>
    );
  }

  if (footerVariant === 'title-block') {
    return (
      <footer className="ap-footer ap-footer--title-block">
        <div className="ap-title-block-grid">
          <div className="ap-tb-cell">
            <span className="ap-tb-label">PROJECT</span>
            <strong className="ap-tb-value">{CLINIC_SNAPSHOT.brandFull}</strong>
          </div>
          <div className="ap-tb-cell ap-tb-cell-wide">
            <span className="ap-tb-label">SITE ADDRESS</span>
            <span className="ap-tb-value">{CLINIC_SNAPSHOT.fullAddress}</span>
          </div>
          <div className="ap-tb-cell">
            <span className="ap-tb-label">OPERATING HOURS</span>
            <span className="ap-tb-value">
              {CLINIC_SNAPSHOT.hoursWeekdays} · {CLINIC_SNAPSHOT.hoursSunday}
            </span>
          </div>
          <div className="ap-tb-cell">
            <span className="ap-tb-label">METRO TRANSIT</span>
            <span className="ap-tb-value">{transitSummary}</span>
          </div>
          <div className="ap-tb-cell">
            <span className="ap-tb-label">DIRECT TEL</span>
            {renderPhoneButton()}
          </div>
        </div>
        <div className="ap-footer-bottom-bar">
          <span>{CLINIC_SNAPSHOT.copyright}</span>
          {renderDirectionsButton()}
        </div>
      </footer>
    );
  }

  if (footerVariant === 'coordinate-ledger') {
    return (
      <footer className="ap-footer ap-footer--coordinate-ledger">
        <div className="ap-ledger-grid">
          <div className="ap-ledger-cell">
            <h4 className="ap-footer-heading">01 / ADDRESS</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
          </div>
          <div className="ap-ledger-cell">
            <h4 className="ap-footer-heading">02 / HOURS</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
          </div>
          <div className="ap-ledger-cell">
            <h4 className="ap-footer-heading">03 / TRANSIT</h4>
            <p className="ap-footer-text">{transitSummary}</p>
          </div>
          <div className="ap-ledger-cell">
            <h4 className="ap-footer-heading">04 / DIRECT LINE</h4>
            {renderPhoneButton()}
            {renderDirectionsButton()}
          </div>
        </div>
        <div className="ap-footer-bottom-bar">
          <span>{CLINIC_SNAPSHOT.brandFull}</span>
          <span>{CLINIC_SNAPSHOT.copyright}</span>
        </div>
      </footer>
    );
  }

  if (footerVariant === 'brass-boutique') {
    return (
      <footer className="ap-footer ap-footer--brass-boutique">
        <div className="ap-brass-rule-title">
          <span className="ap-brass-line" aria-hidden="true" />
          <span className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</span>
          <span className="ap-brass-line" aria-hidden="true" />
        </div>
        <div className="ap-footer-cols ap-footer-cols--3">
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Location</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
          </div>
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Hours</h4>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
          </div>
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Concierge</h4>
            <p className="ap-footer-text">{transitSummary}</p>
            {renderPhoneButton()}
          </div>
        </div>
        <div className="ap-footer-bottom-bar">
          <span>{CLINIC_SNAPSHOT.copyright}</span>
          {renderDirectionsButton()}
        </div>
      </footer>
    );
  }

  if (footerVariant === 'agency-split') {
    return (
      <footer className="ap-footer ap-footer--agency-split">
        <div className="ap-agency-footer-grid">
          <div className="ap-agency-footer-lead">
            <p className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</p>
            <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
            {renderDirectionsButton()}
          </div>
          <div className="ap-agency-footer-meta">
            <div>
              <h4 className="ap-footer-heading">Hours</h4>
              <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
              <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
            </div>
            <div>
              <h4 className="ap-footer-heading">Transit &amp; Phone</h4>
              <p className="ap-footer-text">{transitSummary}</p>
              {renderPhoneButton()}
            </div>
          </div>
        </div>
        <div className="ap-footer-bottom-bar">
          <span>{CLINIC_SNAPSHOT.copyright}</span>
          <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
        </div>
      </footer>
    );
  }

  if (footerVariant === 'rounded-soft') {
    return (
      <footer className="ap-footer ap-footer--rounded-soft">
        <div className="ap-soft-footer-card">
          <div className="ap-footer-cols ap-footer-cols--3">
            <div className="ap-footer-col">
              <p className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</p>
              <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
            </div>
            <div className="ap-footer-col">
              <h4 className="ap-footer-heading">Gentle Hours</h4>
              <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
              <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
            </div>
            <div className="ap-footer-col">
              <h4 className="ap-footer-heading">Metro &amp; Care Line</h4>
              <p className="ap-footer-text">{transitSummary}</p>
              {renderPhoneButton()}
            </div>
          </div>
          <div className="ap-footer-bottom-bar">
            <span>{CLINIC_SNAPSHOT.copyright}</span>
            {renderDirectionsButton()}
          </div>
        </div>
      </footer>
    );
  }

  // Remaining structured multi-column footers: enterprise-4col, quiet-3col, product-4col
  const colCount = footerVariant === 'quiet-3col' ? 3 : 4;
  return (
    <footer className={`ap-footer ap-footer--${footerVariant}`}>
      <div className={`ap-footer-cols ap-footer-cols--${colCount}`}>
        <div className="ap-footer-col">
          <p className="ap-footer-brand">{CLINIC_SNAPSHOT.brandFull}</p>
          <p className="ap-footer-text">{CLINIC_SNAPSHOT.tagline}</p>
          <p className="ap-footer-text">{CLINIC_SNAPSHOT.ratingLabel}</p>
        </div>
        <div className="ap-footer-col">
          <h4 className="ap-footer-heading">Location</h4>
          <p className="ap-footer-text">{CLINIC_SNAPSHOT.fullAddress}</p>
        </div>
        <div className="ap-footer-col">
          <h4 className="ap-footer-heading">Hours &amp; Transit</h4>
          <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursWeekdays}</p>
          <p className="ap-footer-text">{CLINIC_SNAPSHOT.hoursSunday}</p>
          <p className="ap-footer-text">{transitSummary}</p>
        </div>
        {colCount === 4 ? (
          <div className="ap-footer-col">
            <h4 className="ap-footer-heading">Direct Contact</h4>
            {renderPhoneButton()}
            {renderDirectionsButton()}
          </div>
        ) : null}
      </div>
      <div className="ap-footer-bottom-bar">
        <span>{CLINIC_SNAPSHOT.copyright}</span>
        {colCount === 3 ? renderPhoneButton() : <span>{CLINIC_SNAPSHOT.shortAddress}</span>}
      </div>
    </footer>
  );
}
