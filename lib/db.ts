/**
 * Server-only access to the site's area of Supabase (the "lbsoy" schema).
 *
 * Uses the publishable key, which can only call the public.lbsoy_* functions; see
 * supabase/migrations. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in Vercel.
 */

export const dbConfigured = () =>
  Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

export class DbError extends Error {
  constructor(
    message: string,
    readonly status: number,
    /** Postgres or PostgREST error code, e.g. "23505" for a duplicate. */
    readonly code?: string
  ) {
    super(message);
  }
}

type NextInit = RequestInit & { next?: { revalidate?: number; tags?: string[] } };

async function request(path: string, init: NextInit = {}): Promise<Response> {
  if (!dbConfigured()) throw new DbError("Supabase is not configured", 0);
  const key = process.env.SUPABASE_PUBLISHABLE_KEY!;
  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      // Older "anon" keys are JWTs and go in both headers; newer publishable keys don't.
      ...(key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {}),
      "Content-Type": "application/json",
      ...init.headers,
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { message?: string; code?: string };
    throw new DbError(body.message ?? `HTTP ${res.status}`, res.status, body.code);
  }
  return res;
}

/** Call a read-only function with a cached GET. */
export async function dbRead<T>(fn: string, next: NextInit["next"]): Promise<T> {
  return (await request(`rpc/${fn}`, { next })).json();
}

export async function dbCall<T = void>(fn: string, args: Record<string, unknown>): Promise<T> {
  const res = await request(`rpc/${fn}`, {
    method: "POST",
    body: JSON.stringify(args),
    cache: "no-store",
  });
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
