"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORY_LABELS, EVENT_AREAS } from "@/lib/events";
import { siteConfig } from "@/lib/site";
import { track } from "@/lib/track";

type Status = "idle" | "loading" | "success" | "error";

const HOSTS = [
  { value: "graduate", label: "I'm an LBSOY graduate" },
  { value: "partner", label: "I'm a Long Beach yoga or wellness teacher" },
  { value: "community", label: "I organize a Long Beach wellness event" },
];

const SEND_ERROR = `We couldn't send that just now. Please email ${siteConfig.contact.email}.`;

/** Shrink a photo in the browser so it uploads quickly from a phone. */
async function shrinkPhoto(file: File): Promise<string> {
  const image = await createImageBitmap(file);
  let size = 1200;
  for (let quality = 0.82; ; quality -= 0.14) {
    const scale = Math.min(1, size / Math.max(image.width, image.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(image.width * scale);
    canvas.height = Math.round(image.height * scale);
    canvas.getContext("2d")!.drawImage(image, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL("image/jpeg", quality);
    if (url.length < 1_000_000 || quality < 0.5) return url;
    size -= 150;
  }
}

/**
 * EventSubmitForm: how graduates, instructors and local organizers list a class
 * or event. Posts to /api/events, which saves it for approval in /inbox.
 */
export default function EventSubmitForm() {
  const [weekly, setWeekly] = useState(false);
  const [online, setOnline] = useState(false);
  const [pricing, setPricing] = useState("Free");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const data = new FormData(e.currentTarget);
    const photo = data.get("photo") as File | null;
    data.delete("photo");
    setStatus("loading");
    setError("");

    let message = SEND_ERROR;
    try {
      let photoData: string | undefined;
      if (photo?.size) {
        try {
          photoData = await shrinkPhoto(photo);
        } catch {
          message = "We couldn't read that photo. Please try a JPG or PNG, or send the listing without it.";
          throw new Error(message);
        }
      }
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          weekly,
          online,
          free: pricing !== "Paid",
          freeLabel: pricing,
          photo: photoData,
          elapsedMs: Date.now() - shownAt.current,
        }),
      });
      const reply = await res.json().catch(() => ({}));
      if (res.ok && reply.ok) {
        if (!data.get("hp")) track("event_listing_submitted", "EventSubmitForm");
        setStatus("success");
        return;
      }
      message = reply.message || SEND_ERROR;
    } catch {
      // "message" already says what went wrong.
    }
    setError(message);
    setStatus("error");
  }

  if (status === "success") {
    return (
      <div className="ev-form-success" role="status">
        <h3>Thank you, we&apos;ve got it.</h3>
        <p>
          We review every listing before it goes live and will email you if we
          have questions.
        </p>
        <button type="button" className="btn-secondary" onClick={() => setStatus("idle")}>
          List another
        </button>
      </div>
    );
  }

  return (
    <form className="ev-form" onSubmit={onSubmit}>
      <div className="ev-form-row">
        <label>
          Your name
          <input type="text" name="name" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Your email (not published)
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <div className="ev-form-row">
        <label>
          I am…
          <select name="host" defaultValue="graduate">
            {HOSTS.map((h) => (
              <option key={h.value} value={h.value}>{h.label}</option>
            ))}
          </select>
        </label>
        <label>
          Teacher or organizer name to show
          <input type="text" name="organizer" maxLength={120} placeholder="Leave blank to use your name" />
        </label>
      </div>
      <div className="ev-form-row">
        <label>
          Event or class name
          <input type="text" name="title" minLength={3} maxLength={120} placeholder="Sunrise Beach Yoga" required />
        </label>
        <label>
          Type
          <select name="category" defaultValue="community-class">
            {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="ev-form-row ev-form-row--3">
        <label>
          Date
          <input type="date" name="date" required />
        </label>
        <label>
          Starts
          <input type="time" name="start" required />
        </label>
        <label>
          Ends
          <input type="time" name="end" required />
        </label>
      </div>
      <label className="ev-form-check">
        <input type="checkbox" checked={weekly} onChange={(e) => setWeekly(e.target.checked)} />
        Repeats every week at this time
      </label>
      {weekly ? (
        <label>
          Last date
          <input type="date" name="until" required />
        </label>
      ) : null}
      <label className="ev-form-check">
        <input type="checkbox" checked={online} onChange={(e) => setOnline(e.target.checked)} />
        This is online
      </label>
      {online ? null : (
        <>
          <div className="ev-form-row">
            <label>
              Venue
              <input type="text" name="venue" minLength={2} maxLength={160} placeholder="Bluff Park, by the flagpole" required />
            </label>
            <label>
              Neighborhood
              <select name="area" defaultValue="">
                <option value="">Another part of Long Beach</option>
                {EVENT_AREAS.map((a) => (
                  <option key={a.slug} value={a.name}>{a.name}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Street address (optional)
            <input type="text" name="street" maxLength={160} />
          </label>
        </>
      )}
      <div className="ev-form-row">
        <label>
          Price
          <select value={pricing} onChange={(e) => setPricing(e.target.value)}>
            <option>Free</option>
            <option>Donation-based</option>
            <option>Paid</option>
          </select>
        </label>
        {pricing === "Paid" ? (
          <label>
            Amount in dollars
            <input type="number" name="price" min="1" step="0.01" inputMode="decimal" required />
          </label>
        ) : null}
      </div>
      <label>
        Link to book or learn more
        <input type="text" name="link" inputMode="url" maxLength={500} placeholder="Your website, booking page or Instagram" required />
      </label>
      <label>
        Description
        <textarea name="details" rows={5} minLength={20} maxLength={3000} placeholder="What to expect, who it suits, what to bring" required />
      </label>
      <label>
        Photo (optional)
        <input type="file" name="photo" accept="image/*" />
      </label>
      {/* Honeypot: real people never see or fill this */}
      <div className="ev-form-hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="hp" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status === "error" && error ? (
        <p className="ev-form-error" role="alert">{error}</p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Submit your event"}
      </button>
    </form>
  );
}
