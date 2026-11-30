import type { AestheticDirection } from '../../data/aesthetics';
import {
  CONSULTATION_BENCHMARK,
  PREVIEW_TREATMENTS,
  type PreviewMode,
  type PreviewTreatmentItem,
} from './previewContent';

export interface PreviewServicesProps {
  direction: AestheticDirection;
  mode: PreviewMode;
  onInteract: (label: string) => void;
}

export function PreviewServices({
  direction,
  mode,
  onInteract,
}: PreviewServicesProps): JSX.Element {
  const { servicesVariant } = direction.structuralArchetype;
  const tabIndex = mode === 'thumbnail' ? -1 : undefined;
  const isThumbnail = mode === 'thumbnail';
  const items: ReadonlyArray<PreviewTreatmentItem> = isThumbnail
    ? PREVIEW_TREATMENTS.slice(0, 4)
    : PREVIEW_TREATMENTS;

  const renderSectionHeader = (eyebrow: string, heading: string) => (
    <div className="ap-section-head">
      <div className="ap-section-head-copy">
        <p className="ap-kicker">{eyebrow}</p>
        <h3 className="ap-section-title">{heading}</h3>
      </div>
      <div className="ap-consult-benchmark">
        <span className="ap-benchmark-label">{CONSULTATION_BENCHMARK.label}</span>
        <span className="ap-benchmark-meta">
          {CONSULTATION_BENCHMARK.price} · {CONSULTATION_BENCHMARK.duration}
        </span>
      </div>
    </div>
  );

  const renderCompactFootnote = () =>
    isThumbnail ? (
      <p className="ap-services-footnote">
        Also: Laser Teeth Whitening ({PREVIEW_TREATMENTS[4].startingPrice}) · Custom Dentures &amp;
        Crowns ({PREVIEW_TREATMENTS[5].startingPrice}) · 0% EMI on Implants &amp; Aligners
      </p>
    ) : null;

  if (servicesVariant === 'spec-table' || servicesVariant === 'schedule-board') {
    const isSchedule = servicesVariant === 'schedule-board';
    return (
      <section
        className={`ap-services ap-services--${servicesVariant}`}
        aria-label="Treatments and fee schedule"
      >
        {renderSectionHeader(
          isSchedule ? 'SPEC-02 // TARIFF SCHEDULE' : '02 // CLINICAL TARIFFS',
          isSchedule ? 'Clinical Procedure Schedule' : 'Treatments & Transparent Fees'
        )}
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th scope="col">{isSchedule ? 'REF' : 'CODE'}</th>
                <th scope="col">{isSchedule ? 'CLINICAL PROCEDURE' : 'PROCEDURE'}</th>
                <th scope="col">{isSchedule ? 'CHAIR TIME' : 'DURATION'}</th>
                <th scope="col">{isSchedule ? 'TARIFF' : 'STARTING FEE'}</th>
                <th scope="col">{isSchedule ? 'PROTOCOL' : 'ACTION'}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id}>
                  <td className="ap-td-mono">{t.code}</td>
                  <td>
                    <span className="ap-table-title">{t.title}</span>
                    {mode === 'full' ? (
                      <span className="ap-table-desc">{t.shortDesc}</span>
                    ) : null}
                    {!isThumbnail && t.emiNote ? (
                      <span className="ap-emi-note">{t.emiNote}</span>
                    ) : null}
                  </td>
                  <td className="ap-td-mono">{t.duration}</td>
                  <td className="ap-td-price">{t.startingPrice}</td>
                  <td>
                    <button
                      type="button"
                      tabIndex={tabIndex}
                      className="ap-table-action"
                      onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                    >
                      {isSchedule ? 'Schedule' : 'Book'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {renderCompactFootnote()}
      </section>
    );
  }

  if (servicesVariant === 'ruled-index') {
    return (
      <section className="ap-services ap-services--ruled-index" aria-label="Treatment index">
        {renderSectionHeader('Clinical Index', 'Treatments & Transparent Fees')}
        <ol className="ap-ruled-ol">
          {items.map((t) => (
            <li key={t.id} className="ap-ruled-item">
              <div className="ap-ruled-top">
                <span className="ap-ruled-num">{t.numeral}</span>
                <span className="ap-ruled-title">{t.title}</span>
                <span className="ap-ruled-price">{t.startingPrice}</span>
              </div>
              <div className="ap-ruled-bottom">
                <span className="ap-ruled-duration">
                  {t.duration} · {t.painLevel}
                  {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                </span>
                <button
                  type="button"
                  tabIndex={tabIndex}
                  className="ap-inline-action"
                  onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                >
                  Enquire
                </button>
              </div>
              {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
            </li>
          ))}
        </ol>
        {renderCompactFootnote()}
      </section>
    );
  }

  if (servicesVariant === 'dark-menu') {
    return (
      <section className="ap-services ap-services--dark-menu" aria-label="Concierge fee menu">
        {renderSectionHeader('CONCIERGE FEE LEDGER', 'Curated Clinical Procedures')}
        <div className="ap-menu-surface">
          <ul className="ap-menu-list">
            {items.map((t) => (
              <li key={t.id} className="ap-menu-row">
                <div className="ap-menu-line">
                  <span className="ap-menu-title">{t.title}</span>
                  <span className="ap-menu-leader" aria-hidden="true" />
                  <span className="ap-menu-price">{t.startingPrice}</span>
                </div>
                <div className="ap-menu-sub">
                  <span>
                    {t.duration}
                    {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                  </span>
                  <button
                    type="button"
                    tabIndex={tabIndex}
                    className="ap-inline-action"
                    onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                  >
                    Reserve
                  </button>
                </div>
                {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
              </li>
            ))}
          </ul>
        </div>
        {renderCompactFootnote()}
      </section>
    );
  }

  if (servicesVariant === 'minimal-spine') {
    return (
      <section className="ap-services ap-services--minimal-spine" aria-label="Treatments">
        <div className="ap-ma-spine-inner">
          {renderSectionHeader('Treatment Menu', 'Clear, Unhurried Fees')}
          <ul className="ap-spine-list">
            {items.map((t) => (
              <li key={t.id} className="ap-spine-row">
                <div className="ap-spine-main">
                  <span className="ap-spine-title">{t.title}</span>
                  {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
                </div>
                <div className="ap-spine-meta">
                  <span className="ap-spine-duration">
                    {t.duration}
                    {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                  </span>
                  <span className="ap-spine-price">{t.startingPrice}</span>
                  <button
                    type="button"
                    tabIndex={tabIndex}
                    className="ap-inline-action"
                    onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                  >
                    Book
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {renderCompactFootnote()}
        </div>
      </section>
    );
  }

  if (servicesVariant === 'giant-numerals') {
    return (
      <section className="ap-services ap-services--giant-numerals" aria-label="Treatments">
        {renderSectionHeader('02 / PROCEDURES', 'Treatments & Starting Fees')}
        <div className="ap-numerals-stack">
          {items.map((t) => (
            <div key={t.id} className="ap-numeral-row">
              <span className="ap-giant-num">{t.numeral}</span>
              <div className="ap-numeral-body">
                <span className="ap-numeral-title">{t.title}</span>
                <span className="ap-numeral-meta">
                  {t.duration} · {t.painLevel}
                  {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                </span>
                {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
              </div>
              <div className="ap-numeral-right">
                <span className="ap-numeral-price">{t.startingPrice}</span>
                <button
                  type="button"
                  tabIndex={tabIndex}
                  className="ap-btn-secondary ap-row-btn"
                  onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                >
                  Select
                </button>
              </div>
            </div>
          ))}
        </div>
        {renderCompactFootnote()}
      </section>
    );
  }

  if (servicesVariant === 'brutal-rows') {
    return (
      <section className="ap-services ap-services--brutal-rows" aria-label="Treatments">
        {renderSectionHeader('TRANSPARENT TARIFFS', 'NO SURPRISE BILLS')}
        <div className="ap-brutal-list">
          {items.map((t) => (
            <div key={t.id} className="ap-brutal-row">
              <div className="ap-brutal-row-info">
                <span className="ap-brutal-row-title">{t.title}</span>
                <span className="ap-brutal-row-meta">
                  {t.duration} · {t.painLevel}
                  {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                </span>
                {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
              </div>
              <div className="ap-brutal-row-right">
                <span className="ap-brutal-price-tag">{t.startingPrice}</span>
                <button
                  type="button"
                  tabIndex={tabIndex}
                  className="ap-btn-primary ap-row-btn"
                  onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                >
                  Book →
                </button>
              </div>
            </div>
          ))}
        </div>
        {renderCompactFootnote()}
      </section>
    );
  }

  if (servicesVariant === 'borderless-list') {
    return (
      <section className="ap-services ap-services--borderless-list" aria-label="Treatments">
        {renderSectionHeader('Care & Fees', 'Gentle Treatments')}
        <div className="ap-borderless-grid">
          {items.map((t) => (
            <div key={t.id} className="ap-borderless-item">
              <div className="ap-borderless-top">
                <span className="ap-borderless-title">{t.title}</span>
                <span className="ap-borderless-price">{t.startingPrice}</span>
              </div>
              <div className="ap-borderless-bottom">
                <span>
                  {t.duration}
                  {!isThumbnail && t.emiNote ? ` · ${t.emiNote}` : ''}
                </span>
                <button
                  type="button"
                  tabIndex={tabIndex}
                  className="ap-inline-action"
                  onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
                >
                  Book slot
                </button>
              </div>
              {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
            </div>
          ))}
        </div>
        {renderCompactFootnote()}
      </section>
    );
  }

  // Card/Bento/Tile grids: cards-2x2, bento-blocks, oat-pills, saas-bento
  return (
    <section className={`ap-services ap-services--${servicesVariant}`} aria-label="Treatments">
      {renderSectionHeader(
        servicesVariant === 'saas-bento' ? 'TRANSPARENT PRICING MATRIX' : 'Procedures & Fees',
        'Treatments & Starting Fees'
      )}
      <div className={`ap-services-grid ap-services-grid--${servicesVariant}`}>
        {items.map((t, index) => (
          <div
            key={t.id}
            className={`ap-service-card ap-service-card--${servicesVariant} ${
              servicesVariant === 'bento-blocks' && index === 0 ? 'ap-bento-featured' : ''
            }`.trim()}
          >
            <div className="ap-service-card-top">
              <span className="ap-service-code">{t.numeral}</span>
              <span className="ap-service-duration">{t.duration}</span>
            </div>
            <h4 className="ap-service-title">{t.title}</h4>
            {mode === 'full' ? <p className="ap-item-desc">{t.shortDesc}</p> : null}
            <div className="ap-service-card-bottom">
              <div className="ap-service-price-wrap">
                <span className="ap-service-price">{t.startingPrice}</span>
                {!isThumbnail && t.emiNote ? (
                  <span className="ap-emi-note">{t.emiNote}</span>
                ) : null}
              </div>
              <button
                type="button"
                tabIndex={tabIndex}
                className="ap-service-btn"
                onClick={() => onInteract(`Consult: ${t.title} (${t.startingPrice})`)}
              >
                {servicesVariant === 'saas-bento' ? 'Select →' : 'Book'}
              </button>
            </div>
          </div>
        ))}
      </div>
      {renderCompactFootnote()}
    </section>
  );
}
