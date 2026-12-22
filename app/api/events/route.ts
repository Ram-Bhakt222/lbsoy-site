import { NextResponse, after } from "next/server";
import { DbError, dbCall } from "@/lib/db";
import { parseListing } from "@/lib/listing-input";
import { notifySchool } from "@/lib/notify";
import { siteConfig } from "@/lib/site";
import { spamReason } from "@/lib/spam";
import { getEventSlugs } from "@/lib/events";

/**
 * POST /api/events
 * Saves a class or workshop sent in from /events as "pending". It appears on
 * the site once someone approves it in /inbox.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }
  if (body.hp) return NextResponse.json({ ok: true });

  const parsed = parseListing(body);
  if ("error" in parsed) {
    return NextResponse.json({ ok: false, message: parsed.error }, { status: 422 });
  }

  const { row } = parsed;
  const reason = spamReason({
    email: String(row.submitter_email),
    text: `${row.title} ${row.details}`,
    elapsedMs: body.elapsedMs,
  });
  const save = (slug: string) =>
    dbCall("lbsoy_add_event", { p: { ...row, slug, flagged: Boolean(reason), flag_reason: reason } });
  const withSuffix = () => `${row.slug}-${Math.random().toString(36).slice(2, 6)}`;

  try {
    try {
      await save(getEventSlugs().includes(row.slug) ? withSuffix() : row.slug);
    } catch (err) {
      // Same name and date as an earlier listing.
      if (!(err instanceof DbError && err.code === "23505")) throw err;
      await save(withSuffix());
    }
  } catch (err) {
    console.error("[events] couldn't save the listing:", err);
    return NextResponse.json(
      {
        ok: false,
        message: `We couldn't send that just now. Please email ${siteConfig.contact.email}.`,
      },
      { status: 502 }
    );
  }

  if (!reason) {
    after(() =>
      notifySchool(
        `New listing to review: ${row.title}`,
        [`${row.title}`, `${row.event_date} at ${row.start_time}`, `${row.venue}`, `From: ${row.submitter_name} (${row.submitter_email})`],
        String(row.submitter_email)
      )
    );
  }
  return NextResponse.json({ ok: true });
}
