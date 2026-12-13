import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, breadcrumbSchema, articleSchema, faqPageSchema } from "@/lib/seo";
import { existingImage, getAllPostSlugs, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import MailingListSignup from "@/components/MailingListSignup";
import PostToc from "@/components/PostToc";
import TocFab from "@/components/TocFab";

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${slug}`,
    keywords: post.frontmatter.keywords,
    image: existingImage(post.frontmatter.coverImage),
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(slug, 3);
  const cover = existingImage(post.frontmatter.coverImage);

  const schemas: Record<string, unknown>[] = [
    articleSchema({
      headline: post.frontmatter.title,
      description: post.frontmatter.description,
      path: `/blog/${slug}`,
      datePublished: post.frontmatter.date,
      dateModified: post.frontmatter.lastUpdated ?? post.frontmatter.date,
      image: cover,
      authorName: post.frontmatter.author,
      keywords: post.frontmatter.keywords,
      city: post.frontmatter.city,
      articleSection: post.frontmatter.tag,
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.frontmatter.title, path: `/blog/${slug}` },
    ]),
  ];
  if (post.frontmatter.faq?.length) {
    schemas.push(faqPageSchema(post.frontmatter.faq));
  }

  // Long guides get a contents list and a floating "back to contents" button.
  const showToc = post.toc.filter((t) => t.level === 2).length >= 4;

  const isYogaTherapyPost = (post.frontmatter.tag ?? "").toLowerCase().includes("yoga therapy");

  return (
    <>
      <JsonLd data={schemas} />

      <header className="page-header">
        <span className="section-label">{post.frontmatter.tag ?? "Long Beach Wellness"}</span>
        <h1>{post.frontmatter.title}</h1>
        <p className="page-sub">{post.frontmatter.description}</p>
        <p style={{ color: "var(--text-light)", fontSize: 14, marginTop: 12 }}>
          {new Date(post.frontmatter.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {post.frontmatter.lastUpdated && post.frontmatter.lastUpdated !== post.frontmatter.date && (
            <>
              {" "}
              · Updated{" "}
              {new Date(post.frontmatter.lastUpdated).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </>
          )}{" "}
          · {post.readingMinutes} min read
        </p>
      </header>

      {cover && (
        <figure className="post-cover">
          <img src={cover} alt={post.frontmatter.title} loading="eager" decoding="async" />
        </figure>
      )}

      <section className="section">
        {showToc && <PostToc items={post.toc} />}
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </section>
      {showToc && <TocFab />}

      {post.frontmatter.faq && post.frontmatter.faq.length > 0 && (
        <section className="section">
          <div className="section-inner">
            <h2>Frequently Asked Questions</h2>
            {post.frontmatter.faq.map((f) => (
              <details key={f.question} style={{ marginTop: 16 }}>
                <summary style={{ fontWeight: 600, cursor: "pointer" }}>{f.question}</summary>
                <p style={{ marginTop: 8 }}>{f.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Local-first conversion path: LBSOY's own funnel before the MYN corporate CTA. */}
      <section className="cta-banner">
        {isYogaTherapyPost ? (
          <>
            <h2>Wondering if yoga therapy is right for you?</h2>
            <p>
              Long Beach School of Yoga offers a free consultation to talk through your condition,
              goals, and whether one-on-one yoga therapy is a fit — no commitment.
            </p>
            <Link href="/free-consultation" className="btn-white">
              Book a Free Consultation
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </>
        ) : (
          <>
            <h2>Looking for a wellness program in Long Beach?</h2>
            <p>
              Long Beach School of Yoga offers{" "}
              <Link href="/yoga-therapy" style={{ color: "white", textDecoration: "underline" }}>
                yoga therapy
              </Link>{" "}
              and partners with{" "}
              <a href={siteConfig.mynUrl} style={{ color: "white", textDecoration: "underline" }}>
                My Yoga Network
              </a>{" "}
              to bring corporate wellness and hotel guest programming to Long Beach businesses.
            </p>
            <a
              href={`${siteConfig.mynUrl}/corporate-wellness-programs`}
              className="btn-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a Proposal
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </>
        )}
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="section-inner">
            <h2 style={{ marginBottom: 24 }}>Keep Reading</h2>
            <div className="blog-grid">
              {related.map((p) => (
                <article key={p.slug} className="blog-card">
                  <div className="blog-card-body">
                    <div className="blog-card-tag">{p.tag ?? "Wellness"}</div>
                    <h3>
                      <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                    </h3>
                    <p>{p.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="ml-signup-section">
          <MailingListSignup
            variant="light"
            source={`blog:${slug}`}
            heading="Get the Long Beach healthy-living guide"
            blurb="New spots, local events, and wellness tips for Long Beach — straight to your inbox every couple of weeks. No spam."
          />
        </div>
      </section>

      <section className="section section-alt">
        <div className="section-inner" style={{ textAlign: "center" }}>
          <Link href="/blog" className="btn-secondary">
            ← Back to the Blog
          </Link>
        </div>
      </section>
    </>
  );
}
