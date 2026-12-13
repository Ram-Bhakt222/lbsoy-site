import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata, itemListSchema, breadcrumbSchema } from "@/lib/seo";
import { getAllPostsMeta } from "@/lib/posts";
import JsonLd from "@/components/JsonLd";

const HUB_SLUG = "things-to-do-healthy-long-beach";

export const metadata: Metadata = buildMetadata({
  title: "Long Beach Wellness Blog — Events, Yoga Therapy, Corporate Wellness",
  description:
    "Weekly updates on Long Beach wellness events, yoga therapy insights, and corporate wellness strategies for local companies.",
  path: "/blog",
  keywords: [
    "long beach wellness blog",
    "long beach yoga blog",
    "long beach events",
    "long beach wellness events",
    "yoga therapy blog",
  ],
});

export default async function BlogIndex() {
  const posts = await getAllPostsMeta();
  const hub = posts.find((p) => p.slug === HUB_SLUG);
  const rest = posts.filter((p) => p.slug !== HUB_SLUG);

  const collection = itemListSchema({
    name: "Long Beach Wellness Blog",
    description:
      "Long Beach wellness events, yoga therapy insights, neighborhood guides, and healthy-living directories.",
    path: "/blog",
    itemType: "Article",
    items: posts.map((p) => ({
      url: `/blog/${p.slug}`,
      name: p.title,
      description: p.description,
    })),
  });
  const breadcrumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]);

  return (
    <>
      <JsonLd data={[collection, breadcrumbs]} />

      <header className="page-header">
        <span className="section-label">Long Beach Wellness Blog</span>
        <h1>Wellness Insights from Long Beach</h1>
        <p className="page-sub">
          Weekly writing on Long Beach events, yoga therapy for real health
          conditions, and corporate wellness programs for local businesses.
        </p>
      </header>

      {hub && (
        <section className="section">
          <div className="section-inner">
            <article className="blog-card" style={{ borderLeft: "4px solid var(--accent, #1AA3DC)" }}>
              <div className="blog-card-body">
                <div className="blog-card-tag">Living Guide · Updated every few days</div>
                <h2 style={{ marginTop: 8 }}>
                  <Link href={`/blog/${hub.slug}`}>{hub.title}</Link>
                </h2>
                <p>{hub.description}</p>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-inner">
          {rest.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--text-secondary)" }}>
              No posts yet — first weekly post drops soon.
            </p>
          ) : (
            <div className="blog-grid">
              {rest.map((p) => (
                <article key={p.slug} className="blog-card">
                  <div className="blog-card-image">
                    <span>{p.tag ?? "Long Beach Wellness"}</span>
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-card-tag">{p.tag ?? "Wellness"}</div>
                    <h3>
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p>{p.description}</p>
                    <p style={{ fontSize: 13, color: "var(--text-light)", marginTop: 12 }}>
                      {new Date(p.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}{" "}
                      · {p.readingMinutes} min read
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
