type ConversionParameters = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: 'event', eventName: string, parameters?: Record<string, unknown>) => void;
  }
}

/**
 * Emits anonymous conversion events without sending patient-entered data to an
 * analytics provider. A tag manager can listen to `dataLayer` or the browser
 * event once the clinic has chosen and configured a consent-aware provider.
 */
export const trackDentalConversion = (eventName: string, parameters: ConversionParameters = {}) => {
  if (typeof window === 'undefined') return;

  const safeParameters = Object.fromEntries(
    Object.entries(parameters).filter(([, value]) => value !== undefined)
  );
  const event = { event: eventName, ...safeParameters };

  window.dataLayer?.push(event);
  window.gtag?.('event', eventName, safeParameters);
  window.dispatchEvent(new CustomEvent('mikael:conversion', { detail: event }));
};
