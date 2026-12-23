import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, breadcrumbSchema, eventSchema } from "@/lib/seo";
import {
  getEvent,
  getEventSlugs,
  formatEventDate,
  formatEventDateShort,
  upcomingEvents,
  hostTypeOf,
  priceText,
  eventPlace,
  CATEGORY_LABELS,
  HOST_LABELS,
} from "@/lib/events";
import { getTeacher } from "@/lib/teachers";

export const revalidate = 300;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getEventSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) {
    return buildMetadata({
      title: "Event Not Found",
      description: "This event is no longer listed.",
      path: `/events/${slug}`,
      noindex: true,
    });
  }
  return buildMetadata({
    title: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    keywords: event.keywords,
    image: event.image,
  });
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const teacher = event.teacherSlug ? getTeacher(event.teacherSlug) : undefined;
  const hostType = hostTypeOf(event);
  const isCommunity = hostType === "community" || hostType === "partner";
  const runsItThemselves = hostType !== "lbsoy" && Boolean(event.organizerName);

  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Events", path: "/events" },
    { name: event.title, path: `/events/${event.slug}` },
  ]);

  const eventLd = eventSchema({
    name: event.title,
    description: event.summary,
    path: `/events/${event.slug}`,
    startDate: event.startDate,
    endDate: event.endDate,
    image: event.image,
    performerName: event.teacherName ?? (hostType === "graduate" || hostType === "partner" ? event.organizerName : undefined),
    performerPath: event.teacherSlug ? `/teachers/${event.teacherSlug}` : undefined,
    organizerName: runsItThemselves ? event.organizerName : undefined,
    organizerPath: runsItThemselves ? event.organizerUrl : undefined,
    locationName: event.location.name,
    locationStreet: event.location.street,
    locationCity: event.location.city,
    locationRegion: event.location.region,
    locationPostal: event.location.postal,
    locationCountry: event.location.country ?? "US",
    isOnline: event.location.isOnline,
    price: event.price,
    registrationUrl: event.externalUrl ?? event.registrationUrl,
    capacity: event.capacity,
    attendanceMode: event.location.isOnline ? "online" : "offline",
    keywords: event.keywords,
  });

  const otherEvents = (await upcomingEvents())
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);

  const isPast = event.isPast || new Date(event.startDate).getTime() < Date.now();

  return (
    <>
      <section className="section">
        <div className="section-inner">
          <nav
            aria-label="Breadcrumb"
            style={{ fontSize: "0.875rem", marginBottom: 24, opacity: 0.7 }}
          >
            <Link href="/">Home</Link> /{" "}
            <Link href="/events">Events</Link> /{" "}
            <span aria-current="page">{event.title}</span>
          </nav>

          <div
            className={event.image ? "about-grid" : undefined}
            style={event.image ? { alignItems: "start", gap: 48 } : { maxWidth: 760 }}
          >
            {event.image ? (
              <div className="about-image-placeholder has-photo">
                <img
                  src={event.image}
                  alt={event.title}
                  width={1000}
                  height={1000}
                  loading="eager"
                  decoding="async"
                />
              </div>
            ) : null}
            <div className="about-content">
              <span className="section-label">
                {CATEGORY_LABELS[event.category]}
              </span>
              <p style={{ marginTop: 6, fontSize: "0.85rem", opacity: 0.75 }}>
                {HOST_LABELS[hostType]}
                {event.organizerName ? `: ${event.organizerName}` : ""}
              </p>
              <h1 style={{ marginTop: 8 }}>{event.title}</h1>

              {isPast ? (
                <p
                  style={{
                    marginTop: 12,
                    padding: 12,
                    background: "var(--sand, #f6f1ea)",
                    borderRadius: 6,
                    fontSize: "0.9rem",
                  }}
                >
                  <strong>This event has already happened.</strong> Page kept for
                  reference. See <Link href="/events">upcoming events</Link>.
                </p>
              ) : null}

              <p
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 500,
                  marginTop: 16,
                }}
              >
                {formatEventDate(event.startDate)}
                {event.endDate ? ` – ${formatEventDate(event.endDate)}` : ""}
              </p>
              {event.recurrence && !isPast ? (
                <p style={{ marginTop: 4, opacity: 0.85 }}>
                  {event.recurrence}
                  {event.occurrences && event.occurrences.length > 1
                    ? `. Next dates: ${event.occurrences.slice(0, 6).map(formatEventDateShort).join(", ")}`
                    : ""}
                </p>
              ) : null}

              <p style={{ marginTop: 4, opacity: 0.85 }}>
                {event.location.isOnline ? "Online" : eventPlace(event)}
                {event.location.street && !event.location.isOnline ? ` · ${event.location.street}` : ""}
              </p>

              <div style={{ marginTop: 24 }}>
                {event.description.split("\n\n").map((para, i) => (
                  <p key={i} style={{ marginBottom: 16 }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="credential-list" style={{ marginTop: 24 }}>
                <span className="credential">
                  {priceText(event)}
                </span>
                {event.capacity ? (
                  <span className="credential">{event.capacity} spots</span>
                ) : null}
                {teacher ? (
                  <span className="credential">with {teacher.name}</span>
                ) : null}
              </div>

              {isCommunity && !isPast ? (
                <p style={{ marginTop: 20, fontSize: "0.9rem", opacity: 0.8 }}>
                  This event is run by {event.organizerName ?? "its organizer"},
                  not by Long Beach School of Yoga. We list it as a community
                  service, so confirm the details with them before you go.
                </p>
              ) : null}

              {!isPast ? (
                <div className="hero-actions" style={{ marginTop: 32 }}>
                  {event.externalUrl ?? event.registrationUrl ? (
                    <a
                      href={(event.externalUrl ?? event.registrationUrl)!}
                      className="btn-primary"
                      target={
                        (event.externalUrl ?? event.registrationUrl)!.startsWith("http")
                          ? "_blank"
                          : undefined
                      }
                      rel={hostType === "lbsoy" ? "noopener noreferrer" : "noopener noreferrer nofollow ugc"}
                    >
                      {event.externalUrl ? "Event details" : "RSVP / Register"}
                    </a>
                  ) : (
                    <Link href="/contact" className="btn-primary">
                      RSVP via contact form
                    </Link>
                  )}
                  {teacher ? (
                    <Link
                      href={`/teachers/${teacher.slug}`}
                      className="btn-secondary"
                    >
                      About {teacher.name.split(" ")[0]}
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {otherEvents.length > 0 ? (
        <section className="section section-alt">
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">More events</span>
              <h2>Also happening in Long Beach</h2>
            </div>
            <div className="services-grid">
              {otherEvents.map((e) => (
                <Link
                  key={e.slug}
                  href={`/events/${e.slug}`}
                  className="service-card"
                  style={{ textDecoration: "none", display: "block" }}
                >
                  <h3>{e.title}</h3>
                  <p style={{ fontSize: "0.85rem" }}>
                    {formatEventDate(e.startDate)}
                  </p>
                  <p style={{ fontSize: "0.95rem", marginTop: 8 }}>
                    {e.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd data={eventLd} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
