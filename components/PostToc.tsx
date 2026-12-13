import type { TocItem } from "@/lib/posts";

/** "In this guide" list at the top of a long post. Sub-headings fold into a details element. */
export default function PostToc({ items }: { items: TocItem[] }) {
  const groups: { head: TocItem; kids: TocItem[] }[] = [];
  for (const it of items) {
    if (it.level === 2 || groups.length === 0) groups.push({ head: it, kids: [] });
    else groups[groups.length - 1].kids.push(it);
  }
  return (
    <nav className="post-toc" id="contents" aria-label="Contents">
      <p className="post-toc-title">In this guide</p>
      <ol>
        {groups.map((g) => (
          <li key={g.head.id}>
            <a href={`#${g.head.id}`}>{g.head.text}</a>
            {g.kids.length > 0 && (
              <details>
                <summary>{g.kids.length} listings</summary>
                <ul>
                  {g.kids.map((k) => (
                    <li key={k.id}>
                      <a href={`#${k.id}`}>{k.text}</a>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
