type GoogleTagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

const MEASUREMENT_ID = "G-HS0JE702TV";
const PRODUCTION_HOSTS = new Set(["truopt.ai", "www.truopt.ai"]);
let configured = false;

/** Only fixed, non-personal parameters are accepted here. Never pass a form payload. */
export function trackAcceptedForm(form: "waitlist", language: string): void {
  if (typeof window === "undefined" || process.env.NODE_ENV !== "production" ||
      !PRODUCTION_HOSTS.has(window.location.hostname) ||
      /^\/studio(?:\/|$)/.test(window.location.pathname)) return;
  try {
    const target = window as GoogleTagWindow;
    const gtag: (...args: unknown[]) => void = target.gtag ?? function () {
      target.dataLayer ??= [];
      // Keep the documented gtag.js IArguments queue format.
      // eslint-disable-next-line prefer-rest-params
      target.dataLayer.push(arguments);
    };
    target.gtag ??= gtag;
    if (!configured) {
      // Use the existing Google tag loader, without adding another page_view.
      gtag("config", MEASUREMENT_ID, { send_page_view: false });
      configured = true;
    }
    gtag("event", "generate_lead", {
      send_to: MEASUREMENT_ID,
      form_id: form,
      language: language.toLowerCase() === "tr" ? "tr" : "en",
    });
    // Keep the existing Ads destination; it now runs only after an accepted response.
    gtag("event", "conversion", {
      send_to: "AW-17872653028/4MWECN6UpOIbEOSVrMpC",
      value: 1.0,
      currency: "TRY",
    });
  } catch {
    // Measurement availability must never turn a saved form into a failed submission.
  }
}
