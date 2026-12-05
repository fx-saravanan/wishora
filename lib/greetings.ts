import { randomBytes, createHash, timingSafeEqual } from "node:crypto";
import { cache } from "react";
import { db } from "./supabase";
import { SLUG_RE, type ReportInput, type WishInput } from "./validation";
import { getOccasion } from "./occasions";
import type { Greeting, GreetingLookup, PublicGreeting } from "./types";

export const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
export const makeSlug = () => Array.from(randomBytes(10), (b) => ALPHABET[b % ALPHABET.length]).join("");
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createGreeting(input: WishInput): Promise<{ slug: string; deleteToken: string }> {
  const deleteToken = randomBytes(24).toString("base64url");
  const row = {
    slug: makeSlug(),
    sender: input.sender, receiver: input.receiver, relationship: input.relationship, occasion: input.occasion,
    message: input.message, template: input.template,
    music_enabled: input.musicEnabled, music_mode: input.musicEnabled ? input.musicMode : null, music_track_id: input.musicEnabled ? input.musicTrackId : null,
    published: input.published === true,
    delete_token_hash: hashToken(deleteToken),
  };
  for (let attempt = 0; attempt < 4; attempt++) {
    const slug = makeSlug();
    const { error } = await db().from("greetings").insert({ ...row, slug });
    if (!error) return { slug, deleteToken };
    if (error.code !== "23505") throw new Error(error.message); // retry only on slug collision
  }
  throw new Error("Could not generate a unique link.");
}

const COLUMNS = "slug, sender, receiver, relationship, occasion, message, template, music_enabled, music_mode, music_track_id, published, created_at";

/** Distinguishes a live greeting, a deleted one (tombstone) and a link that never existed. Throws on DB failure. */
export const getGreeting = cache(async (slug: string): Promise<GreetingLookup> => {
  if (!SLUG_RE.test(slug)) return { status: "missing" };
  const { data, error } = await db().from("greetings").select(COLUMNS).eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  if (data) {
    const g: Greeting = {
      slug: data.slug, sender: data.sender, receiver: data.receiver, relationship: data.relationship, occasion: data.occasion, message: data.message, template: data.template,
      musicEnabled: data.music_enabled === true, musicMode: data.music_enabled ? data.music_mode : null, musicTrackId: data.music_enabled ? data.music_track_id : null,
      published: data.published === true, createdAt: data.created_at,
    };
    return { status: "ok", greeting: g };
  }
  const { data: gone, error: e2 } = await db().from("deleted_greetings").select("slug").eq("slug", slug).maybeSingle();
  if (e2) throw new Error(e2.message);
  return { status: gone ? "deleted" : "missing" };
});

/** True when the bearer knows the delete token for this slug (constant-time compare). */
export async function deleteTokenMatches(slug: string, token: string): Promise<boolean> {
  if (!SLUG_RE.test(slug) || !token) return false;
  const { data, error } = await db().from("greetings").select("delete_token_hash").eq("slug", slug).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return false;
  const a = Buffer.from(hashToken(token), "hex");
  const b = Buffer.from(data.delete_token_hash as string, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  return true;
}

export async function deleteGreeting(slug: string, token: string): Promise<"deleted" | "forbidden" | "missing"> {
  if (!SLUG_RE.test(slug)) return "missing";
  if (!(await deleteTokenMatches(slug, token))) return "forbidden";
  const { error: delErr } = await db().from("greetings").delete().eq("slug", slug);
  if (delErr) throw new Error(delErr.message);
  // Tombstone (slug only, no content) so the link shows "deleted" instead of "invalid".
  await db().from("deleted_greetings").upsert({ slug }, { onConflict: "slug" });
  return "deleted";
}

/** Owner-only toggle of the public Wish Wall flag (true = published). Returns the outcome for the client. */
export async function setPublished(slug: string, token: string, publish: boolean): Promise<"updated" | "forbidden" | "missing"> {
  if (!SLUG_RE.test(slug)) return "missing";
  if (!(await deleteTokenMatches(slug, token))) return "forbidden";
  const { error } = await db().from("greetings").update({ published: publish === true }).eq("slug", slug);
  if (error) throw new Error(error.message);
  return "updated";
}

export async function listPublishedGreetings(limit = 60): Promise<PublicGreeting[]> {
  const { data, error } = await db()
    .from("greetings")
    .select("slug, sender, receiver, relationship, occasion, message, template, music_enabled, music_track_id, created_at")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(Math.min(200, Math.max(1, limit)));
  if (error) throw new Error(error.message);
  const rows = (data ?? []) as unknown as Array<Record<string, unknown>>;
  return rows.map((r) => {
    const o = getOccasion(String(r.occasion));
    const g: PublicGreeting = {
      slug: String(r.slug),
      sender: String(r.sender),
      receiver: String(r.receiver),
      relationship: String(r.relationship) as PublicGreeting["relationship"],
      occasion: String(r.occasion),
      message: String(r.message),
      template: String(r.template),
      musicEnabled: r.music_enabled === true,
      musicTrackId: (r.music_track_id as string) ?? null,
      createdAt: String(r.created_at ?? ""),
      occasionLabel: o.label,
      occasionEmoji: o.emoji,
    };
    return g;
  });
}

export async function createReport(r: ReportInput): Promise<"ok" | "missing"> {
  const { data, error } = await db().from("greetings").select("slug").eq("slug", r.slug).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return "missing";
  const { error: insErr } = await db().from("reports").insert({ slug: r.slug, reason: r.reason, details: r.details || null });
  if (insErr) throw new Error(insErr.message);
  return "ok";
}

/** Admin: hard-remove a greeting row (and its tombstone). Reports of it become orphaned but harmless. */
export async function adminDeleteGreeting(slug: string): Promise<"deleted" | "missing"> {
  if (!SLUG_RE.test(slug)) return "missing";
  const { error } = await db().from("greetings").delete().eq("slug", slug);
  if (error) throw new Error(error.message);
  return "deleted";
}

export async function adminDeleteReport(id: string): Promise<"deleted" | "missing"> {
  const { error } = await db().from("reports").delete().eq("id", id);
  if (error) throw new Error(error.message);
  return "deleted";
}
