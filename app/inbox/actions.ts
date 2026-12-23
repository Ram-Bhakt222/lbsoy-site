"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { dbCall } from "@/lib/db";
import { EVENTS_TAG } from "@/lib/events";
import { INBOX_COOKIE, inboxSession } from "@/lib/inbox";

export async function signIn(formData: FormData) {
  const token = await dbCall<string | null>("lbsoy_inbox_login", {
    p_passcode: String(formData.get("passcode") ?? ""),
  });
  if (!token) redirect("/inbox?error=1");
  (await cookies()).set(INBOX_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/inbox",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/inbox");
}

export async function setPasscode(formData: FormData) {
  const passcode = String(formData.get("passcode") ?? "");
  const setup = String(formData.get("setup") ?? "");
  const back = (error: string) => redirect(`/inbox/setup?error=${error}#${encodeURIComponent(setup)}`);
  if (passcode.length < 12 || Buffer.byteLength(passcode) > 72) back("length");
  if (passcode !== formData.get("again")) back("match");
  const ok = await dbCall<boolean>("lbsoy_inbox_setup", { p_setup_token: setup, p_passcode: passcode });
  if (!ok) back("link");
  redirect("/inbox?ready=1");
}

export async function reviewListing(formData: FormData) {
  const slug = await dbCall<string | null>("lbsoy_inbox_review", {
    p_session: (await inboxSession()) ?? "",
    p_event_id: Number(formData.get("id")),
    p_status: String(formData.get("status")),
  });
  if (!slug) redirect("/inbox");
  updateTag(EVENTS_TAG);
  // Listings also show on the homepage, teacher pages and sitemap.
  revalidatePath("/", "layout");
  redirect(`/inbox#listing-${Number(formData.get("id"))}`);
}
