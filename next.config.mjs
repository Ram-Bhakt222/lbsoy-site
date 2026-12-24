/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Image domains (add Supabase or CDN hosts here if needed later).
  images: {
    remotePatterns: [],
  },

  // Redirects from the old WordPress/HostGator URL structure.
  // Preserves SEO equity for any pages that were previously indexed.
  async redirects() {
    return [
      // Legacy WordPress paths -> new routes
      { source: "/yoga-teacher-training", destination: "/about", permanent: true },
      { source: "/ytt", destination: "/about", permanent: true },
      // Old-site URL still linked from the YouTube channel description.
      { source: "/teacher-training", destination: "/about", permanent: true },
      { source: "/training", destination: "/about", permanent: true },
      { source: "/200-hour-yoga-teacher-training", destination: "/about", permanent: true },

      // Plural/singular normalization
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/posts", destination: "/blog", permanent: true },

      // Path cleanup
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/faqs", destination: "/contact#faqs", permanent: false },

      // Programs consolidated
      { source: "/kids-yoga", destination: "/school-yoga", permanent: true },
      { source: "/workplace-wellness", destination: "/workplace-yoga", permanent: true },

      // Teacher marketplace consolidates the legacy "graduates" concept.
      { source: "/graduates", destination: "/teachers", permanent: true },
      { source: "/instructors", destination: "/teachers", permanent: true },
      { source: "/find-a-teacher", destination: "/teachers", permanent: true },

      // Events: the old site's two event pages are past events with no new page, so they go to the calendar.
      { source: "/upcoming-event/:path*", destination: "/events", permanent: true },
      { source: "/calendar", destination: "/events", permanent: true },

      // LA28 / Olympics
      { source: "/la28", destination: "/yoga-near-long-beach-convention-center", permanent: false },
      { source: "/olympics", destination: "/yoga-near-long-beach-convention-center", permanent: false },

      // ---- Live PHP site (pre-cutover) URL map — added 2026-07-04 ----
      // Blog hub: the PHP site calls it "Insights".
      { source: "/insights", destination: "/blog", permanent: true },
      { source: "/insights/:path*", destination: "/blog", permanent: true },

      // Legacy posts were ported to /blog/<same-slug> on 2026-12-12 (content/blog, tag "From the Archive").
      { source: "/post/:slug", destination: "/blog/:slug", permanent: true },

      // Anything deeper under /post/ → blog index.
      { source: "/post/:path*", destination: "/blog", permanent: true },

      // Live PHP site uploads (post covers were copied to /legacy/posts).
      { source: "/uploads/posts/:file", destination: "/legacy/posts/:file", permanent: true },

      // The old site was also indexed under /public/... duplicates: send each to its real page first.
      { source: "/public/post/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/public/insights", destination: "/blog", permanent: true },
      { source: "/public/about", destination: "/about", permanent: true },
      { source: "/public/contact", destination: "/contact", permanent: true },
      { source: "/public/services", destination: "/services", permanent: true },
      { source: "/public/teacher-training", destination: "/about", permanent: true },
      { source: "/public/upcoming-event/:path*", destination: "/events", permanent: true },
      // Anything else under /public goes home.
      { source: "/public/:path*", destination: "/", permanent: true },
    ];
  },

  // Security + SEO headers.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
