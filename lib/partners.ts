/**
 * Partner organizations shown on /partners and in the home page strip.
 *
 * Rules (see docs/PARTNERS.md):
 * - Only list an organization Ram has confirmed as a partner.
 * - `show: false` keeps an entry in the file but off the site.
 * - Leave out `logo` to show the name as text (used for government seals).
 * - `url` is optional. Only add one you have checked.
 * - Logos are trademarks of their owners and are shown to identify partners.
 */

export type PartnerCategory = "education" | "health" | "community" | "hospitality";

export interface Partner {
  slug: string;
  name: string;
  category: PartnerCategory;
  /** Site-relative path to a trimmed, web-sized logo. */
  logo?: string;
  width?: number;
  height?: number;
  /** Optional link to the partner's own site. */
  url?: string;
  /** Appears in the home page strip. */
  featured?: boolean;
  /** Set false to hide without deleting. */
  show?: boolean;
}

export const PARTNER_CATEGORY_LABELS: Record<PartnerCategory, string> = {
  education: "Universities, schools and lifelong learning",
  health: "Health and wellness organizations",
  community: "Community, culture and philanthropy",
  hospitality: "Hotels and hospitality",
};

export const PARTNER_CATEGORY_ORDER: PartnerCategory[] = [
  "education",
  "health",
  "community",
  "hospitality",
];

export const partners: Partner[] = [
  {
    slug: "california-state-university-long-beach",
    name: "California State University, Long Beach",
    category: "education",
    logo: "/images/partners/california-state-university-long-beach.webp",
    width: 420,
    height: 397,
    featured: true,
  },
  {
    slug: "california-state-university-dominguez-hills",
    name: "California State University, Dominguez Hills",
    category: "education",
    logo: "/images/partners/california-state-university-dominguez-hills.webp",
    width: 284,
    height: 284,
    featured: true,
  },
  {
    slug: "southern-california-university-of-health-sciences",
    name: "Southern California University of Health Sciences",
    category: "education",
    logo: "/images/partners/southern-california-university-of-health-sciences.webp",
    width: 300,
    height: 300,
    featured: true,
  },
  {
    slug: "osher-lifelong-learning-institute",
    name: "Osher Lifelong Learning Institute",
    category: "education",
    logo: "/images/partners/osher-lifelong-learning-institute.webp",
    width: 157,
    height: 177,
  },
  {
    slug: "ernest-mcbride-high-school",
    name: "Ernest McBride High School",
    category: "education",
    logo: "/images/partners/ernest-mcbride-high-school.webp",
    width: 256,
    height: 226,
  },
  {
    slug: "bixby-elementary",
    name: "Bixby Elementary",
    category: "education",
    logo: "/images/partners/bixby-elementary.webp",
    width: 410,
    height: 420,
  },
  {
    slug: "california-psychological-association",
    name: "California Psychological Association",
    category: "health",
    logo: "/images/partners/california-psychological-association.webp",
    width: 321,
    height: 120,
  },
  {
    slug: "long-beach-alliance-for-children-with-asthma",
    name: "Long Beach Alliance for Children with Asthma",
    category: "health",
    logo: "/images/partners/long-beach-alliance-for-children-with-asthma.webp",
    width: 420,
    height: 299,
  },
  {
    slug: "la-county-public-health-nurses",
    name: "Los Angeles County Public Health Nurses",
    category: "health",
  },
  {
    slug: "sacred-roots-holistic-healing",
    name: "Sacred Roots Holistic Healing",
    category: "health",
    logo: "/images/partners/sacred-roots-holistic-healing.webp",
    width: 220,
    height: 229,
  },
  {
    slug: "the-california-endowment",
    name: "The California Endowment",
    category: "community",
    logo: "/images/partners/the-california-endowment.webp",
    width: 398,
    height: 220,
    featured: true,
  },
  {
    slug: "building-healthy-communities-long-beach",
    name: "Building Healthy Communities Long Beach",
    category: "community",
    logo: "/images/partners/building-healthy-communities-long-beach.webp",
    width: 212,
    height: 209,
    featured: true,
  },
  {
    slug: "long-beach-public-library-foundation",
    name: "Long Beach Public Library Foundation",
    category: "community",
    logo: "/images/partners/long-beach-public-library-foundation.webp",
    width: 285,
    height: 285,
    featured: true,
  },
  {
    slug: "water-replenishment-district",
    name: "Water Replenishment District of Southern California",
    category: "community",
    logo: "/images/partners/water-replenishment-district.webp",
    width: 420,
    height: 132,
    featured: true,
  },
  {
    slug: "vedic-friends-association",
    name: "Vedic Friends Association",
    category: "community",
    logo: "/images/partners/vedic-friends-association.webp",
    width: 341,
    height: 335,
  },
  {
    slug: "hss-irvine",
    name: "Hindu Swayamsevak Sangh (HSS) Irvine",
    category: "community",
    logo: "/images/partners/hss-irvine.webp",
    width: 420,
    height: 408,
  },
  {
    slug: "westin-hotels-resorts",
    name: "Westin Hotels & Resorts",
    category: "hospitality",
    logo: "/images/partners/westin-hotels-resorts.webp",
    width: 374,
    height: 356,
    featured: true,
  },
  {
    slug: "hyatt",
    name: "Hyatt",
    category: "hospitality",
    logo: "/images/partners/hyatt.webp",
    width: 420,
    height: 108,
    show: false,
  },
];

export function visiblePartners(): Partner[] {
  return partners.filter((p) => p.show !== false);
}

export function featuredPartners(): Partner[] {
  return visiblePartners().filter((p) => p.featured && p.logo);
}

export function partnersByCategory(): { category: PartnerCategory; label: string; items: Partner[] }[] {
  const list = visiblePartners();
  return PARTNER_CATEGORY_ORDER.map((category) => ({
    category,
    label: PARTNER_CATEGORY_LABELS[category],
    items: list.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);
}
