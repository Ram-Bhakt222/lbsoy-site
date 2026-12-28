import SocialLinks from "@/components/SocialLinks";
import { PartnerStrip } from "@/components/PartnerLogos";
import SchoolReviews from "@/components/SchoolReviews";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { upcomingEvents, formatEventDate } from "@/lib/events";

export const revalidate = 300;
export const metadata = buildMetadata({
  title: "Long Beach Yoga Classes, Teachers & Events",
  description: "Find yoga classes, senior yoga and workshops in Long Beach, California. Meet local teachers, check event details or ask about a beginner class.",
  path: "/",
});

export default async function HomePage() {
  const next = (await upcomingEvents())[0];
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <h1>Find your yoga community in <em>Long Beach</em></h1>
            <p className="hero-sub">Meet local teachers, try a beginner class or find a workshop. Long Beach School of Yoga has taught here since 2012 and connects students and graduates across the city.</p>
            <div className="hero-actions">
              <Link className="btn-primary" href="/teachers">Find a teacher</Link>
              <Link className="btn-secondary" href="/events">Classes &amp; events</Link>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="/images/beach-yoga-class-long-beach.jpg"
              alt="Group yoga class on the sand in Long Beach, with the port in the distance"
              width={960}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="home-guide" aria-label="Next steps">
        <aside className="local-guide local-guide--wide">
          <div>
            <small>{next ? "Next event" : "New to yoga?"}</small>
            {next ? <>
              <h2>{next.title}</h2>
              <p>{formatEventDate(next.startDate)}</p>
            </> : <>
              <h2>Let’s find your first class</h2>
              <p>No upcoming public dates are listed right now. Tell us your neighborhood, the days that work for you and whether you prefer a group or a private session.</p>
            </>}
          </div>
          <div className="local-guide-links">
            {next
              ? <Link href={`/events/${next.slug}`}>View location and event details →</Link>
              : <a href={`mailto:${siteConfig.contact.email}?subject=My%20first%20Long%20Beach%20class`}>Email us about the next class →</a>}
            <Link href="/events">See the Long Beach events calendar →</Link>
            <Link href="/senior-wellness">Explore senior yoga →</Link>
            <Link href="/teachers#graduates">Reconnect with fellow graduates →</Link>
          </div>
        </aside>
      </section>
      <section className="section">
        <div className="section-header">
          <span className="section-label">Local guide</span>
          <h2>Before your first class</h2>
        </div>
        <div className="local-answers">
          <article><h3>Where do classes meet in Long Beach?</h3>
            <p>Locations vary by program. Open the <Link href="/events">event listing</Link> for the meeting place and start time. For a private session, confirm the address with your teacher before traveling.</p></article>
          <article><h3>Which teacher is a good fit for a beginner?</h3>
            <p>Look for beginner or community classes in the <Link href="/teachers">teacher directory</Link>. Ask about the pace, group size and whether you can use a chair. You can also <Link href="/contact">ask us for a recommendation</Link>.</p></article>
          <article><h3>How much does a class cost, and what should I bring?</h3>
            <p>Fees and equipment vary by host. Check the listing or ask the teacher about the price, registration and mat availability. Wear clothes you can move in and bring water.</p></article>
          <article><h3>Can I study at home?</h3>
            <p>Explore <Link href="/online-courses">online courses</Link> or read the <Link href="/blog">school journal</Link>. For future teacher training dates, <Link href="/contact">contact the school</Link>.</p></article>
          <article><h3>Can our organization host a class?</h3>
            <p>See options for <Link href="/school-yoga">schools</Link>, <Link href="/hotel-wellness">hotels</Link> and <Link href="/corporate-wellness">workplaces</Link>. Share your location, preferred dates and group size so we can discuss a program with My Yoga Network.</p></article>
        </div>
      </section>
      <section className="section section-alt">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Events</span>
            <h2>Yoga and wellness events in Long Beach</h2>
            <p>See classes with our graduates, community workshops and drop-in classes at city parks. Teachers and local organizers can list their own events too.</p>
          </div>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/events" className="btn-primary">See the events calendar</Link>
            <Link href="/events#submit-event" className="btn-secondary">List your event</Link>
          </div>
        </div>
      </section>
      <section className="cta-banner">
        <h2>Teaching yoga in Long Beach since 2012</h2>
        <p>Ram Bhakt started Long Beach School of Yoga to train teachers. Early groups practiced together at Cal State Long Beach. Today you can meet our graduates, find a local class or reconnect with the people you trained with.</p>
        <Link className="btn-white" href="/about">Read our story</Link>
      </section>
      <SchoolReviews />
      <PartnerStrip />
      <section className="section" aria-label="Find Long Beach School of Yoga online">
        <div className="section-inner">
          <SocialLinks label="Follow the school" />
        </div>
      </section>
    </>
  );
}
