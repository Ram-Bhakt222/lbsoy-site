/**
 * Spam check for the public forms. Suspicious submissions are kept and shown
 * separately in the inbox, never dropped, so a wrong guess can't lose a real one.
 */

/** People take longer than this to fill in a form; scripts usually don't. */
const MIN_FILL_MS = 2500;

const PITCH =
  /\b(seo (services?|agency|expert)|backlinks?|guest post|link building|virtual assistants?|web(site)? (re)?design (services?|agency)|rank(ing)? (higher|on google)|first page of google|crypto|casino|forex)\b/i;

export function spamReason(input: {
  email: string;
  text: string;
  /** Milliseconds between the form appearing and being sent. */
  elapsedMs: unknown;
}): string | null {
  const [local = "", domain = ""] = input.email.toLowerCase().split("@");
  // Gmail ignores dots, so bots scatter them to look like new people.
  if (/^(gmail|googlemail)\.com$/.test(domain) && (local.match(/\./g)?.length ?? 0) >= 4)
    return "Scrambled Gmail address";
  if (typeof input.elapsedMs !== "number" || input.elapsedMs < MIN_FILL_MS)
    return "Sent faster than a person types";
  if ((input.text.match(/https?:\/\/|www\./gi)?.length ?? 0) >= 2) return "Several links";
  if (PITCH.test(input.text)) return "Sales pitch wording";
  return null;
}
