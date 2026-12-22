import { cookies } from "next/headers";
import { dbCall } from "./db";
import type { ListingRow } from "./events";

export const INBOX_COOKIE = "lbsoy_inbox";

export interface InboxLead {
  id: number;
  created_at: string;
  kind: "lead" | "newsletter";
  name: string | null;
  email: string;
  phone: string | null;
  interest: string | null;
  message: string | null;
  source: string | null;
  flagged: boolean;
  flag_reason: string | null;
}

export interface InboxEvent extends ListingRow {
  id: number;
  created_at: string;
  status: "pending" | "approved" | "declined";
  submitter_name: string;
  submitter_email: string;
  flagged: boolean;
  flag_reason: string | null;
}

export const inboxSession = async () => (await cookies()).get(INBOX_COOKIE)?.value;

/** One page of each inbox section, newest first, or null when nobody is signed in. */
export async function loadInbox(
  page: number,
): Promise<{ events: InboxEvent[]; leads: InboxLead[]; more: boolean } | null> {
  const session = await inboxSession();
  if (!session) return null;
  return dbCall("lbsoy_inbox_list", { p_session: session, p_page: page });
}
