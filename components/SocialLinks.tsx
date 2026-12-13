import { siteConfig } from "@/lib/site";

/**
 * Where to find LBSOY off-site: Google reviews plus the school's social
 * channels. All URLs come from lib/site.ts so they stay in one place.
 */
export const socialLinks = [
  { label: "Google Reviews", href: siteConfig.google.reviewsUrl },
  { label: "YouTube", href: siteConfig.social.youtube },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "Facebook Group", href: siteConfig.social.facebookGroup },
] as const;

export default function SocialLinks({ label = "Find us online" }: { label?: string }) {
  return (
    <nav className="social-links" aria-label={label}>
      <span className="social-links-label">{label}</span>
      {socialLinks.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label} &#8599;
        </a>
      ))}
    </nav>
  );
}
