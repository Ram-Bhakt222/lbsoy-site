import Link from "next/link";
import { featuredPartners, type Partner } from "@/lib/partners";

/** One partner in the full grid on /partners. */
export function PartnerCard({ partner: p }: { partner: Partner }) {
  const name = p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer">
      {p.name}
    </a>
  ) : (
    p.name
  );
  return (
    <li className="partner-card">
      {p.logo ? (
        <>
          <div className="partner-logo">
            <img
              src={p.logo}
              alt={`${p.name} logo`}
              width={p.width}
              height={p.height}
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="partner-name">{name}</span>
        </>
      ) : (
        <div className="partner-logo">
          <span className="partner-wordmark">{name}</span>
        </div>
      )}
    </li>
  );
}

/** Compact logo row for the home page. */
export function PartnerStrip() {
  const list = featuredPartners();
  if (list.length === 0) return null;
  return (
    <section className="section partner-strip" aria-labelledby="partner-strip-title">
      <div className="section-inner">
        <div className="section-header">
          <span className="section-label">Partners</span>
          <h2 id="partner-strip-title">Partners across Long Beach and Southern California</h2>
          <p>
            Universities, schools, health organizations, community groups and hotels
            partner with the school.
          </p>
        </div>
        <ul className="partner-strip-logos">
          {list.map((p) => (
            <li key={p.slug}>
              <img
                src={p.logo}
                alt={`${p.name} logo`}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
        <div style={{ textAlign: "center" }}>
          <Link href="/partners" className="btn-secondary">
            See all partners
          </Link>
        </div>
      </div>
    </section>
  );
}
