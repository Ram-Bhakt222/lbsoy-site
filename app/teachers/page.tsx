import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { teacherList } from "@/lib/teachers";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Find a Yoga Teacher in Long Beach",
  description:
    "Compare Long Beach yoga teachers by specialty and experience. Meet local instructors and graduates, and ask about classes or individual sessions.",
  path: "/teachers",
  keywords: [
    "yoga teachers long beach",
    "yoga therapists long beach",
    "yoga instructor long beach",
    "lbsoy graduates",
    "long beach yoga directory",
    "yoga teacher near me long beach",
  ],
});

export default function TeachersDirectoryPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Teachers", path: "/teachers" },
  ]);

  const collection = itemListSchema({
    name: "Yoga Teachers at Long Beach School of Yoga",
    description:
      "Directory of yoga teachers connected to Long Beach School of Yoga — including LBSOY graduates and partnered local Long Beach teachers.",
    path: "/teachers",
    itemType: "Person",
    items: teacherList.map((t) => ({
      url: `/teachers/${t.slug}`,
      name: t.name,
      description: t.tagline,
    })),
  });

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">Long Beach, California</div>
            <h1>
              Yoga <em>Teachers</em> in Long Beach
            </h1>
            <p className="hero-sub">
              Compare local instructors and school graduates by specialty. Open a profile to learn how they teach, then check availability and fees directly.
            </p>
            <div className="hero-actions">
              <Link href="/free-consultation" className="btn-primary">
                Not sure where to start? Talk to us
              </Link>
              <Link href="/events" className="btn-secondary">
                See upcoming classes
              </Link>
            </div>
          </div>
          <aside className="local-guide">
            <small>Teacher directory</small>
            <h2>What would you like to try?</h2>
            {teacherList.map(t => (
              <Link href={`/teachers/${t.slug}`} key={t.slug}>
                {t.name} · {t.specialties.slice(0, 2).join(" · ")}
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">Directory</span>
            <h2>Find a teacher in Long Beach</h2>
            <p>
              Every teacher below is either an LBSOY graduate, a partnered Long Beach
              instructor, or a member of our extended teaching team. Click any card
              to read their full bio, credentials, and how to reach them.
            </p>
          </div>
          <div className="services-grid">
            {teacherList.map((t) => (
              <Link
                key={t.slug}
                href={`/teachers/${t.slug}`}
                className="service-card"
                style={{ textDecoration: "none", display: "block" }}
              >
                <div className="service-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3>{t.name}</h3>
                <p style={{ fontSize: "0.95rem", opacity: 0.85 }}>
                  <strong>{t.jobTitle}</strong>
                  <br />
                  {t.tagline}
                </p>
                <div
                  style={{
                    marginTop: 12,
                    display: "flex",
                    gap: 6,
                    flexWrap: "wrap",
                  }}
                >
                  {t.lbsoyGraduate ? (
                    <span className="credential" style={{ fontSize: "0.75rem" }}>
                      LBSOY Graduate
                      {t.graduatedYear ? ` ${t.graduatedYear}` : ""}
                    </span>
                  ) : null}
                  {t.credentials.slice(0, 2).map((c) => (
                    <span
                      key={c}
                      className="credential"
                      style={{ fontSize: "0.75rem" }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <span
                  className="service-link"
                  style={{ marginTop: 16, display: "inline-flex" }}
                >
                  View profile
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="graduates">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-label">For teachers</span>
            <h2>Reconnect with the school</h2>
            <p>
              Graduates, would you enjoy a casual meetup, a retreat or a teaching opportunity? Tell us what interests you. Local teachers can also request a directory profile. Include your preferred public name, specialties and how students can contact you.
            </p>
          </div>
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <a href={`mailto:${siteConfig.contact.email}?subject=Long%20Beach%20graduate%20and%20teacher%20community`} className="btn-primary">
              Email the school
            </a>
          </div>
        </div>
      </section>

      <JsonLd data={collection} />
      <JsonLd data={breadcrumb} />
    </>
  );
}
