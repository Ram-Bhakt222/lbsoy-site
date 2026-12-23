import { dbCall } from "@/lib/db";
import { inboxSession } from "@/lib/inbox";

/** GET /inbox/photo/[id]: a submitted photo, for whoever is signed in to the inbox. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const base64 = await dbCall<string | null>("lbsoy_inbox_photo", {
    p_session: (await inboxSession()) ?? "",
    p_event_id: Number((await params).id) || 0,
  });
  if (!base64) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(base64, "base64"), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store" },
  });
}
