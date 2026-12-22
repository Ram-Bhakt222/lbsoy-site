import type { EventCategory, EventHostType } from "./events";
import { EVENT_AREAS } from "./events";
import { addDays, pacificIso, pacificToday } from "./dates";

const CATEGORIES: EventCategory[] = [
  "community-class", "workshop", "retreat", "training", "online", "wellness-event",
];
const HOSTS: EventHostType[] = ["graduate", "partner", "community"];
const NEARBY_CITIES = ["Signal Hill", "Seal Beach", "Lakewood"];

/** Largest photo we accept, after the form has shrunk it. */
const MAX_PHOTO_BYTES = 800_000;

export function slugify(text: string): string {
  return text
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/, "");
}

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && addDays(v, 0) === v;
const isTime = (v: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);

/**
 * Checks a listing sent from the form and turns it into a database row, or
 * returns a message the person can act on.
 */
export function parseListing(
  body: Record<string, unknown>,
  now: Date = new Date()
): { error: string } | { row: Record<string, unknown> & { slug: string } } {
  const text = (key: string, max: number) => String(body[key] ?? "").trim().slice(0, max);
  const error = (message: string) => ({ error: message });

  const submitter_name = text("name", 120);
  const submitter_email = text("email", 320).toLowerCase();
  if (!submitter_name) return error("Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submitter_email))
    return error("Please enter a valid email address.");

  const host_type = text("host", 20) as EventHostType;
  if (!HOSTS.includes(host_type)) return error("Please tell us who is running the event.");
  const organizer_name = text("organizer", 120) || submitter_name;
  if (organizer_name.length < 2) return error("Please enter the teacher or organizer's name.");

  const title = text("title", 120);
  if (title.length < 3 || !slugify(title)) return error("Please name your event or class.");
  const category = text("category", 30) as EventCategory;
  if (!CATEGORIES.includes(category)) return error("Please choose the type of event.");
  const details = text("details", 3000);
  if (details.length < 20) return error("Please describe the event in a sentence or two.");

  const event_date = text("date", 10);
  const start_time = text("start", 5);
  const end_time = text("end", 5);
  if (!isDate(event_date)) return error("Please choose the date.");
  if (!isTime(start_time) || !isTime(end_time)) return error("Please add the start and end times.");
  if (end_time <= start_time) return error("The end time needs to be after the start time.");
  if (new Date(pacificIso(event_date, start_time)) <= now)
    return error("That date and time has already passed.");
  if (event_date > addDays(pacificToday(now), 365))
    return error("Please choose a date within the next year.");
  let repeat_until: string | null = null;
  if (body.weekly) {
    repeat_until = text("until", 10);
    if (!isDate(repeat_until) || repeat_until < addDays(event_date, 7))
      return error("For a weekly class, choose a last date at least a week after the first.");
    if (repeat_until > addDays(event_date, 183))
      return error("Weekly classes can be listed for up to six months at a time.");
  }

  const is_online = Boolean(body.online) || category === "online";
  const venue = is_online ? "Online" : text("venue", 160);
  if (venue.length < 2) return error("Please tell us where it takes place.");
  const area = is_online ? "" : text("area", 60);
  if (area && !EVENT_AREAS.some((a) => a.name === area))
    return error("Please choose a neighborhood from the list.");

  const price = body.free ? 0 : Number(text("price", 10));
  if (!Number.isFinite(price) || price < 0 || price > 99_999 || (!body.free && price === 0))
    return error("Please enter the price, or choose free or donation-based.");

  let link = text("link", 500);
  if (link && !/^https?:\/\//i.test(link)) link = `https://${link}`;
  try {
    const url = new URL(link);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes(".")) throw new Error();
    link = url.toString();
  } catch {
    return error("Please add a booking page, website or social link people can use.");
  }

  let photo_base64: string | null = null;
  if (body.photo) {
    const match = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(String(body.photo));
    const bytes = match ? Buffer.from(match[1], "base64") : null;
    if (!bytes || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff)
      return error("We couldn't read that photo. Please try another one.");
    if (bytes.length > MAX_PHOTO_BYTES) return error("That photo is too large. Please try another one.");
    photo_base64 = bytes.toString("base64");
  }

  return {
    row: {
      slug: `${slugify(title)}-${event_date}`,
      title, details, category, host_type, organizer_name,
      event_date, start_time, end_time, repeat_until,
      venue,
      street: is_online ? null : text("street", 160) || null,
      neighborhood: area || null,
      city: NEARBY_CITIES.includes(area) ? area : "Long Beach",
      is_online,
      price,
      price_label: body.free ? text("freeLabel", 60) || "Free" : null,
      link, photo_base64, submitter_name, submitter_email,
    },
  };
}
