import Link from "next/link";
import EventCard from "@/components/EventCard";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { EVENT_AREAS, eventsInArea, upcomingEvents, type LbsoyEvent } from "@/lib/events";

/** Shared layout for the event pages people search for: this weekend, free, by neighborhood. */
export default async function EventFilterPage({
  title,
  intro,
  emptyText,
  path,
  events,
}: {
  title: string;
  intro: string;
  emptyText: string;
  path: string;
  events: LbsoyEvent[];
}) {
  const all = await upcomingEvents();
  const areas = EVENT_AREAS.filter((a) => eventsInArea(all, a.name).length > 0);
  return (
    <>
      <section className="section">
        <div className="section-inner">
          <nav aria-label="Breadcrumb" style={{ fontSize: "0.875rem", marginBottom: 24, opacity: 0.7 }}>
            <Link href="/">Home</Link> / <Link href="/events">Events</Link> /{" "}
            <span aria-current="page">{title}</span>
          </nav>
          <div className="section-header">
            <h1>{title}</h1>
            <p>{events.length ? intro : emptyText}</p>
          </div>
          {events.length ? (
            <div className="services-grid">
              {events.map((e) => (
                <EventCard key={e.slug} e={e} />
              ))}
            </div>
          ) : null}
          <p className="ev-links">
            <Link href="/events">All events</Link>
            <Link href="/events/this-weekend">This weekend</Link>
            <Link href="/events/free">Free and donation-based</Link>
            {areas.map((a) => (
              <Link key={a.slug} href={`/events/in/${a.slug}`}>{a.name}</Link>
            ))}
            <Link href="/events#submit-event">List your event</Link>
          </p>
        </div>
      </section>
      {events.length ? (
        <JsonLd
          data={itemListSchema({
            name: title,
            description: intro,
            path,
            itemType: "Event",
            items: events.map((e) => ({ url: `/events/${e.slug}`, name: e.title, description: e.summary })),
          })}
        />
      ) : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Events", path: "/events" },
          { name: title, path },
        ])}
      />
    </>
  );
}
