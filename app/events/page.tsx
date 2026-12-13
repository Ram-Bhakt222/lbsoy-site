import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import SocialLinks from "@/components/SocialLinks";
import EventSubmitForm from "@/components/EventSubmitForm";
import {
  buildMetadata,
  breadcrumbSchema,
  itemListSchema,
  faqPageSchema,
} from "@/lib/seo";
import {
  upcomingEvents,
  upcomingSchoolEvents,
  upcomingCommunityEvents,
  pastEvents,
  formatEventDate,
  eventPlace,
  hostTypeOf,
  CATEGORY_LABELS,
  HOST_LABELS,
  type LbsoyEvent,
} from "@/lib/events";
import { activeOngoingClasses, eventFaqs } from "@/lib/event-guide";
import { getAllPostsMeta } from "@/lib/posts";

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Yoga & Wellness Events in Long Beach",
  description:
    "Long Beach yoga classes, workshops and wellness events: hosted by Long Beach School of Yoga, led by graduates, or listed by local organizers. See dates, venues and prices.",
  path: "/events",
  keywords: [
    "yoga events long beach",
    "wellness events long beach",
    "yoga classes long beach this week",
    "community yoga long beach",
    "free yoga long beach",
    "yoga workshops long beach",
    "long beach yoga calendar",
    "lbsoy events",
  ],
});

function EventCard({ e }: { e: LbsoyEvent }) {
  const price = e.priceLabel ?? (e.price === 0 ? "Free" : `$${e.price}`);
  return (
    <Link
      href={`/events/${e.slug}`}
      className="service-card"
      style={{ textDecoration: "none", display: "block" }}
    >
      <span className="ev-badge">{CATEGORY_LABELS[e.category]}</span>
      <h3 style={{ marginTop: 10 }}>{e.title}</h3>
      <p style={{ fontSize: "0.875rem", fontWeight: 500, margin: "8px 0 4px" }}>
        {formatEventDate(e.startDate)}
      </p>
      <p style={{ fontSize: "0.85rem", opacity: 0.75, margin: "0 0 12px" }}>
        {eventPlace(e)}
      </p>
      <p style={{ fontSize: "0.95rem" }}>{e.summary}</p>
      <div className="ev-meta">
        <span className="credential" style={{ fontSize: "0.75rem" }}>
          {price}
        </span>
        <span>
          {e.teacherName
            ? `with ${e.teacherName}`
            : e.organizerName
              ? `by ${e.organizerName}`
              : HOST_LABELS[hostTypeOf(e)]}
        </span>
      </div>
    </Link>
  );
}

export default async function EventsDirectoryPage() {
  const upcoming = upcomingEvents();
  const schoolEvents = upcomingSchoolEvents();
  const communityEvents = upcomingCommunityEvents();
  const ongoing = activeOngoingClasses();
  const past = pastEvents().slice(0, 6);

  const roundups = (await getAllPostsMeta())
    .filter((p) => p.tag === "Long Beach Events")
    .slice(0, 4);

  const asOf = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "America/Los_Angeles",
  });

  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
  ]);

  const collection =
    upcoming.length > 0
      ? itemListSchema({
          name: "Yoga and Wellness Events in Long Beach",
          description:
            "Upcoming yoga classes, workshops and wellness events in Long Beach, California.",
          path: "/events",
          itemType: "Event",
          items: upcoming.map((e) => ({
            url: `/events/${e.slug}`,
            name: e.title,
            description: e.summary,
          })),
        })
      : null;

  const faq = faqPageSchema(eventFaqs);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach, California</div>
            <h1>
              Yoga &amp; <em>Wellness</em> Events in Long Beach
            </h1>
            <p className="hero-sub">
              Community classes, workshops and wellness events: hosted by Long
              Beach School of Yoga, led by our graduates, or run by other local
              organizers. Each listing shows the date, venue, price and how to
              join.
            </p>
            <div className="hero-actions">
              <a href="#submit-event" className="btn-primary">
                List your event
              </a>
              <Link href="/teachers" className="btn-secondary">
                Browse teachers
              </Link>
            </div>
          </div>
          <aside className="local-guide">
            <small>Plan your visit</small>
            <h2>{upcoming.length ? "Find your next class" : "Looking for a class?"}</h2>
            <p>
              {upcoming.length
                ? "Check each listing for the meeting point, time and registration details."
                : "No dated events are listed yet. Tell us your neighborhood and preferred time and we'll help you find a teacher."}
            </p>
            {upcoming.slice(0, 3).map((e) => (
              <Link key={e.slug} href={`/events/${e.slug}`}>
                {e.title} · {formatEventDate(e.startDate)}
              </Link>
            ))}
            <Link href="/contact">Ask about upcoming dates →</Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="ev-answer">
            <strong>Long Beach School of Yoga keeps a free calendar of yoga classes, workshops and wellness events in Long Beach, California.</strong>{" "}
            It lists events the school hosts, events led by its graduates and
            partner teachers, and events from other local organizers. Updated {asOf}.
          </p>
        </div>
      </section>

      <section className="section" id="upcoming">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Upcoming</span>
            <h2>Classes and workshops with the school and our graduates</h2>
            {schoolEvents.length === 0 ? (
              <p>
                Nothing is dated yet. Follow the school on the channels below to
                hear first, or <Link href="/contact">ask about upcoming dates</Link>.
              </p>
            ) : (
              <p>
                {schoolEvents.length} upcoming event
                {schoolEvents.length === 1 ? "" : "s"}. Select one for details
                and registration.
              </p>
            )}
          </div>
          {schoolEvents.length > 0 ? (
            <div className="services-grid">
              {schoolEvents.map((e) => (
                <EventCard key={e.slug} e={e} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {communityEvents.length > 0 ? (
        <section className="section section-alt" id="community">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Around Long Beach</span>
              <h2>Wellness events from local organizers</h2>
              <p>
                Listed as a community service. Each event is run by its own
                organizer, so confirm details with them.
              </p>
            </div>
            <div className="services-grid">
              {communityEvents.map((e) => (
                <EventCard key={e.slug} e={e} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {ongoing.length > 0 ? (
        <section className="section" id="ongoing">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Ongoing classes</span>
              <h2>Drop-in yoga at Long Beach parks</h2>
              <p>
                Weekly classes run by other organizations. We link to their
                listings so you can check times and fees.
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
                    Run by {c.organizer}
                    {c.instructor ? `, taught by ${c.instructor}` : ""}. {c.note}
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

      {roundups.length > 0 ? (
        <section className="section section-alt" id="roundups">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Roundups</span>
              <h2>What&apos;s been happening in Long Beach wellness</h2>
            </div>
            <div className="ev-roundups">
              {roundups.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  <strong>{p.title}</strong>
                  <small>
                    {new Date(p.date + "T12:00:00").toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </small>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" id="faq">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Questions</span>
            <h2>Yoga and wellness events in Long Beach: common questions</h2>
          </div>
          <div className="ev-faq">
            {eventFaqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
          <SocialLinks label="Hear about events first" />
        </div>
      </section>

      <section className="section section-alt" id="submit-event">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">For teachers and organizers</span>
            <h2>List your class or event in Long Beach</h2>
            <p>
              Graduates, local yoga teachers and wellness organizers can send us
              a class, workshop, retreat or community event. We review every
              submission before it goes live. Listings for graduates and
              teachers in our network are free.
            </p>
          </div>
          <EventSubmitForm />
        </div>
      </section>

      {past.length > 0 ? (
        <section className="section">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Recent</span>
              <h2>Past events</h2>
              <p>For reference. These have already happened.</p>
            </div>
            <div className="services-grid">
              {past.map((e) => (
                <Link
                  key={e.slug}
                  href={`/events/${e.slug}`}
                  className="service-card"
                  style={{ textDecoration: "none", display: "block", opacity: 0.7 }}
                >
                  <h3>{e.title}</h3>
                  <p style={{ fontSize: "0.85rem", opacity: 0.7 }}>
                    {formatEventDate(e.startDate)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {collection ? <JsonLd data={collection} /> : null}
      <JsonLd data={faq} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
