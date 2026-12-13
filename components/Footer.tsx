import Link from "next/link";
import { siteConfig } from "@/lib/site";
import MailingListSignup from "@/components/MailingListSignup";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-newsletter-bar">
          <MailingListSignup />
        </div>
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-logo" aria-label="Long Beach School of Yoga home">
              <img src="/images/lbsoy-logo-160.png" alt="" width={64} height={64} />
            </Link>
            <div className="footer-brand">
              Long Beach <span>School of Yoga</span>
            </div>
            <p className="footer-desc">
              {siteConfig.description}
            </p>
            <p className="footer-address">
              {siteConfig.contact.address.addressLocality}, {siteConfig.contact.address.addressRegion}
              <br />
              {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>}
              <br />
              {siteConfig.contact.phone && (
                <>
                  <a href={`tel:${siteConfig.contact.phoneE164}`}>{siteConfig.contact.phone}</a>
                  <br />
                </>
              )}
              <a href={siteConfig.google.reviewsUrl} target="_blank" rel="noopener noreferrer">
                Read our Google reviews
              </a>
            </p>
            <div className="footer-social" style={{ marginTop: 16 }}>
              {siteConfig.social.instagram && (
                <a href={siteConfig.social.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
              )}
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} aria-label="Facebook page" target="_blank" rel="noopener noreferrer">Facebook</a>
              )}
              {siteConfig.social.facebookGroup && (
                <a
                  href={siteConfig.social.facebookGroup}
                  aria-label="Join the Yoga in Long Beach Facebook group"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Yoga in Long Beach (Facebook group)"
                >
                  Facebook Group
                </a>
              )}
              {siteConfig.social.youtube && (
                <a href={siteConfig.social.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer">YouTube</a>
              )}
              {siteConfig.social.linkedin && (
                <a href={siteConfig.social.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              )}
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            {siteConfig.footerLinks.services.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            {siteConfig.footerLinks.company.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            {siteConfig.footerLinks.resources.map((l) =>
              l.href.startsWith("http") ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>
              ) : (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              )
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Long Beach School of Yoga. All rights reserved.</span>
          <span>
            Part of the <a href={siteConfig.mynUrl} target="_blank" rel="noopener noreferrer">My Yoga Network</a>.
          </span>
        </div>
      </div>
    </footer>
  );
}
