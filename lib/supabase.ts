import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/** Thrown when required server environment variables are missing. */
export class ConfigError extends Error {}

let client: SupabaseClient | null = null;

/** Server-only client using the service-role key. Tables have RLS enabled with no public policies,
 *  so this key (never exposed to the browser) is the only way to touch the data. */
export function db(): SupabaseClient {
  if (client) return client;
  const url = process.env.WISHORAA_SUPABASE_URL;
  const key = process.env.WISHORAA_SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new ConfigError("Missing WISHORAA_SUPABASE_URL or WISHORAA_SUPABASE_SERVICE_ROLE_KEY.");
  client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
