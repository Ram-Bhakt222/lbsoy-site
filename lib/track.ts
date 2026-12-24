// GA4 events for successful form sends. Does nothing when GA is not loaded.
// Never pass names, emails or message text.
export function track(event: "generate_lead" | "newsletter_signup" | "event_listing_submit", form: string) {
  if (typeof window === "undefined") return;
  const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
  try {
    gtag?.("event", event, { form });
  } catch {
    // Analytics must never break a form.
  }
}
