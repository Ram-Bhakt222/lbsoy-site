import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORY_LABELS, HOST_LABELS } from "@/lib/events";
import { loadInbox, type InboxEvent, type InboxLead } from "@/lib/inbox";
import { reviewListing, signIn } from "./actions";

export const metadata: Metadata = {
  title: "Inbox",
  robots: { index: false, follow: false },
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
    timeZone: "America/Los_Angeles",
  });
const time = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`;
};
const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short", month: "long", day: "numeric", year: "numeric",
  });

function Listing({ e }: { e: InboxEvent }) {
  return (
    <article className="inbox-item" id={`listing-${e.id}`}>
      <h3>{e.title}</h3>
      <p>
        <strong>
          {day(e.event_date)}, {time(e.start_time)} to {time(e.end_time)}
        </strong>
        {e.repeat_until ? `, every week until ${day(e.repeat_until)}` : ""}
      </p>
      <p>
        {e.is_online ? "Online" : [e.venue, e.street, e.neighborhood, e.city].filter(Boolean).join(", ")}
        {" · "}
        {CATEGORY_LABELS[e.category]}
        {" · "}
        {e.price_label ?? `$${e.price}`}
      </p>
      <p>
        {HOST_LABELS[e.host_type]}: {e.organizer_name}. Sent by {e.submitter_name},{" "}
        <a href={`mailto:${e.submitter_email}`}>{e.submitter_email}</a>
      </p>
      <p>
        <a href={e.link} target="_blank" rel="noopener noreferrer nofollow">{e.link}</a>
      </p>
      <p className="inbox-text">{e.details}</p>
      {e.has_photo ? <img src={`/inbox/photo/${e.id}`} alt={`Photo sent for ${e.title}`} /> : null}
      {e.flagged ? <p className="inbox-flag">Possible spam: {e.flag_reason}</p> : null}
      <form action={reviewListing} className="inbox-actions">
        <input type="hidden" name="id" value={e.id} />
        {e.status !== "approved" ? (
          <button className="btn-primary" name="status" value="approved">Approve and publish</button>
        ) : (
          <Link className="btn-secondary" href={`/events/${e.slug}`}>View on site</Link>
        )}
        {e.status !== "declined" ? (
          <button className="btn-secondary" name="status" value="declined">
            {e.status === "approved" ? "Take down" : "Decline"}
          </button>
        ) : null}
      </form>
    </article>
  );
}

function Lead({ l }: { l: InboxLead }) {
  return (
    <article className="inbox-item">
      <h3>{l.name}</h3>
      <p>
        <a href={`mailto:${l.email}`}>{l.email}</a>
        {l.phone ? ` · ${l.phone}` : ""} · {when(l.created_at)} · from {l.source}
      </p>
      {l.interest ? <p>About: {l.interest}</p> : null}
      {l.message ? <p className="inbox-text">{l.message}</p> : null}
      {l.flagged ? <p className="inbox-flag">Possible spam: {l.flag_reason}</p> : null}
    </article>
  );
}

function Group({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section className="inbox-group">
      <h2>{title} ({count})</h2>
      {count ? children : <p>Nothing here.</p>}
    </section>
  );
}

export default async function InboxPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ready?: string; page?: string }>;
}) {
  const { error, ready, page: pageParam } = await searchParams;
  const page = /^\d{1,5}$/.test(pageParam ?? "") ? Number(pageParam) : 0;
  const inbox = await loadInbox(page);
  if (!inbox) {
    return (
      <section className="section">
        <div className="section-inner">
          <h1>Inbox</h1>
          {ready ? <p role="status">Your passcode is set. Sign in to open the inbox.</p> : null}
          <form action={signIn} className="ev-form">
            <label>
              Passcode
              <input type="password" name="passcode" autoComplete="current-password" required />
            </label>
            {error ? <p className="ev-form-error" role="alert">That passcode isn&apos;t right.</p> : null}
            <button className="btn-primary">Sign in</button>
          </form>
        </div>
      </section>
    );
  }

  const pending = inbox.events.filter((e) => e.status === "pending" && !e.flagged);
  const reviewed = inbox.events.filter((e) => e.status !== "pending");
  const messages = inbox.leads.filter((l) => l.kind === "lead" && !l.flagged);
  const signups = inbox.leads.filter((l) => l.kind === "newsletter" && !l.flagged);
  const spamEvents = inbox.events.filter((e) => e.status === "pending" && e.flagged);
  const spamLeads = inbox.leads.filter((l) => l.flagged);

  return (
    <section className="section">
      <div className="section-inner">
        <h1>Inbox</h1>
        {page > 0 ? <p>Showing older items, page {page + 1}.</p> : null}
        <Group title="Listings to review" count={pending.length}>
          {pending.map((e) => <Listing key={e.id} e={e} />)}
        </Group>
        <Group title="Messages" count={messages.length}>
          {messages.map((l) => <Lead key={l.id} l={l} />)}
        </Group>
        <Group title="Newsletter signups" count={signups.length}>
          <p className="inbox-text">{signups.map((l) => l.email).join("\n")}</p>
        </Group>
        <Group title="Reviewed listings" count={reviewed.length}>
          {reviewed.map((e) => <Listing key={e.id} e={e} />)}
        </Group>
        <Group title="Possible spam" count={spamEvents.length + spamLeads.length}>
          {spamEvents.map((e) => <Listing key={`e${e.id}`} e={e} />)}
          {spamLeads.map((l) => <Lead key={`l${l.id}`} l={{ ...l, name: l.name ?? "Newsletter signup" }} />)}
        </Group>
        {page > 0 || inbox.more ? (
          <p className="inbox-actions">
            {page > 0 ? <Link className="btn-secondary" href={`/inbox?page=${page - 1}`}>Newer items</Link> : null}
            {inbox.more ? <Link className="btn-secondary" href={`/inbox?page=${page + 1}`}>Older items</Link> : null}
          </p>
        ) : null}
      </div>
    </section>
  );
}
