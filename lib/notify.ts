import { siteConfig } from "./site";

/**
 * Emails the school when something new reaches the inbox, through Brevo.
 * Optional: without BREVO_API_KEY and NOTIFY_FROM_EMAIL (a sender verified in
 * Brevo) nothing is sent, and the submission is still in the inbox.
 */
export async function notifySchool(subject: string, lines: string[], replyTo?: string) {
  const key = process.env.BREVO_API_KEY;
  const from = process.env.NOTIFY_FROM_EMAIL;
  if (!key || !from) return;
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({
        sender: { name: `${siteConfig.shortName} website`, email: from },
        to: [{ email: siteConfig.contact.email }],
        ...(replyTo ? { replyTo: { email: replyTo } } : {}),
        subject,
        textContent: [...lines, "", `Inbox: ${siteConfig.url}/inbox`].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[notify] Brevo refused the email:", res.status);
  } catch (err) {
    console.error("[notify] couldn't send the email:", err);
  }
}
