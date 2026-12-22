import { NextResponse, after } from "next/server";
import { dbCall } from "@/lib/db";
import { notifySchool } from "@/lib/notify";
import { siteConfig } from "@/lib/site";
import { spamReason } from "@/lib/spam";

/**
 * POST /api/lead
 * Saves a contact or consultation message to the private inbox (/inbox) and
 * emails the school if email is set up (lib/notify.ts).
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot: the form's hidden field. Bots fill it; people never see it.
  if (body.hp) return NextResponse.json({ ok: true });

  const text = (key: string, max: number) => String(body[key] ?? "").trim().slice(0, max);
  const name = text("name", 120);
  const email = text("email", 320).toLowerCase();
  const phone = text("phone", 40);
  const interest = text("interest", 60);
  const message = text("message", 4000);
  const source = text("source", 60) || "contact";

  if (!name) {
    return NextResponse.json({ ok: false, message: "Please enter your name." }, { status: 422 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please enter a valid email address." },
      { status: 422 }
    );
  }

  const reason = spamReason({ email, text: `${name} ${message}`, elapsedMs: body.elapsedMs });
  try {
    await dbCall("lbsoy_add_lead", { p: {
      kind: "lead", name, email, phone, interest, message, source,
      flagged: Boolean(reason),
      flag_reason: reason,
    } });
  } catch (err) {
    console.error("[lead] couldn't save the message:", err);
    return NextResponse.json(
      {
        ok: false,
        message: `We couldn't send your message just now. Please email ${siteConfig.contact.email}.`,
      },
      { status: 502 }
    );
  }

  if (!reason) {
    after(() =>
      notifySchool(
        `Website message from ${name}`,
        [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "-"}`, `About: ${interest || "-"}`, "", message],
        email
      )
    );
  }
  return NextResponse.json({ ok: true });
}
