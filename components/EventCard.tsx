import Link from "next/link";
import {
  CATEGORY_LABELS,
  HOST_LABELS,
  eventPlace,
  formatEventDate,
  hostTypeOf,
  priceText,
  type LbsoyEvent,
} from "@/lib/events";

export default function EventCard({ e }: { e: LbsoyEvent }) {
  return (
    <Link
      href={`/events/${e.slug}`}
      className="service-card"
      style={{ textDecoration: "none", display: "block" }}
    >
      <span className="ev-badge">{CATEGORY_LABELS[e.category]}</span>
      <h3 style={{ marginTop: 10 }}>{e.title}</h3>
      <p style={{ fontSize: "0.875rem", fontWeight: 500, margin: "8px 0 4px" }}>
        {formatEventDate(e.startDate)}
        {e.recurrence ? ` · ${e.recurrence}` : ""}
      </p>
      <p style={{ fontSize: "0.85rem", opacity: 0.75, margin: "0 0 12px" }}>
        {eventPlace(e)}
      </p>
      <p style={{ fontSize: "0.95rem" }}>{e.summary}</p>
      <div className="ev-meta">
        <span className="credential" style={{ fontSize: "0.75rem" }}>
          {priceText(e)}
        </span>
        <span>
          {e.teacherName
            ? `with ${e.teacherName}`
            : e.organizerName
              ? `by ${e.organizerName}`
              : HOST_LABELS[hostTypeOf(e)]}
        </span>
      </div>
    </Link>
  );
}
