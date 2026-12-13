import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";
import remarkGfm from "remark-gfm";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string; // ISO
  lastUpdated?: string; // ISO — set on living-guide refreshes; feeds dateModified in JSON-LD
  tag?: string;
  author?: string;
  coverImage?: string;
  keywords?: string[];
  city?: string; // e.g. "Long Beach"
  draft?: boolean;
  // Optional FAQ block — rendered as FAQPage JSON-LD on the post page.
  faq?: { question: string; answer: string }[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  html: string;
  readingMinutes: number;
  /** h2/h3 headings in order, for the table of contents. */
  toc: TocItem[];
}

function decodeEntities(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * A few older posts were pasted in as a whole old-site page (header, byline, related posts, CTA)
 * with indented HTML, which markdown shows as code. Keep only the article body, and strip the
 * indentation so it renders as HTML. The page template supplies the header, bio and CTA.
 */
function unwrapLegacyHtml(content: string): string {
  const open = content.match(/<section class="blog-content">/);
  if (!open || open.index === undefined) return content;
  const start = open.index + open[0].length;
  let depth = 1;
  const tag = /<(\/?)section\b[^>]*>/g;
  tag.lastIndex = start;
  let m: RegExpExecArray | null;
  let end = -1;
  while ((m = tag.exec(content))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) {
      end = m.index;
      break;
    }
  }
  if (end < 0) return content;
  return content
    .slice(start, end)
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .trim();
}

/** Adds an id to every h2/h3 so they can be linked, and returns the list for a table of contents. */
function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const seen = new Map<string, number>();
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, lvl: string, inner: string) => {
    const text = decodeEntities(inner.replace(/<[^>]+>/g, "")).trim();
    let id = slugifyHeading(text) || "section";
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n > 0) id = `${id}-${n + 1}`;
    toc.push({ id, text, level: Number(lvl) as 2 | 3 });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: out, toc };
}

function ensureDir() {
  if (!fs.existsSync(POSTS_DIR)) fs.mkdirSync(POSTS_DIR, { recursive: true });
}

/**
 * Returns a cover image path only if it will actually load: remote URLs pass
 * through, site-relative paths must exist under /public. Many generated posts
 * point at hero images that were never committed, so this keeps broken
 * <img> tags and 404 share images off the page.
 */
export function existingImage(src?: string): string | undefined {
  if (!src) return undefined;
  if (/^https?:\/\//.test(src)) return src;
  const file = path.join(process.cwd(), "public", decodeURIComponent(src.split("?")[0]));
  return fs.existsSync(file) ? src : undefined;
}

export function getAllPostSlugs(): string[] {
  ensureDir();
  return fs
    .readdirSync(POSTS_DIR)
    // Skip internal files (_drafts-log.md, _archive/) — never publish them.
    .filter((f) => !f.startsWith("_"))
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"))
    .map((f) => f.replace(/\.(md|mdx)$/, ""));
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  ensureDir();
  if (slug.startsWith("_")) return null; // internal files are never published
  const mdPath = path.join(POSTS_DIR, `${slug}.md`);
  const mdxPath = path.join(POSTS_DIR, `${slug}.mdx`);
  const filePath = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content: rawContent } = matter(raw);
  const content = unwrapLegacyHtml(rawContent);

  const processed = await remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).process(content);
  const { html, toc } = addHeadingIds(processed.toString());
  const words = content.split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.round(words / 220));

  return {
    slug,
    frontmatter: data as PostFrontmatter,
    html,
    readingMinutes,
    toc,
  };
}

export async function getAllPostsMeta(): Promise<(PostFrontmatter & { slug: string; readingMinutes: number })[]> {
  ensureDir();
  const slugs = getAllPostSlugs();
  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const post = await getPostBySlug(slug);
      if (!post) return null;
      return { slug, readingMinutes: post.readingMinutes, ...post.frontmatter };
    })
  );
  return posts
    .filter((p): p is PostFrontmatter & { slug: string; readingMinutes: number } => Boolean(p) && !p!.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Related posts for internal linking — scores by shared tag (strong signal)
 * then keyword overlap (weak signal). Keeps every post 2 clicks from the
 * rest of its topical cluster, which is the core of the local-SEO
 * internal-linking strategy.
 */
export async function getRelatedPosts(
  slug: string,
  limit = 3
): Promise<(PostFrontmatter & { slug: string; readingMinutes: number })[]> {
  const current = await getPostBySlug(slug);
  if (!current) return [];
  const all = (await getAllPostsMeta()).filter((p) => p.slug !== slug);
  const currentKeywords = new Set(
    (current.frontmatter.keywords ?? []).map((k) => k.toLowerCase())
  );

  const scored = all.map((p) => {
    let score = 0;
    if (p.tag && current.frontmatter.tag && p.tag === current.frontmatter.tag) score += 5;
    for (const k of p.keywords ?? []) {
      if (currentKeywords.has(k.toLowerCase())) score += 1;
    }
    return { post: p, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1))
    .slice(0, limit)
    .map((s) => s.post)
    // Fallback: if nothing shares a tag/keyword, link the newest posts anyway.
    .concat(scored.every((s) => s.score === 0) ? all.slice(0, limit) : [])
    .slice(0, limit);
}
