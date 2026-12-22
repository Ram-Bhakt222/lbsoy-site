import { NextResponse } from "next/server";
import { dbCall } from "@/lib/db";
import { spamReason } from "@/lib/spam";

/**
 * POST /api/subscribe
 * Saves a mailing-list signup. Signups are listed in the private inbox (/inbox).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 320);
  const source = String(body.source ?? "website").slice(0, 60);
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const reason = spamReason({ email, text: "", elapsedMs: body.elapsedMs });
  try {
    await dbCall("lbsoy_add_lead", { p: {
      kind: "newsletter", email, source,
      flagged: Boolean(reason),
      flag_reason: reason,
    } });
  } catch (err) {
    console.error("[subscribe] couldn't save the signup:", err);
    return NextResponse.json(
      { ok: false, message: "We couldn't sign you up just now. Please try again." },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true, message: "You're on the list. Welcome!" });
}
