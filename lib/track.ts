type LeadEvent = "generate_lead" | "newsletter_signup" | "event_listing_submitted";

/**
 * Send one GA4 event after a form has been saved. Does nothing when GA4 isn't
 * loaded. Pass where the form is, never what the visitor typed.
 */
export function track(name: LeadEvent, form: string, source?: string): void {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== "function") return;
  try {
    gtag("event", name, { form, source });
  } catch {
    // Counting must never break a form.
  }
}
