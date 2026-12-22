import { dbCall } from "@/lib/db";

/** GET /events/[slug]/photo: the photo of an approved listing. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base64 = await dbCall<string | null>("lbsoy_event_photo", { p_slug: slug });
  if (!base64) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
