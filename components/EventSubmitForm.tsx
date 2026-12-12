"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const HOSTS = [
  { value: "graduate", label: "I'm an LBSOY graduate" },
  { value: "partner", label: "I'm a Long Beach yoga or wellness teacher" },
  { value: "community", label: "I organize a Long Beach wellness event" },
];

/**
 * EventSubmitForm: how graduates, instructors and local organizers send us an
 * event to list. Posts to /api/lead (source "event-submit"), which forwards to
 * GoHighLevel. Nothing is published automatically; every submission is reviewed
 * and then added to lib/events.ts (see docs/EVENTS.md).
 */
export default function EventSubmitForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    host: "graduate",
    title: "",
    when: "",
    where: "",
    link: "",
    details: "",
    hp: "", // honeypot: real people never see or fill this
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof form) {
    return (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function fail(msg: string) {
    setError(msg);
    setStatus("error");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    setError("");

    if (!form.name.trim()) return fail("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      return fail("Please enter a valid email address.");
    if (!form.title.trim()) return fail("Please name your event or class.");
    if (!form.when.trim()) return fail("Please tell us the date and time.");
    if (!form.where.trim()) return fail("Please tell us where it takes place.");

    const host = HOSTS.find((h) => h.value === form.host)?.label ?? form.host;
    const message = [
      "EVENT LISTING REQUEST",
      `Event: ${form.title.trim()}`,
      `When: ${form.when.trim()}`,
      `Where: ${form.where.trim()}`,
      `Submitter: ${host}`,
      form.link.trim() && `Link: ${form.link.trim()}`,
      form.details.trim() && `Details: ${form.details.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          interest: "event-listing",
          message,
          source: "event-submit",
          hp: form.hp,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        return fail(
          data.message ||
            "We couldn't send that just now. Please email longbeachschoolofyoga@gmail.com."
        );
      }
      setStatus("success");
    } catch {
      fail("We couldn't send that just now. Please email longbeachschoolofyoga@gmail.com.");
    }
  }

  if (status === "success") {
    return (
      <div className="ev-form-success" role="status">
        <h3>Thank you, we&apos;ve got it.</h3>
        <p>
          We review every listing before it goes live and will email you if we
          have questions. Most are added within a few days.
        </p>
      </div>
    );
  }

  return (
    <form className="ev-form" onSubmit={onSubmit} noValidate>
      <div className="ev-form-row">
        <label>
          Your name
          <input type="text" value={form.name} onChange={update("name")} autoComplete="name" required />
        </label>
        <label>
          Email
          <input type="email" value={form.email} onChange={update("email")} autoComplete="email" required />
        </label>
      </div>
      <label>
        I am…
        <select value={form.host} onChange={update("host")}>
          {HOSTS.map((h) => (
            <option key={h.value} value={h.value}>
              {h.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        Event or class name
        <input type="text" value={form.title} onChange={update("title")} placeholder="Sunrise Beach Yoga" required />
      </label>
      <div className="ev-form-row">
        <label>
          Date and time
          <input type="text" value={form.when} onChange={update("when")} placeholder="Sat Jan 17, 8:00-9:00 a.m." required />
        </label>
        <label>
          Venue and neighborhood
          <input type="text" value={form.where} onChange={update("where")} placeholder="Alamitos Beach, Long Beach" required />
        </label>
      </div>
      <label>
        Link for tickets or more info (optional)
        <input type="url" value={form.link} onChange={update("link")} placeholder="https://" />
      </label>
      <label>
        Anything else we should know? (optional)
        <textarea value={form.details} onChange={update("details")} rows={4} placeholder="Price, level, what to bring, how often it repeats…" />
      </label>
      {/* Honeypot */}
      <div className="ev-form-hp" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={form.hp} onChange={update("hp")} />
        </label>
      </div>
      {status === "error" && error ? (
        <p className="ev-form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Submit your event"}
      </button>
    </form>
  );
}
