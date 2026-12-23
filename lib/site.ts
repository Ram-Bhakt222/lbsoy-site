/**
 * Central site config — edit this one file to update site-wide values.
 *
 * Editorial direction (2026-04-27):
 * - Long Beach as a whole; no neighborhood anchor.
 * - No street address published; serve-by-area only.
 * - Phone (562) 277-1269 is public (added 2026-12-12 at Ram's request).
 * - No physical location: sessions meet at parks, partner sites and client venues.
 * - Contact = email to longbeachschoolofyoga@gmail.com.
 * - Cal State Long Beach is past lineage, not present location.
 */

export const siteConfig = {
  name: "Long Beach School of Yoga",
  shortName: "LBSOY",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://longbeachschoolofyoga.com",
  mynUrl: process.env.NEXT_PUBLIC_MYN_URL ?? "https://myyoganetwork.com",
  // No public booking calendar — contact is email-first.
  ghlCalendarUrl: process.env.NEXT_PUBLIC_GHL_CALENDAR_URL ?? "",

  // Brand logo (transparent PNG, 512px). Colors are in docs/PARTNERS.md.
  logo: "/images/lbsoy-logo.png",

  description:
    "Founded in 2012 by Ram Bhakt, Long Beach School of Yoga connects people in Long Beach, California with local yoga teachers, community classes, workshops and senior yoga programs.",

  // Primary local-SEO signals — service-area, not address-anchored.
  locality: {
    city: "Long Beach",
    region: "CA",
    country: "US",
    // Service area covers the whole city of Long Beach plus close neighbors.
    serviceArea: [
      "Long Beach",
      "Signal Hill",
      "Seal Beach",
      "Lakewood",
      "Los Alamitos",
      "Carson",
      "Rossmoor",
    ],
  },

  contact: {
    // Single canonical email — every form on the site submits here.
    email: "longbeachschoolofyoga@gmail.com",
    phone: "(562) 277-1269",
    phoneE164: "+15622771269",
    // Service-area business pattern — no published street address.
    address: {
      addressLocality: "Long Beach",
      addressRegion: "CA",
      addressCountry: "US",
    },
  },

  social: {
    instagram: "https://www.instagram.com/lbsoy/",
    facebook: "https://www.facebook.com/longbeachschoolofyoga",
    // "Yoga in Long Beach" — public Facebook group run by LBSOY. Audience-proof signal for sameAs.
    facebookGroup: "https://www.facebook.com/groups/139813469923850",
    youtube: "https://www.youtube.com/@longbeachschoolofyoga",
    linkedin: "https://www.linkedin.com/in/longbeachschoolofyoga/",
  },

  // Google Business Profile, by place ID so links survive a name change.
  google: {
    placeId: "ChIJHUOjSEYx3YARwZL5uAEM8Q4",
    reviewsUrl: "https://search.google.com/local/reviews?placeid=ChIJHUOjSEYx3YARwZL5uAEM8Q4",
    mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJHUOjSEYx3YARwZL5uAEM8Q4",
  },

  // Founder + history — used in About page, Person JSON-LD, and llms.txt.
  founder: {
    name: "Ram Bhakt",
    credentials: ["E-RYT 500", "Registered Yoga Therapist"],
    foundedYear: 2012,
    // Past lineage. Not a current location.
    alumniOf: "California State University, Long Beach",
  },

  // Primary navigation items
  nav: [
    { label: "Classes & Events", href: "/events" },
    { label: "Find a Teacher", href: "/teachers" },
    { label: "Senior Yoga", href: "/senior-wellness" },
    { label: "Graduates", href: "/teachers#graduates" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ],

  // Footer link groups — keys map to the three Footer columns (Services / Company / Resources).
  footerLinks: {
    services: [
      { label: "School Programs", href: "/school-yoga" },
      { label: "Senior Yoga", href: "/senior-wellness" },
      { label: "Corporate Wellness", href: "/corporate-wellness" },
      { label: "Hotel & Hospitality Yoga", href: "/hotel-wellness" },
    ],
    company: [
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/contact#faqs" },
      { label: "Partners", href: "/partners" },
      { label: "Contact", href: "/contact" },
      { label: "My Yoga Network", href: "https://myyoganetwork.com" },
    ],
    resources: [
      { label: "About the School", href: "/about" },
      { label: "Graduates", href: "/teachers#graduates" },
      { label: "Online Courses", href: "/online-courses" },
      { label: "Teachers", href: "/teachers" },
      { label: "Events", href: "/events" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
