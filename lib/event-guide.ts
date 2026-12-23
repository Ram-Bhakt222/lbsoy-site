/**
 * Evergreen content for the /events hub: recurring local classes we point
 * people to, and the FAQ that feeds both the page and FAQPage JSON-LD.
 *
 * Why this is separate from lib/events.ts: entries in eventRegistry become
 * dated Event pages with structured data, so they need a verified start time.
 * Ongoing classes run by other organizations are listed here as plain guidance
 * until someone confirms exact times and prices. Add `endsOn` so the entry
 * disappears by itself once the session block is over.
 */

export interface OngoingClass {
  name: string;
  /** Who runs it, as shown on the source listing. */
  organizer: string;
  venue: string;
  address: string;
  /** Human-readable schedule. Only state what the source listing states. */
  schedule: string;
  instructor?: string;
  /** Last day of the listed session block (YYYY-MM-DD). Entry hides after this date. */
  endsOn: string;
  /** What the person still needs to check with the organizer. */
  note: string;
  /** Source listing. */
  url: string;
  /** Date we last checked the source (YYYY-MM-DD). */
  checked: string;
}

export const ongoingClasses: OngoingClass[] = [
  {
    name: "Yoga in the Park",
    organizer: "Downtown Long Beach Alliance",
    venue: "Promenade Square Park",
    address: "Downtown Long Beach",
    schedule: "Sundays, 10 to 11 a.m.",
    endsOn: "2027-01-31",
    note: "Free, for all levels and ages. Bring your own mat. The listing doesn't show holiday dates, so confirm before you go.",
    url: "https://downtownlongbeach.org/event/yoga-in-the-park/all/",
    checked: "2026-12-22",
  },
  {
    name: "Gentle Yoga, All Levels (drop-in)",
    organizer: "Long Beach Parks, Recreation and Marine",
    venue: "Social Hall at Recreation Park",
    address: "4900 E. 7th St., Long Beach, CA 90804",
    schedule: "Mondays, January 4 to 25, 2027",
    instructor: "Silvana Behrens",
    endsOn: "2027-01-25",
    note: "The listing doesn't show start times or the per-class fee, and online registration isn't offered for this drop-in class. Bring a yoga mat and a beach towel, and confirm details with the city.",
    url: "https://www.active.com/long-beach-ca/yoga/classes/gentle-yoga-all-levels-drop-in-2027",
    checked: "2026-12-12",
  },
  {
    name: "Chair Based Yoga (drop-in)",
    organizer: "Long Beach Parks, Recreation and Marine",
    venue: "Social Hall at Wardlow Park",
    address: "3457 Stanbridge Ave., Long Beach, CA 90808",
    schedule: "Mondays, January 4 to 25, 2027 (no class January 18)",
    instructor: "Lacey Marsac",
    endsOn: "2027-01-25",
    note: "The listing doesn't show start times or the per-class fee, and online registration isn't offered for this drop-in class. Bring a yoga mat, two blocks and a strap, and confirm details with the city.",
    url: "https://www.active.com/long-beach-ca/yoga/classes/chair-based-yoga-drop-in-2027",
    checked: "2026-12-12",
  },
  // Added 2026-12-23 from the organizers' own pages.
  {
    name: "Chair Based Yoga, February (Mondays)",
    organizer: "Long Beach Parks, Recreation and Marine",
    venue: "Social Hall at Wardlow Park",
    address: "3457 Stanbridge Ave., Long Beach, CA 90808",
    schedule: "Mondays, February 1 to 22, 2027 (no class February 15)",
    endsOn: "2027-02-22",
    note: "The city lists it for ages 50 and up. Start time and fee are shown at registration, and a walk-in fee is available. Bring a yoga mat, two blocks and a strap.",
    url: "https://www.active.com/long-beach-ca/yoga/classes/chair-based-yoga-2027-111084299",
    checked: "2026-12-23",
  },
  {
    name: "Chair Based Yoga, February (Wednesdays)",
    organizer: "Long Beach Parks, Recreation and Marine",
    venue: "Social Hall at Wardlow Park",
    address: "3457 Stanbridge Ave., Long Beach, CA 90808",
    schedule: "Wednesdays, February 3 to 24, 2027",
    endsOn: "2027-02-24",
    note: "The city lists it for ages 50 and up. Start time and fee are shown at registration, and a walk-in fee is available. Bring a yoga mat, two blocks and a strap.",
    url: "https://www.active.com/long-beach-ca/yoga/classes/chair-based-yoga-2027-111084358",
    checked: "2026-12-23",
  },
  {
    name: "Yoga on the Bluff",
    organizer: "Yogalution",
    venue: "The bluff at Ocean Blvd. and Junipero Ave.",
    address: "E. Ocean Blvd. at Junipero Ave., Long Beach, CA 90803",
    schedule: "Every day, 11 a.m. to noon, year-round",
    // Year-round per the organizer. endsOn is a re-check date, not the end of the class.
    endsOn: "2027-03-31",
    note: "Donation-based, with no required donation. The organizer cancels when it's raining, when the grass is wet after a storm, and during city events, so check their same-day updates before you go.",
    url: "https://www.yogalutionmovement.com/bluff",
    checked: "2026-12-23",
  },
];

/** Ongoing classes whose session block hasn't ended yet. */
export function activeOngoingClasses(now: Date = new Date()): OngoingClass[] {
  const today = now.toISOString().slice(0, 10);
  return ongoingClasses.filter((c) => c.endsOn >= today);
}

/**
 * Answers are written to stand alone when an answer engine quotes them, and to
 * stay true as dates change: no specific dates, no prices we can't verify.
 */
export const eventFaqs: { question: string; answer: string }[] = [
  {
    question: "Where can I find yoga and wellness events in Long Beach?",
    answer:
      "Long Beach School of Yoga keeps a calendar of yoga classes, workshops and wellness events in Long Beach, California. It lists events the school hosts, events led by its graduates and partner teachers, and events from other local organizers. The public Facebook group Yoga in Long Beach also shares class and event news, and the City of Long Beach Parks, Recreation and Marine department runs drop-in yoga classes at neighborhood parks.",
  },
  {
    question: "Are there free or donation-based yoga classes in Long Beach?",
    answer:
      "Community classes that Long Beach School of Yoga hosts with its graduates have been free or donation-based, and each listing states its price. City park classes charge a per-class fee set by the city. Check the individual listing for current pricing.",
  },
  {
    question: "Do I need yoga experience to join a listed class?",
    answer:
      "Most listed community classes welcome beginners. Each listing says what level it suits, what to bring and whether there is an age requirement, so read it before you go.",
  },
  {
    question: "Does Long Beach School of Yoga host its own events?",
    answer:
      "Yes. The school hosts community classes and workshops, often with a graduate leading. Ram Bhakt founded the school in 2012, and it is a Yoga Alliance registered school (RYT-200) with more than 100 graduates. Dates appear on the calendar once they are confirmed.",
  },
  {
    question: "How do I list my class or wellness event?",
    answer:
      "Use the submission form on the events page. Graduates, Long Beach yoga teachers and local wellness organizers can send a class, workshop, retreat or community event. The school reviews every submission before it appears, and listings for graduates and teachers in its network are free.",
  },
  {
    question: "Is Long Beach School of Yoga offering teacher training right now?",
    answer:
      "Teacher training is between cohorts and new dates are being finalized. Contact the school to join the waitlist.",
  },
];
