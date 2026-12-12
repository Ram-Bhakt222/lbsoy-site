import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { PartnerCard } from "@/components/PartnerLogos";
import { buildMetadata, breadcrumbSchema, faqPageSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { partnersByCategory, visiblePartners, featuredPartners } from "@/lib/partners";

export const metadata: Metadata = buildMetadata({
  title: "Our Long Beach and SoCal Partners",
  description:
    "Universities, schools, health organizations, community groups and hotels that partner with Long Beach School of Yoga, founded in 2012 by Ram Bhakt.",
  path: "/partners",
  keywords: [
    "long beach yoga partners",
    "yoga community partners long beach",
    "yoga school partners southern california",
    "lbsoy partners",
  ],
});

const programs = [
  {
    title: "Schools",
    href: "/school-yoga",
    text: "Yoga and mindfulness programs for students and teachers.",
  },
  {
    title: "Workplaces",
    href: "/corporate-wellness",
    text: "Yoga and breathwork sessions for teams.",
  },
  {
    title: "Hotels and hospitality",
    href: "/hotel-wellness",
    text: "Yoga experiences for guests and staff.",
  },
  {
    title: "Senior communities",
    href: "/senior-wellness",
    text: "Gentle and chair-based classes for older adults.",
  },
];

export default function PartnersPage() {
  const groups = partnersByCategory();
  const all = visiblePartners();
  const names = all.map((p) => p.name);
  const lead = featuredPartners()
    .slice(0, 5)
    .map((p) => p.name);

  const faqs = [
    {
      question: "Who does Long Beach School of Yoga partner with?",
      answer: `The school partners with universities and schools, health organizations, community and cultural groups, and hotels across Long Beach and Southern California. Partners listed on this page include ${names.join("; ")}.`,
    },
    {
      question: "How can my organization partner with the school?",
      answer: `Email ${siteConfig.contact.email} with your organization, the people you serve and what you have in mind. The school offers programs for schools, workplaces, hotels and senior communities, and lists local classes and events on its calendar.`,
    },
    {
      question: "Does a logo on this page mean an organization endorses the school?",
      answer:
        "Logos identify organizations the school partners with. They belong to their owners and are shown to name the partner, not to imply that a partner endorses a particular class or teacher.",
    },
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach, California</div>
            <h1>
              Our partners in Long Beach and <em>Southern California</em>
            </h1>
            <p className="hero-sub">
              Long Beach School of Yoga, founded by Ram Bhakt in 2012, partners with
              universities, schools, health organizations, community groups and hotels
              across the region.
            </p>
            <div className="hero-actions">
              <a href={`mailto:${siteConfig.contact.email}`} className="btn-primary">
                Partner with us
              </a>
              <Link href="/events" className="btn-secondary">
                See classes &amp; events
              </Link>
            </div>
          </div>
          <div className="hero-logo">
            <img
              src="/images/lbsoy-logo.png"
              alt="Long Beach School of Yoga logo: a seated figure with a red heart"
              width={512}
              height={512}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <p className="ev-answer">
            <strong>Who are Long Beach School of Yoga&apos;s partners?</strong> The school
            partners with {all.length} organizations across Long Beach and Southern
            California, including {lead.join(", ")}.
          </p>
        </div>
      </section>

      {groups.map((g, i) => (
        <section
          key={g.category}
          className={i % 2 === 0 ? "section" : "section section-alt"}
          id={g.category}
        >
          <div className="section-inner">
            <div className="section-header">
              <span className="section-label">Partners</span>
              <h2>{g.label}</h2>
            </div>
            <ul className="partner-grid">
              {g.items.map((p) => (
                <PartnerCard key={p.slug} partner={p} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Work with the school</span>
            <h2>Programs for organizations</h2>
            <p>
              Not sure where your organization fits? Start with the program closest to
              your community, then email the school.
            </p>
          </div>
          <div
            className="services-grid"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))" }}
          >
            {programs.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="service-card"
                style={{ textDecoration: "none", display: "block" }}
              >
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="service-link">See the program →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="faq">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Questions</span>
            <h2>Partnering with Long Beach School of Yoga</h2>
          </div>
          <div className="ev-faq">
            {faqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="partner-note">
            Logos are trademarks of their owners.
          </p>
        </div>
      </section>

      <JsonLd data={faqPageSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Partners", path: "/partners" },
        ])}
      />
    </>
  );
}
