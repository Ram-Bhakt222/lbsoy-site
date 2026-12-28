import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import LeadForm from "@/components/LeadForm";
import { breadcrumbSchema, buildMetadata, faqPageSchema, serviceSchema } from "@/lib/seo";

/**
 * Interest page for a class that isn't scheduled yet: dockworkers and other
 * physical trades around the harbor. It must keep saying that no class is on the
 * calendar until one is, and must not promise fewer injuries or less pain, or
 * suggest a tie to a union, terminal operator or the port.
 * Sources read 26 December 2026.
 */
const PATH = "/yoga-for-dockworkers";
const HSE = "https://www.hse.gov.uk/ports/msd.htm";
const REVIEW = "https://pubmed.ncbi.nlm.nih.gov/37130661/";
const SHIFTS = "https://dredgewire.com/standard-gate-hours-at-ports-of-los-angeles-and-long-beach/";

export const metadata: Metadata = buildMetadata({
  title: "Yoga for Dockworkers and Physical Jobs in Long Beach",
  description:
    "A plain stretching class for longshore, warehouse and trade crews in Long Beach. See what it would cover, try six stretches after a shift, or ask for one.",
  path: PATH,
  image: "/images/beach-yoga-class-long-beach.jpg",
});

const work = [
  { task: "Handling twist locks, unlocking poles and lashing bars", focus: "Hands, forearms, shoulders and upper back" },
  { task: "Pulling mooring ropes", focus: "Grip, the backs of the shoulders, hips and legs" },
  { task: "Driving tugs and other mobile machines", focus: "Hips, lower back and neck, after sitting with vibration" },
  { task: "Lifting and moving cargo in a warehouse", focus: "Hips, hamstrings and bending with a long back" },
];

const stretches = [
  { name: "Calves", text: "Stand on a curb with your heels hanging off. Let them drop. Thirty seconds." },
  { name: "Forearms", text: "Arm straight, palm out, pull the fingers back with your other hand. Then turn the hand down and press the back of it. Twenty seconds each way, both arms." },
  { name: "Chest", text: "Forearm on a door frame, step through and turn away. Twenty seconds a side." },
  { name: "Front of the hips", text: "Long step forward, back heel up, stay tall. Hold on to the truck. Thirty seconds a side." },
  { name: "Lower back", text: "Hands on the tailgate, walk back and hang your weight away from it, knees soft. Five slow breaths." },
  { name: "At home, on the floor", text: "Lie down with your calves on a chair, knees and hips bent. Do nothing for three minutes." },
];

const faqs = [
  {
    question: "Is there a yoga class for dockworkers in Long Beach right now?",
    answer:
      "We don’t have one on the calendar yet. This page is how we find out whether people want it. Send us your shift and your part of town, and we will write back if enough people ask for the same time.",
  },
  {
    question: "Do I have to be flexible?",
    answer:
      "No. Stiff is normal if you lift, climb or drive for a living. The class would start from there, with chairs, straps and walls, and without any poses you have to know.",
  },
  {
    question: "Will it fix my back?",
    answer:
      "We can’t promise that. If you have an injury, pain that lasts or a workers’ compensation claim, see your clinician before you join any class, and follow what they tell you.",
  },
  {
    question: "Is it only for longshore workers?",
    answer:
      "No. It is for anyone with a physical job: warehouse and rail crews, truck drivers, mechanics, ironworkers, movers and nurses.",
  },
  {
    question: "Are you connected with the union or the port?",
    answer:
      "No. Long Beach School of Yoga has no agreement with any union, terminal operator or port. If you help run a local, a hall or a crew and want a session for your people, get in touch.",
  },
];

export default function DockworkersPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Workplace yoga", path: "/workplace-yoga" },
            { name: "Dockworkers", path: PATH },
          ]),
          serviceSchema({
            name: "Stretching class for dockworkers and physical trades",
            description:
              "A plain stretching and breathing class for people with physical jobs in Long Beach, arranged on request.",
            path: PATH,
            serviceType: "Yoga and stretching class",
            audience: "Longshore, warehouse, driving and trade workers",
          }),
          faqPageSchema(faqs),
        ]}
      />

      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach harbor area</div>
            <h1>
              Yoga for <em>dockworkers</em> and physical jobs
            </h1>
            <p className="hero-sub">
              Think of it as an hour of stretching with someone counting. It would be for people who
              lift, climb, pull and drive all shift. You wouldn&apos;t need experience, special
              clothes or a mat. No class is on the calendar yet, so tell us when you&apos;re off and
              we&apos;ll see if we can fill one.
            </p>
            <div className="hero-actions">
              <a href="#ask" className="btn-primary">Tell us your shift</a>
              <a href="#stretches" className="btn-secondary">Try six stretches</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-image-placeholder has-photo">
              <img
                src="/images/beach-yoga-class-long-beach.jpg"
                alt="Yoga class stretching on the sand in Long Beach, with ships and port cranes behind them"
                width={960}
                height={1200}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="local-answers">
          <div className="section-header">
            <h2>What would the class work on?</h2>
            <p>The jobs, and where they tend to land.</p>
          </div>
          <table className="plain-table">
            <thead>
              <tr><th scope="col">The job</th><th scope="col">What we&apos;d stretch</th></tr>
            </thead>
            <tbody>
              {work.map((w) => (
                <tr key={w.task}><td>{w.task}</td><td>{w.focus}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="plain-note">
            The tasks come from the UK safety regulator&apos;s list of{" "}
            <a href={HSE} target="_blank" rel="noopener noreferrer">dock work linked to strains</a>.
            The stretches are our own plan.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="stretches">
        <div className="local-answers">
          <div className="section-header">
            <h2>Six stretches for after a shift</h2>
            <p>Five in the parking lot, one at home. Ease off if anything pinches.</p>
          </div>
          <ol className="step-list">
            {stretches.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="local-answers">
          <div className="section-header"><h2>Straight answers</h2></div>
          <article>
            <h3>Does stretching prevent injuries on the job?</h3>
            <p>
              Nobody has shown that it does. A{" "}
              <a href={REVIEW} target="_blank" rel="noopener noreferrer">2023 review</a> found only
              three studies of warm-ups at work, and no evidence that they prevented muscle and joint
              problems. So we won&apos;t sell it that way. Come because it feels good to move slowly
              after a day of moving fast.
            </p>
          </article>
          <article>
            <h3>What time would it be?</h3>
            <p>
              That depends on who asks. Terminals at Long Beach and Los Angeles announced a first
              shift of 8 a.m. to 5 p.m. and a second of 6 p.m. to 3 a.m. (
              <a href={SHIFTS} target="_blank" rel="noopener noreferrer">2021 notice</a>). An early
              evening class would suit one, and a late morning class the other.
            </p>
          </article>
          {faqs.map((f) => (
            <article key={f.question}>
              <h3>{f.question}</h3>
              <p>{f.answer}</p>
            </article>
          ))}
          <p className="plain-note">
            Bad back already? Read about{" "}
            <Link href="/blog/2026-05-30-yoga-therapy-low-back-pain-long-beach">
              yoga therapy for low back pain in Long Beach
            </Link>
            . Want something free today? Try{" "}
            <Link href="/events/free">free classes in Long Beach</Link>. Employers can look at{" "}
            <Link href="/workplace-yoga">workplace yoga</Link>.
          </p>
        </div>
      </section>

      <section className="section section-alt" id="ask">
        <div className="section-inner">
          <div className="section-header">
            <h2>Want this class?</h2>
            <p>Tell us your shift, your part of town and whether you&apos;d bring anyone.</p>
          </div>
          <div className="lead-panel">
            <LeadForm
              source="dockworkers"
              idPrefix="dock"
              submitLabel="Count me in"
              showInterest={false}
              messageLabel="Your shift, part of town and how many people"
              messagePlaceholder="For example: second shift, west side, three of us"
            />
          </div>
        </div>
      </section>
    </>
  );
}
