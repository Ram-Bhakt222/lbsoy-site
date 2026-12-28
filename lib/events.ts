import { dbConfigured, dbRead } from "./db";
import { addDays, pacificIso, pacificToday } from "./dates";

/**
 * Local events: the registry below plus approved listings from Supabase.
 *
 * Teachers and organizers send listings through the form on /events; once
 * approved in /inbox they are merged in by loadEvents(). Use the registry for
 * events the school adds itself.
 *
 * Editorial direction (2026-04-29):
 * - Surfaces both LBSOY-hosted and grad-led local events (community classes,
 *   workshops, donation gatherings, retreats).
 * - Each event renders a dedicated /events/[slug] page with full Event JSON-LD,
 *   which Google maps to event-rich-results, and which AI search engines
 *   summarize when asked "yoga events in long beach this weekend".
 * - When an event is over, set `isPast: true` — the directory filters it out
 *   of the "Upcoming" list but the page itself stays indexed for reference.
 *
 * Purpose (2026-12-12): this is LBSOY's local events hub. It lists
 *   1. events LBSOY hosts,
 *   2. events led by LBSOY graduates and partner teachers, and
 *   3. community listings: wellness events run by other Long Beach
 *      organizers (runs, mindful movement, markets, recovery, etc.).
 * Every entry gets a page with Event JSON-LD, so the hub builds local
 * authority for the school, gives graduates a place to be found, and feeds
 * search and AI answer engines. `location.city` is on every entry, so the
 * same registry can serve other cities later (see docs/EVENTS.md).
 *
 * To add a recurring event (e.g. weekly community class), create one entry
 * per occurrence — Schema.org's `Event` type expects discrete dated instances.
 * For a true recurring series, swap to `EventSeries` later if needed.
 */

export type EventCategory =
  | "community-class"
  | "workshop"
  | "retreat"
  | "training"
  | "online"
  | "wellness-event";

/** Who runs the event. Drives the grouping on /events and the label on each page. */
export type EventHostType = "lbsoy" | "graduate" | "partner" | "community";

export const CATEGORY_LABELS: Record<EventCategory, string> = {
  "community-class": "Community class",
  workshop: "Workshop",
  retreat: "Retreat",
  training: "Training",
  online: "Online",
  "wellness-event": "Wellness event",
};

export const HOST_LABELS: Record<EventHostType, string> = {
  lbsoy: "Hosted by Long Beach School of Yoga",
  graduate: "Led by an LBSOY graduate",
  partner: "Partner teacher",
  community: "Community listing",
};

export interface LbsoyEvent {
  slug: string;
  title: string;
  /** 1–2 sentence summary used on directory cards and meta description */
  summary: string;
  /** Long-form description for the event page (markdown-style \n\n paragraphs) */
  description: string;
  /** ISO 8601 date — e.g. "2026-05-10T10:00:00-07:00" */
  startDate: string;
  endDate?: string;
  category: EventCategory;
  /** Slug of the teacher in lib/teachers.ts (or null if external) */
  teacherSlug?: string;
  teacherName?: string;
  /** Who runs it. Defaults to "graduate" when teacherSlug is set, else "lbsoy". */
  hostType?: EventHostType;
  /** For partner/community events: the organization or person running it. */
  organizerName?: string;
  organizerUrl?: string;
  /** Long Beach neighborhood, e.g. "Belmont Shore", for local search and AI answers. */
  neighborhood?: string;
  /** Human-readable repeat pattern, e.g. "Every Saturday, 10 a.m." (one entry per dated occurrence still required). */
  recurrence?: string;
  /** Community listings link out to the organizer's own page instead of an LBSOY RSVP. */
  externalUrl?: string;
  /** Venue */
  location: {
    name: string;
    street?: string;
    city: string;
    region: string; // "CA"
    postal?: string;
    country?: string; // "US"
    isOnline?: boolean;
  };
  /** Pricing: 0 means free or donation-based. Leave out when the organizer doesn't state it. */
  price?: number;
  priceLabel?: string; // "Free", "Donation", "$25 / $40 sliding scale"
  /** External registration URL (Eventbrite, GHL, etc.) — falls back to /contact */
  registrationUrl?: string;
  capacity?: number;
  /** Image — /uploads/events/<slug>.jpg */
  image?: string;
  isPast?: boolean;
  /** Upcoming start times of a weekly listing, soonest first. startDate is the first of these. */
  occurrences?: string[];
  /** Internal note — when this event was added/updated */
  updatedAt: string; // ISO 8601 date
  keywords?: string[];
}

export const eventRegistry: Record<string, LbsoyEvent> = {
  "kimberly-community-class-launch": {
    slug: "kimberly-community-class-launch",
    title: "Community Yoga Class with Kimberly — Launch Session",
    summary:
      "Kimberly, LBSOY RYT-200 graduate, leads a free community yoga class in Long Beach. Beginners welcome. Donation-based. Limited mats provided.",
    description:
      "Long Beach School of Yoga is launching a recurring community yoga class led by Kimberly, an LBSOY RYT-200 graduate. The first session is intentionally accessible — no membership required, no experience needed, donations welcome but never required.\n\nThe class is hatha-based with vinyasa elements and is designed for first-timers, returners, and anyone who's been priced out of boutique yoga in Long Beach. Bring your own mat if you have one. We'll have a few loaners on hand.\n\nAfter this launch session, the plan is to run the class on a weekly cadence with rotating LBSOY graduates as the lead teacher — a way to give our grads continued teaching reps in the Long Beach community while keeping the class genuinely accessible.\n\nDate, time, and venue confirm the week of the class. RSVP via the registration link to get the location pin and any updates.",
    startDate: "2026-05-17T10:00:00-07:00",
    endDate: "2026-05-17T11:15:00-07:00",
    category: "community-class",
    teacherSlug: "kimberly",
    teacherName: "Kimberly",
    location: {
      name: "Long Beach (venue confirmed at RSVP)",
      city: "Long Beach",
      region: "CA",
      country: "US",
    },
    price: 0,
    priceLabel: "Free · Donations welcome",
    registrationUrl: "/contact",
    capacity: 30,
    isPast: true,
    updatedAt: "2026-04-29",
    keywords: [
      "community yoga long beach",
      "free yoga long beach",
      "beginner yoga long beach",
      "kimberly lbsoy",
      "donation yoga long beach",
    ],
  },
  // Community listings below were checked against the linked pages on 2026-12-22.
  "ocean-boulevard-walking-tour-2026-12-26": {
    slug: "ocean-boulevard-walking-tour-2026-12-26",
    title: "Architectural Walking Tour: Ocean Boulevard at the Pike",
    summary:
      "An hour-long walking tour of Downtown Long Beach architecture along Ocean Boulevard, led by Long Beach Heritage on Saturday morning, December 26.",
    description:
      "Long Beach Heritage leads this one-hour walk past the historic buildings of Ocean Boulevard. It meets at Terrace Theater Plaza, at Ocean Boulevard and Long Beach Boulevard, and the organizer asks people to arrive on time.\n\nThe listing doesn't show a price or say whether you need to book, so check with Long Beach Heritage before you go.",
    startDate: "2026-12-26T09:30:00-08:00",
    endDate: "2026-12-26T10:30:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "Long Beach Heritage",
    organizerUrl: "https://lbheritage.org",
    externalUrl:
      "https://downtownlongbeach.org/event/architectural-walking-tour-ocean-boulevard-at-the-pike/2026-12-26/",
    neighborhood: "Downtown Long Beach",
    location: {
      name: "Terrace Theater Plaza",
      street: "300 E. Ocean Blvd.",
      city: "Long Beach",
      region: "CA",
      postal: "90802",
      country: "US",
    },
    updatedAt: "2026-12-22",
  },
  "new-years-day-dash-2027": {
    slug: "new-years-day-dash-2027",
    title: "New Year's Day Dash: 5K, 10K, 10-Miler and Half Marathon",
    summary:
      "Start 2027 with a run from Alamitos Beach. High Tide Runs hosts a 5K, 10K, 10-miler and half marathon on Friday morning, January 1.",
    description:
      "High Tide Runs hosts four distances from Alamitos Beach on New Year's Day. The half marathon and 10-miler start at 7:00 a.m., and the 5K and 10K start at 7:30 a.m.\n\nThe registration page has current entry fees and packet pickup details.",
    startDate: "2027-01-01T07:00:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "High Tide Runs",
    organizerUrl: "https://hightideruns.com",
    externalUrl: "https://runsignup.com/Race/CA/LongBeach/NewYearsDayDash5K10K15KandHalfMarathon",
    neighborhood: "Alamitos Beach",
    location: {
      name: "Alamitos Beach",
      street: "380 E. Shoreline Dr.",
      city: "Long Beach",
      region: "CA",
      postal: "90802",
      country: "US",
    },
    priceLabel: "From $23.07 online, as of Dec 27",
    updatedAt: "2026-12-27",
  },
  "happy-new-year-run-2027": {
    slug: "happy-new-year-run-2027",
    title: "Happy New Year 5K, 10K, 15K and Half Marathon",
    summary:
      "A Better World Running hosts a New Year's morning run on the Long Beach shoreline, with four distances starting at 8:00 a.m. on January 1.",
    description:
      "A Better World Running hosts 5K, 10K, 15K and half marathon distances on New Year's morning. Check-in runs from 7:00 to 8:00 a.m., and the start is at 8:00 a.m. by the blue arch near the restrooms, at the north end of the parking lot at 5400 E. Ocean Blvd.\n\nSee the registration page for current fees.",
    startDate: "2027-01-01T08:00:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "A Better World Running",
    organizerUrl: "https://www.abetterworldrunning.com",
    externalUrl:
      "https://www.active.com/long-beach-ca/running/distance-running-races/happy-new-year-5k-10k-15k-half-marathon-2027",
    location: {
      name: "Beach parking lot, blue arch",
      street: "5400 E. Ocean Blvd.",
      city: "Long Beach",
      region: "CA",
      postal: "90803",
      country: "US",
    },
    priceLabel: "$35 to $50 on race day",
    updatedAt: "2026-12-27",
  },
  "run-in-the-new-year-2027": {
    slug: "run-in-the-new-year-2027",
    title: "Run in the New Year: 5K, 10K, 15K and Half Marathon",
    summary:
      "A fun run and walk on the Long Beach shoreline on Saturday, January 2, with 5K, 10K, 15K and half marathon distances starting at 8:00 a.m.",
    description:
      "A Better World Running describes this as a fun run and walk, so walkers are welcome. Check-in runs from 7:00 to 8:00 a.m., with the start at 8:00 a.m. by the blue arch at 5400 E. Ocean Blvd.\n\nSee the registration page for current fees.",
    startDate: "2027-01-02T08:00:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "A Better World Running",
    organizerUrl: "https://www.abetterworldrunning.com",
    externalUrl:
      "https://www.active.com/long-beach-ca/running/distance-running-races/run-in-the-new-year-5k-10k-15k-half-marathon-2027",
    location: {
      name: "Beach parking lot, blue arch",
      street: "5400 E. Ocean Blvd.",
      city: "Long Beach",
      region: "CA",
      postal: "90803",
      country: "US",
    },
    priceLabel: "$35 to $50 on race day",
    updatedAt: "2026-12-27",
  },
  // Rancho Los Alamitos listings below were checked against the organizer's page on 2026-12-23.
  "rancho-forest-bathing-2027-01-23": {
    slug: "rancho-forest-bathing-2027-01-23",
    title: "New Year's Forest Bathing at Rancho Los Alamitos",
    summary:
      "A two-hour guided forest bathing session in the gardens of Rancho Los Alamitos on Saturday morning, January 23. Tickets are $30, or $25 for members.",
    description:
      "Rancho Los Alamitos lists a New Year's forest bathing session in its public programs: a slow, guided time outdoors in the historic gardens. It isn't a yoga class.\n\nTickets are $30, or $25 for Rancho members, and are sold by the organizer. Check the organizer's page for what to bring and where to meet.",
    startDate: "2027-01-23T09:00:00-08:00",
    endDate: "2027-01-23T11:00:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "Rancho Los Alamitos",
    organizerUrl: "https://www.rancholosalamitos.org",
    externalUrl: "https://www.rancholosalamitos.org/public-programs.html",
    neighborhood: "East Long Beach",
    location: {
      name: "Rancho Los Alamitos",
      street: "6400 E. Bixby Hill Rd.",
      city: "Long Beach",
      region: "CA",
      postal: "90815",
      country: "US",
    },
    price: 30,
    priceLabel: "$30, members $25",
    updatedAt: "2026-12-23",
  },
  "rancho-winter-sound-bath-2027-01-30": {
    slug: "rancho-winter-sound-bath-2027-01-30",
    title: "Winter Renewal Sound Bath at Rancho Los Alamitos",
    summary:
      "A 75-minute sound bath at Rancho Los Alamitos on Saturday morning, January 30. Tickets are $35, or $30 for members.",
    description:
      "Rancho Los Alamitos lists a Winter Renewal Sound Bath in its public programs. It's a sound bath, not a yoga class.\n\nTickets are $35, or $30 for Rancho members, and are sold by the organizer. Check the organizer's page to confirm the room and what to bring.",
    startDate: "2027-01-30T10:30:00-08:00",
    endDate: "2027-01-30T11:45:00-08:00",
    category: "wellness-event",
    hostType: "community",
    organizerName: "Rancho Los Alamitos",
    organizerUrl: "https://www.rancholosalamitos.org",
    externalUrl: "https://www.rancholosalamitos.org/public-programs.html",
    neighborhood: "East Long Beach",
    location: {
      name: "Rancho Los Alamitos",
      street: "6400 E. Bixby Hill Rd.",
      city: "Long Beach",
      region: "CA",
      postal: "90815",
      country: "US",
    },
    price: 35,
    priceLabel: "$35, members $30",
    updatedAt: "2026-12-23",
  },
};

/** Row returned by lbsoy_public_events(). Times are wall-clock Pacific time. */
export interface ListingRow {
  slug: string;
  title: string;
  details: string;
  category: EventCategory;
  host_type: Exclude<EventHostType, "lbsoy">;
  organizer_name: string;
  event_date: string;
  start_time: string;
  end_time: string;
  repeat_until: string | null;
  venue: string;
  street: string | null;
  neighborhood: string | null;
  city: string;
  is_online: boolean;
  price: number;
  price_label: string | null;
  link: string;
  has_photo: boolean;
  updated_at: string;
}

/** Every date a listing runs on, as YYYY-MM-DD. */
export function listingDates(row: Pick<ListingRow, "event_date" | "repeat_until">): string[] {
  const dates = [row.event_date];
  while (row.repeat_until && addDays(dates[dates.length - 1], 7) <= row.repeat_until)
    dates.push(addDays(dates[dates.length - 1], 7));
  return dates;
}

function clip(text: string, max: number): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length <= max ? flat : `${flat.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

export function listingToEvent(row: ListingRow, now: Date = new Date()): LbsoyEvent {
  const dates = listingDates(row);
  const upcoming = dates.filter((d) => new Date(pacificIso(d, row.start_time)) >= now);
  const day = upcoming[0] ?? dates[dates.length - 1];
  const start = pacificIso(day, row.start_time);
  const weekday = new Date(start).toLocaleDateString("en-US", {
    weekday: "long",
    timeZone: "America/Los_Angeles",
  });
  return {
    slug: row.slug,
    title: row.title,
    summary: clip(row.details, 155),
    description: row.details.replace(/\r\n/g, "\n"),
    startDate: start,
    endDate: pacificIso(day, row.end_time),
    category: row.category,
    hostType: row.host_type,
    organizerName: row.organizer_name,
    organizerUrl: row.link,
    externalUrl: row.link,
    neighborhood: row.neighborhood ?? undefined,
    recurrence: dates.length > 1 ? `Every ${weekday}` : undefined,
    occurrences: dates.length > 1 ? upcoming.map((d) => pacificIso(d, row.start_time)) : undefined,
    location: {
      name: row.venue,
      street: row.street ?? undefined,
      city: row.city,
      region: "CA",
      country: "US",
      isOnline: row.is_online,
    },
    price: Number(row.price),
    priceLabel: row.price_label ?? undefined,
    image: row.has_photo ? `/events/${row.slug}/photo` : undefined,
    isPast: upcoming.length === 0,
    updatedAt: row.updated_at,
  };
}

export const EVENTS_TAG = "lbsoy-events";

/** All events, soonest first: the registry plus approved listings. */
export async function loadEvents(): Promise<LbsoyEvent[]> {
  let listings: LbsoyEvent[] = [];
  if (dbConfigured()) {
    try {
      const rows = await dbRead<ListingRow[]>("lbsoy_public_events", {
        revalidate: 300,
        tags: [EVENTS_TAG],
      });
      listings = rows.map((r) => listingToEvent(r));
    } catch (err) {
      // On the live site, fail the refresh so the last good page stays up. A
      // build has no earlier page to fall back on, so carry on without listings.
      if (process.env.NEXT_PHASE !== "phase-production-build") throw err;
      console.error("[events] couldn't load listings during the build:", err);
    }
  }
  return [...Object.values(eventRegistry), ...listings].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
}

const isUpcoming = (e: LbsoyEvent, now = Date.now()) =>
  !e.isPast && new Date(e.startDate).getTime() >= now;

/** Future events only (drives /events directory). */
export const upcomingEvents = async (): Promise<LbsoyEvent[]> =>
  (await loadEvents()).filter((e) => isUpcoming(e));

/** Past events — kept indexed for reference, surfaced separately. */
export const pastEvents = async (): Promise<LbsoyEvent[]> =>
  (await loadEvents()).filter((e) => !isUpcoming(e)).reverse();

export async function getEvent(slug: string): Promise<LbsoyEvent | undefined> {
  return (await loadEvents()).find((e) => e.slug === slug);
}

export function getEventSlugs(): string[] {
  return Object.keys(eventRegistry);
}

/** The coming Friday to Sunday, or what's left of it, as YYYY-MM-DD. */
export function weekendDates(now: Date = new Date()): string[] {
  const today = pacificToday(now);
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay(); // 0 = Sunday
  if (weekday === 0) return [today];
  const friday = addDays(today, 5 - weekday);
  return [friday, addDays(friday, 1), addDays(friday, 2)].filter((d) => d >= today);
}

/** Upcoming events on the given Pacific dates, with weekly events moved to the matching date. */
export function eventsOnDates(events: LbsoyEvent[], dates: string[]): LbsoyEvent[] {
  return events.flatMap((e) => {
    const start = (e.occurrences ?? [e.startDate]).find((iso) =>
      dates.includes(pacificToday(new Date(iso)))
    );
    return start ? [{ ...e, startDate: start }] : [];
  });
}

/** Neighborhoods and nearby cities people can pick, each with a page at /events/in/[slug]. */
export const EVENT_AREAS = [
  "Downtown Long Beach",
  "Alamitos Beach",
  "Belmont Shore",
  "Naples",
  "Belmont Heights",
  "Bixby Knolls",
  "Los Altos",
  "East Long Beach",
  "North Long Beach",
  "West Long Beach",
  "Signal Hill",
  "Seal Beach",
  "Lakewood",
].map((name) => ({ name, slug: name.toLowerCase().replace(/ /g, "-") }));

export const eventsInArea = (events: LbsoyEvent[], area: string): LbsoyEvent[] =>
  events.filter((e) => !e.location.isOnline && (e.neighborhood === area || e.location.city === area));

/** Price as shown on cards and pages. */
export function priceText(e: LbsoyEvent): string {
  if (e.priceLabel) return e.priceLabel;
  if (e.price === undefined) return "See organizer for price";
  return e.price === 0 ? "Free" : `$${e.price}`;
}

/** Format an ISO date string for display in en-US, Pacific Time. */
export function formatEventDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
    timeZoneName: "short",
  });
}

/** Compact date for cards. */
export function formatEventDateShort(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "America/Los_Angeles",
  });
}

/** Resolve who hosts an event. */
export function hostTypeOf(e: LbsoyEvent): EventHostType {
  return e.hostType ?? (e.teacherSlug ? "graduate" : "lbsoy");
}

export function eventsAreFree(e: LbsoyEvent): boolean {
  return e.price === 0;
}

/** Venue line used on cards and pages. */
export function eventPlace(e: LbsoyEvent): string {
  if (e.location.isOnline) return "Online";
  const area = e.neighborhood && e.neighborhood !== e.location.city ? `${e.neighborhood}, ` : "";
  return `${e.location.name} · ${area}${e.location.city}, ${e.location.region}`;
}
