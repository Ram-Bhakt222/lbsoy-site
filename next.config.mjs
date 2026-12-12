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
      { source: "/200-hour-yoga-teacher-training", destination: "/about", permanent: true },

      // Plural/singular normalization
      { source: "/blogs", destination: "/blog", permanent: true },
      { source: "/posts", destination: "/blog", permanent: true },

      // Path cleanup
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },

      // Programs consolidated
      { source: "/kids-yoga", destination: "/school-yoga", permanent: true },
      { source: "/workplace-wellness", destination: "/workplace-yoga", permanent: true },

      // Teacher marketplace consolidates the legacy "graduates" concept.
      { source: "/graduates", destination: "/teachers", permanent: true },
      { source: "/instructors", destination: "/teachers", permanent: true },
      { source: "/find-a-teacher", destination: "/teachers", permanent: true },

      // Events: catch the live-site /upcoming-event/ pattern.
      { source: "/upcoming-event/:slug*", destination: "/events/:slug*", permanent: true },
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

      // PHP framework ghost URLs from the old build.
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
