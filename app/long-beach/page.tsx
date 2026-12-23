import type { Metadata } from "next";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { buildMetadata, breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { formatEventDate, upcomingEvents, type LbsoyEvent } from "@/lib/events";
import { activeOngoingClasses, type OngoingClass } from "@/lib/event-guide";
import { teacherList } from "@/lib/teachers";

/**
 * /long-beach — the city page of the local wellness map.
 *
 * Rules (Ram, 2026-12-23): only teachers who said yes appear (teachers with
 * `confirmedOn` set in lib/teachers.ts); classes come from the same sources as
 * /events (organizer-checked registry, approved listings, ongoing classes);
 * opportunities appear only once a buyer has confirmed them in writing.
 */

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Yoga & Wellness in Long Beach: Classes, Teachers, Venues",
  description:
    "Yoga and wellness classes in Long Beach, CA with real dates, prices and signup links checked at each organizer's page. Find a class, meet local teachers, or list your own.",
  path: "/long-beach",
  keywords: [
    "yoga long beach",
    "yoga classes long beach this week",
    "long beach yoga teachers",
    "wellness long beach",
    "free yoga long beach",
    "chair yoga long beach",
    "sound bath long beach",
  ],
});

interface Venue {
  name: string;
  address: string;
  hosts: string[];
  source: string;
}

/** Venues that host the listed classes, from the listings themselves. */
function venuesFrom(events: LbsoyEvent[], ongoing: OngoingClass[]): Venue[] {
  const map = new Map<string, Venue>();
  const add = (name: string, address: string, host: string, source: string) => {
    const v = map.get(name) ?? { name, address, hosts: [], source };
    if (!v.hosts.includes(host)) v.hosts.push(host);
    map.set(name, v);
  };
  for (const c of ongoing) add(c.venue, c.address, c.name, c.url);
  for (const e of events) {
    if (e.location.isOnline) continue;
    const l = e.location;
    const address = [l.street, l.city, [l.region, l.postal].filter(Boolean).join(" ")]
      .filter(Boolean)
      .join(", ");
    add(l.name, address, e.title, e.externalUrl ?? `/events/${e.slug}`);
  }
  return [...map.values()];
}

const CONSENT = [
  "If you say yes, this page shows your name, what you teach, your neighborhood and your next class with its signup link. Your email stays private and is never shown.",
  "You approve the exact text before it goes live. You can change or remove it at any time by replying to any email from the school or using the form on this page, and a removed listing comes down within one day.",
  "Being listed is not an offer of work or bookings. We tell you about paid teaching opportunities only if you ask us to.",
];

export default async function LongBeachPage() {
  const upcoming = (await upcomingEvents()).filter((e) => e.location.city === "Long Beach");
  const ongoing = activeOngoingClasses();
  const teachers = teacherList.filter((t) => t.confirmedOn);
  const venues = venuesFrom(upcoming, ongoing);

  const schema = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Long Beach", path: "/long-beach" },
    ]),
    ...(upcoming.length
      ? [
          itemListSchema({
            name: "Yoga and wellness classes in Long Beach",
            description:
              "Dated yoga classes and wellness events in Long Beach, California, checked against each organizer's page.",
            path: "/long-beach",
            itemType: "Event",
            items: upcoming.map((e) => ({
              url: `/events/${e.slug}`,
              name: e.title,
              description: e.summary,
            })),
          }),
        ]
      : []),
  ];

  return (
    <>
      <JsonLd data={schema} />

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach, California</div>
            <h1>
              Yoga &amp; <em>Wellness</em> in Long Beach
            </h1>
            <p className="hero-sub">
              Classes with real dates, the local teachers who lead them, and the
              parks and venues that host them. Every listing names its organizer
              and the day we last checked it.
            </p>
            <div className="hero-actions">
              <a href="#classes" className="btn-primary">
                See every class
              </a>
              <a href="#claim" className="btn-secondary">
                I teach in Long Beach
              </a>
            </div>
          </div>
          <aside className="local-guide">
            <small>Coming up</small>
            <h2>{upcoming.length ? "Next dated classes" : "Weekly classes"}</h2>
            {upcoming.slice(0, 3).map((e) => (
              <Link key={e.slug} href={`/events/${e.slug}`}>
                {e.title} · {formatEventDate(e.startDate)}
              </Link>
            ))}
            {ongoing.slice(0, upcoming.length ? 1 : 3).map((c) => (
              <a key={c.name} href="#weekly">
                {c.name} · {c.schedule}
              </a>
            ))}
          </aside>
        </div>
      </section>

      <section className="section" id="classes">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Classes</span>
            <h2>Dated classes and events in Long Beach</h2>
            <p>
              Only listings with a date from the organizer&apos;s own page. Book
              or check details with the organizer; the school doesn&apos;t take
              bookings for other organizers.
            </p>
          </div>
          {upcoming.length > 0 ? (
            <div className="services-grid">
              {upcoming.map((e) => (
                <EventCard key={e.slug} e={e} />
              ))}
            </div>
          ) : (
            <p>No dated classes right now. The weekly classes below still run.</p>
          )}
        </div>
      </section>

      {ongoing.length > 0 ? (
        <section className="section section-alt" id="weekly">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Every week</span>
              <h2>Weekly classes at parks and on the bluff</h2>
              <p>
                Run by the city and other organizers. Skipped dates come from
                their listings; check times and fees with them.
              </p>
            </div>
            <div className="services-grid">
              {ongoing.map((c) => (
                <article key={c.name} className="service-card">
                  <span className="ev-badge">Weekly class</span>
                  <h3 style={{ marginTop: 10 }}>{c.name}</h3>
                  <p style={{ fontSize: "0.9rem", fontWeight: 500, margin: "8px 0 4px" }}>
                    {c.schedule}
                  </p>
                  <p style={{ fontSize: "0.85rem", opacity: 0.8, margin: "0 0 10px" }}>
                    {c.venue}, {c.address}
                  </p>
                  <p style={{ fontSize: "0.9rem" }}>
                    Run by {c.organizer}. {c.note}
                  </p>
                  <p className="ev-meta">
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      See the listing
                    </a>
                    <span>Checked {c.checked}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" id="teachers">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Teachers</span>
            <h2>Local teachers who&apos;ve claimed their listing</h2>
            <p>
              A teacher appears here only after they&apos;ve seen exactly what
              will show and said yes. Each listing shows the date they last
              confirmed it.
            </p>
          </div>
          {teachers.length > 0 ? (
            <div className="services-grid">
              {teachers.map((t) => (
                <Link
                  key={t.slug}
                  href={`/teachers/${t.slug}`}
                  className="service-card"
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <h3>{t.name}</h3>
                  <p style={{ fontSize: "0.9rem" }}>{t.tagline}</p>
                  <p className="ev-meta">
                    <span>{t.serviceArea.slice(0, 3).join(", ")}</span>
                    <span>Confirmed by the teacher {t.confirmedOn}</span>
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <p>
              We&apos;re asking Long Beach teachers now. If you teach here,{" "}
              <a href="#claim">add your listing</a> and you could be the first.
            </p>
          )}
        </div>
      </section>

      {venues.length > 0 ? (
        <section className="section section-alt" id="venues">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Venues</span>
              <h2>Where classes happen</h2>
              <p>
                Places that host the classes on this page, from their public
                listings. Being listed doesn&apos;t make a venue a partner of the
                school.
              </p>
            </div>
            <div className="services-grid">
              {venues.map((v) => (
                <article key={v.name} className="service-card">
                  <h3>{v.name}</h3>
                  <p style={{ fontSize: "0.85rem", opacity: 0.8 }}>{v.address}</p>
                  <p style={{ fontSize: "0.9rem" }}>Hosts: {v.hosts.join(", ")}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" id="opportunities">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Opportunities</span>
            <h2>Teaching opportunities in Long Beach</h2>
            <p>
              There are no open opportunities right now. One appears here only
              after the venue has confirmed it in writing: who is hiring, the
              date, the place, the pay and when the listing ends. Listings close
              when they&apos;re filled or expire. A listing is not a job offer.
            </p>
          </div>
          <h3>Need a class at your venue?</h3>
          <LeadForm
            source="long-beach-venue"
            idPrefix="venue"
            submitLabel="Send request"
            showInterest={false}
            messageLabel="What you're looking for"
            messagePlaceholder="For example: a Saturday morning restorative class for 15 hotel guests"
          />
        </div>
      </section>

      <section className="section section-alt" id="claim">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">For teachers</span>
            <h2>Teach in Long Beach? Claim your listing</h2>
            <p>
              Tell us one class you already teach: when and where it happens and
              how people sign up. We&apos;ll email you a draft to review, and
              nothing goes live until you say yes. Anything you don&apos;t
              reconfirm within 90 days is hidden.
            </p>
          </div>
          <div className="ev-faq" style={{ marginBottom: 24 }}>
            <details open>
              <summary>What you&apos;re agreeing to</summary>
              {CONSENT.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </details>
          </div>
          <LeadForm
            source="long-beach-claim"
            idPrefix="claim"
            submitLabel="Send for review"
            showInterest={false}
            messageLabel="Your class, or what to change or remove"
            messagePlaceholder="What you teach, your neighborhood, your next class (date, time, place) and your signup link. To change or remove your listing, tell us here."
          />
        </div>
      </section>

      <section className="section" id="contribute">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Contribute</span>
            <h2>Help build Long Beach&apos;s page</h2>
            <p>
              Know a class we&apos;ve missed, or run a wellness event in Long
              Beach? <Link href="/events#submit-event">Send it in</Link>. A person
              checks every listing against the organizer&apos;s own page before it
              shows. Suggestions are checked for accuracy, not counted.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
