import type { AestheticDirection } from '../../data/aesthetics';
import {
  AESTHETIC_MEDIA_PROFILES,
  CLINIC_SNAPSHOT,
  NAV_SECTION_LINKS,
  type PreviewMode,
} from './previewContent';

export interface PreviewSectionProps {
  direction: AestheticDirection;
  mode: PreviewMode;
  onInteract: (label: string) => void;
}

export function PreviewNavigation({
  direction,
  mode,
  onInteract,
}: PreviewSectionProps): JSX.Element {
  const { navVariant } = direction.structuralArchetype;
  const media = AESTHETIC_MEDIA_PROFILES[direction.id];
  const tabIndex = mode === 'thumbnail' ? -1 : undefined;
  const isCompact = mode === 'thumbnail';

  const renderLinks = (numberedPrefix = false, bracketPrefix = false) => (
    <ul className="ap-nav-links" aria-label="Clinic navigation">
      {NAV_SECTION_LINKS.map((label, idx) => {
        const prefix = numberedPrefix
          ? `0${idx + 1} `
          : bracketPrefix
            ? `[0${idx + 1}] `
            : '';
        return (
          <li key={label} className="ap-nav-link-item">
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-nav-link"
              onClick={() => onInteract(`Nav: ${label}`)}
            >
              {prefix ? <span className="ap-mono-prefix">{prefix}</span> : null}
              <span>{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (navVariant === 'utility-sticky') {
    return (
      <header className="ap-nav ap-nav--utility-sticky">
        {!isCompact ? (
          <div className="ap-nav-utility-strip">
            <span>{CLINIC_SNAPSHOT.hoursWeekdays}</span>
            <span>{CLINIC_SNAPSHOT.ratingLabel}</span>
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-nav-utility-phone"
              onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
            >
              {CLINIC_SNAPSHOT.phoneDisplay}
            </button>
          </div>
        ) : null}
        <div className="ap-nav-main-row">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
            <span className="ap-brand-sub">{CLINIC_SNAPSHOT.shortAddress}</span>
          </button>
          {!isCompact ? renderLinks() : null}
          <div className="ap-nav-actions">
            {isCompact ? (
              <span className="ap-nav-phone-text">{CLINIC_SNAPSHOT.phoneDisplay}</span>
            ) : null}
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-btn-primary ap-nav-cta"
              onClick={() => onInteract(media.primaryCta)}
            >
              {media.primaryCta}
            </button>
          </div>
        </div>
      </header>
    );
  }

  if (navVariant === 'editorial-center') {
    return (
      <header className="ap-nav ap-nav--editorial-center">
        <div className="ap-nav-masthead">
          <span className="ap-nav-folio">
            Est. {CLINIC_SNAPSHOT.founded} · Paharganj
          </span>
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
          </button>
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-phone"
            onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
          >
            {CLINIC_SNAPSHOT.phoneDisplay}
          </button>
        </div>
        <div className="ap-nav-subbar">
          {!isCompact ? renderLinks() : <span className="ap-nav-compact-note">Treatments · Fees · Dr. Afreen · Visit</span>}
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-btn-primary ap-nav-cta"
            onClick={() => onInteract(media.primaryCta)}
          >
            {media.primaryCta}
          </button>
        </div>
      </header>
    );
  }

  if (navVariant === 'bordered-cells') {
    return (
      <header className="ap-nav ap-nav--bordered-cells">
        <div className="ap-nav-cell ap-nav-cell-brand">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
          </button>
        </div>
        {!isCompact ? (
          <div className="ap-nav-cell ap-nav-cell-links">{renderLinks()}</div>
        ) : null}
        <div className="ap-nav-cell ap-nav-cell-phone">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-phone"
            onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
          >
            {CLINIC_SNAPSHOT.phoneDisplay}
          </button>
        </div>
        <div className="ap-nav-cell ap-nav-cell-cta">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-btn-primary ap-nav-cta"
            onClick={() => onInteract(media.primaryCta)}
          >
            {media.primaryCta}
          </button>
        </div>
      </header>
    );
  }

  if (navVariant === 'ruled-bar') {
    return (
      <header className="ap-nav ap-nav--ruled-bar">
        <div className="ap-nav-cell ap-nav-cell-brand">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
            <span className="ap-brand-sub">EST. {CLINIC_SNAPSHOT.founded}</span>
          </button>
        </div>
        {!isCompact ? (
          <div className="ap-nav-cell ap-nav-cell-links">{renderLinks()}</div>
        ) : null}
        <div className="ap-nav-cell ap-nav-cell-phone">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-phone"
            onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
          >
            {CLINIC_SNAPSHOT.phoneDisplay}
          </button>
        </div>
        <div className="ap-nav-cell ap-nav-cell-cta">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-btn-primary ap-nav-cta"
            onClick={() => onInteract(media.primaryCta)}
          >
            {media.primaryCta}
          </button>
        </div>
      </header>
    );
  }

  if (navVariant === 'technical-tabs') {
    return (
      <header className="ap-nav ap-nav--technical-tabs">
        <div className="ap-nav-main-row">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-tech-code">DOC-MDC-2018</span>
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
          </button>
          {!isCompact ? renderLinks(false, true) : null}
          <div className="ap-nav-actions">
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-nav-phone"
              onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
            >
              {CLINIC_SNAPSHOT.phoneDisplay}
            </button>
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-btn-primary ap-nav-cta"
              onClick={() => onInteract(media.primaryCta)}
            >
              {media.primaryCta}
            </button>
          </div>
        </div>
      </header>
    );
  }

  if (navVariant === 'numbered-index') {
    return (
      <header className="ap-nav ap-nav--numbered-index">
        <div className="ap-nav-main-row">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-brand"
            onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
          >
            <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
          </button>
          {!isCompact ? renderLinks(true, false) : null}
          <div className="ap-nav-actions">
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-nav-phone"
              onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
            >
              {CLINIC_SNAPSHOT.phoneDisplay}
            </button>
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-btn-primary ap-nav-cta"
              onClick={() => onInteract(media.primaryCta)}
            >
              {media.primaryCta}
            </button>
          </div>
        </div>
      </header>
    );
  }

  if (navVariant === 'saas-bar') {
    return (
      <header className="ap-nav ap-nav--saas-bar">
        <div className="ap-nav-main-row">
          <div className="ap-nav-brand-cluster">
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-nav-brand"
              onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
            >
              <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
            </button>
            <span className="ap-saas-status-pill">4.9 ★ · 154 Reviews</span>
          </div>
          {!isCompact ? renderLinks() : null}
          <div className="ap-nav-actions">
            {!isCompact ? (
              <button
                type="button"
                tabIndex={tabIndex}
                className="ap-nav-phone"
                onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
              >
                {CLINIC_SNAPSHOT.phoneDisplay}
              </button>
            ) : null}
            <button
              type="button"
              tabIndex={tabIndex}
              className="ap-btn-primary ap-nav-cta"
              onClick={() => onInteract(media.primaryCta)}
            >
              {media.primaryCta}
            </button>
          </div>
        </div>
      </header>
    );
  }

  // Remaining 5 navVariants: airy-minimal, brass-split, washi-hairline, dot-compact, pill-quiet
  return (
    <header className={`ap-nav ap-nav--${navVariant}`}>
      <div className="ap-nav-main-row">
        <button
          type="button"
          tabIndex={tabIndex}
          className="ap-nav-brand"
          onClick={() => onInteract(CLINIC_SNAPSHOT.brandShort)}
        >
          {navVariant === 'dot-compact' ? (
            <span className="ap-dot-marker" aria-hidden="true" />
          ) : null}
          <span className="ap-brand-name">{CLINIC_SNAPSHOT.brandShort}</span>
          {navVariant === 'brass-split' ? (
            <span className="ap-brand-sub">Paharganj Atelier</span>
          ) : null}
        </button>
        {!isCompact ? renderLinks() : null}
        <div className="ap-nav-actions">
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-nav-phone"
            onClick={() => onInteract(`Call ${CLINIC_SNAPSHOT.phoneDisplay}`)}
          >
            {CLINIC_SNAPSHOT.phoneDisplay}
          </button>
          <button
            type="button"
            tabIndex={tabIndex}
            className="ap-btn-primary ap-nav-cta"
            onClick={() => onInteract(media.primaryCta)}
          >
            {media.primaryCta}
          </button>
        </div>
      </div>
    </header>
  );
}
