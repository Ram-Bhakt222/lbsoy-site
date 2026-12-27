import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { activeOngoingClasses } from "@/lib/event-guide";
import { breadcrumbSchema, buildMetadata, faqPageSchema, howToSchema } from "@/lib/seo";

/**
 * Local guide for people staying in Long Beach the night before a cruise.
 *
 * Hotels, classes and the terminal belong to other organizations. Never word this
 * page as a partnership with a hotel, the Queen Mary or a cruise line. Listings
 * were read on 26 December 2026; recheck them when the date below is changed.
 */
const PATH = "/long-beach-before-a-cruise";
const CHECKED = "December 26, 2026";

const TERMINAL = "https://www.visitlongbeach.com/plan-your-trip/cruise-terminal-information/";
const CRUISE_GUIDE = "https://www.visitlongbeach.com/blog/going-on-a-cruise-out-of-long-beach/";
const HOTEL_WELLNESS = "https://www.visitlongbeach.com/blog/wellness-programs-at-long-beach-hotels/";
const BLUFF = "https://www.yogalutionmovement.com/bluff";

// The Sunday class drops off by itself when its listing ends (lib/event-guide.ts).
export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Long Beach Before a Cruise: Walks, Yoga and Easy Stretches",
  description:
    "Staying in Long Beach the night before you sail? How far hotels are from the terminal, where to walk or join a yoga class, and a 10-minute room stretch.",
  path: PATH,
  image: "/images/beach-yoga-warrior-pose.jpg",
});

const distances = [
  { place: "The Queen Mary", walk: "About 5 minutes" },
  { place: "Hotel Maya", walk: "About 15 minutes" },
  { place: "Residence Inn Downtown Long Beach", walk: "About 20 minutes" },
  { place: "Hotels in the downtown center", walk: "Across the water, so plan on a short ride" },
];

const classes = [
  {
    name: "At your hotel, if it runs one",
    text: "Visit Long Beach lists a daily 30-minute yoga class at 7:30 a.m. at The Westin Long Beach and a daily 45-minute yoga and stretch class at the Marriott downtown. Ask the front desk when you check in whether it is on tomorrow and open to you.",
    source: "Visit Long Beach",
    url: HOTEL_WELLNESS,
  },
  {
    name: "Yoga in the Park, Sundays",
    text: "Free, 10 to 11 a.m. at Promenade Square Park downtown, for all levels. Bring a mat.",
    source: "Downtown Long Beach Alliance",
    url: "https://downtownlongbeach.org/event/yoga-in-the-park/all/",
  },
  {
    name: "Yoga on the Bluff, every day",
    text: "By donation, 11 a.m. to noon at East Ocean Boulevard and Junipero Avenue, looking over the ocean. A towel is fine if your mat is at home. It stops for rain. This one suits the day before you sail better than the morning you sail.",
    source: "Yogalution Movement",
    url: BLUFF,
  },
];

const routine = [
  { name: "Legs up", text: "Lie on the bed or the floor with your calves resting on a chair or up the wall. Stay for two minutes and let your back settle after the drive or the flight." },
  { name: "Knees side to side", text: "Lie on your back, feet down, knees bent. Let both knees drop a little to the left, then to the right. Ten slow times." },
  { name: "Hands on the desk", text: "Stand facing the desk, hands on its edge, and walk your feet back until your arms are long and your back is flat. Hold for five breaths." },
  { name: "Front of the hip", text: "Step one foot back and bend the front knee. Stay upright and feel the front of the back hip open. Five breaths on each side, one hand on the wall." },
  { name: "Neck and shoulders", text: "Sit on the edge of the bed. Drop one ear toward its shoulder for three breaths, then change sides. Roll both shoulders back ten times." },
  { name: "Slow breathing", text: "Breathe in for a count of four and out for a count of six, ten times. Then turn out the light." },
];

const faqs = [
  {
    question: "Which cruise line sails from the Long Beach Cruise Terminal?",
    answer:
      "Carnival Cruise Line. Carnival Corporation owns and runs the terminal, which sits beside the Queen Mary. Some other cruises to the same places leave from San Pedro, at the Port of Los Angeles, so check your booking before you choose a hotel.",
  },
  {
    question: "Can I fit in yoga on the morning I sail?",
    answer:
      "Yes, if you keep it short. Your arrival time at the terminal is in the cruise line’s app or website. Work back from that, and use the room routine on this page or an early class at your hotel. Leave the 11 a.m. bluff class for a day when you have nowhere to be.",
  },
  {
    question: "What can I do in Long Beach the evening before a cruise without a car?",
    answer:
      "Walk the waterfront at Shoreline Village and Rainbow Harbor, eat there or on Pine Avenue, then stretch in your room. From a hotel on the Queen Mary side of the water, take a ride across.",
  },
  {
    question: "Is Long Beach School of Yoga connected with the hotels or the cruise line?",
    answer:
      "No. We don’t work for the Queen Mary, Carnival or the hotels on this page, and nobody paid to be listed. We are a local yoga school that has taught in Long Beach since 2012.",
  },
  {
    question: "Can someone come and teach our group before we sail?",
    answer:
      "Ask us. For a family reunion, a wedding party or friends traveling together, we can look for a teacher and a time. It depends on who is free and whether your hotel allows it in a room or outdoor space.",
  },
];

export default function BeforeACruisePage() {
  const listed = new Set(activeOngoingClasses().map((c) => c.url));
  const current = classes.filter((c) => c.url === BLUFF || c.url === HOTEL_WELLNESS || listed.has(c.url));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Long Beach", path: "/long-beach" },
            { name: "Before a cruise", path: PATH },
          ]),
          faqPageSchema(faqs),
          howToSchema({
            name: "A 10-minute hotel room stretch before a cruise",
            description: "Six easy movements for the night before you sail. No mat needed.",
            totalTime: "PT10M",
            step: routine,
          }),
        ]}
      />

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">The night before you sail</div>
            <h1>
              Long Beach <em>before a cruise</em>
            </h1>
            <p className="hero-sub">
              With one evening in Long Beach, walk the waterfront by Shoreline Village, eat early and
              stretch for ten minutes in your room. In the morning, check your arrival time in the
              cruise line&apos;s app before you plan anything else.
            </p>
            <div className="hero-actions">
              <a href="#room-stretch" className="btn-primary">Do the 10-minute stretch</a>
              <a href="#classes" className="btn-secondary">Find a class</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder has-photo">
              <img
                src="/images/beach-yoga-warrior-pose.jpg"
                alt="Person balancing in warrior three pose on the sand with the sun low over the ocean"
                width={1000}
                height={1000}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="local-answers">
          <div className="section-header"><h2>How far is my hotel from the cruise terminal?</h2></div>
          <table className="plain-table">
            <thead>
              <tr><th scope="col">Where you&apos;re staying</th><th scope="col">Walk to the terminal</th></tr>
            </thead>
            <tbody>
              {distances.map((d) => (
                <tr key={d.place}><td>{d.place}</td><td>{d.walk}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="plain-note">
            Walking times are from{" "}
            <a href={CRUISE_GUIDE} target="_blank" rel="noopener noreferrer">Visit Long Beach</a>.
            With luggage, allow more. Driving instead? The{" "}
            <a href={TERMINAL} target="_blank" rel="noopener noreferrer">terminal page</a> has the
            garage rate and its height limit.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="classes">
        <div className="local-answers">
          <div className="section-header"><h2>Where can I do yoga the day before?</h2></div>
          {current.map((c) => (
            <article key={c.name}>
              <h3>{c.name}</h3>
              <p>
                {c.text}{" "}
                <a href={c.url} target="_blank" rel="noopener noreferrer">{c.source}</a>
              </p>
            </article>
          ))}
          <p className="plain-note">
            Checked {CHECKED}. These classes are run by other people, so confirm the time with them.
            More dates are on our <Link href="/events">Long Beach events calendar</Link>.
          </p>
        </div>
      </section>

      <section className="section" id="room-stretch">
        <div className="local-answers">
          <div className="section-header">
            <h2>A 10-minute stretch for your hotel room</h2>
            <p>For the end of a travel day. You don&apos;t need a mat. Skip anything that hurts.</p>
          </div>
          <ol className="step-list">
            {routine.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-alt">
        <div className="local-answers">
          <div className="section-header"><h2>A walk that doesn&apos;t wear you out</h2></div>
          <article>
            <h3>Shoreline Village and the harbor</h3>
            <p>
              Flat and paved, with the Queen Mary across the water. ShoreLine Aquatic Park is
              next door if you want grass and a lighthouse on a small hill.
            </p>
          </article>
          <article>
            <h3>The beach path</h3>
            <p>
              The paved path starts near Shoreline Village and runs along the sand toward Belmont
              Shore, about four and a half miles one way. Turn around whenever you like. Our guide to{" "}
              <Link href="/blog/2026-08-04-best-hikes-bluff-beach-walking-paths-long-beach">
                bluff and beach walks in Long Beach
              </Link>{" "}
              has more.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="local-answers">
          <div className="section-header"><h2>Questions before you sail</h2></div>
          {faqs.map((f) => (
            <article key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-alt" id="group">
        <div className="section-inner">
          <div className="section-header">
            <h2>Traveling as a group?</h2>
            <p>Tell us your sailing date, your hotel and how many of you there are.</p>
          </div>
          <div className="lead-panel">
            <LeadForm
              source="before-a-cruise"
              idPrefix="cruise"
              submitLabel="Ask about a group session"
              showInterest={false}
              messageLabel="Your sailing date, hotel and group size"
              messagePlaceholder="For example: sailing Saturday, June 5, staying downtown, eight of us"
            />
          </div>
        </div>
      </section>
    </>
  );
}
