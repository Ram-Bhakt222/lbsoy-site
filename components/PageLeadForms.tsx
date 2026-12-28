"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/site";
import { track } from "@/lib/track";

/**
 * Makes the forms inside the ported HTML pages send. Any <form data-lead="...">
 * on the page posts to /api/lead with that value as its source. Fields other
 * than name, email and phone are added to the message with their labels.
 */
export default function PageLeadForms() {
  useEffect(() => {
    const shownAt = Date.now();

    async function onSubmit(e: SubmitEvent) {
      const form = e.target as HTMLFormElement;
      const source = form.dataset.lead;
      if (!source) return;
      e.preventDefault();
      const button = form.querySelector<HTMLButtonElement>("button[type=submit]");
      if (button?.disabled) return;

      const data = new FormData(form);
      const get = (key: string) => String(data.get(key) ?? "").trim();
      const name = get("name") || [get("first_name"), get("last_name")].filter(Boolean).join(" ");
      const details = [...new Set(data.keys())]
        .filter((k) => !["name", "first_name", "last_name", "email", "phone", "message"].includes(k))
        .map((k) => [k.replace(/_/g, " "), data.getAll(k).map(String).filter(Boolean).join(", ")])
        .filter(([, value]) => value)
        .map(([key, value]) => `${key}: ${value}`);

      const status =
        form.querySelector<HTMLParagraphElement>("[data-lead-status]") ??
        form.appendChild(document.createElement("p"));
      status.dataset.leadStatus = "";
      status.setAttribute("role", "status");
      status.style.marginTop = "12px";
      status.textContent = "Sending…";
      if (button) button.disabled = true;

      let error = `We couldn't send that just now. Please email ${siteConfig.contact.email}.`;
      try {
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email: get("email"),
            phone: get("phone"),
            interest: source,
            message: [...details, get("message")].filter(Boolean).join("\n"),
            source,
            elapsedMs: Date.now() - shownAt,
          }),
        });
        const reply = await res.json().catch(() => ({}));
        if (res.ok && reply.ok) {
          track("generate_lead", "PageLeadForms", source);
          form.reset();
          status.textContent = "Thank you, we've got it. We'll reply by email.";
          return;
        }
        if (reply.message) error = reply.message;
      } catch {
        // Keep the default message.
      } finally {
        if (button) button.disabled = false;
      }
      status.textContent = error;
    }

    document.addEventListener("submit", onSubmit);
    return () => document.removeEventListener("submit", onSubmit);
  }, []);

  return null;
}
