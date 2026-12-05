/** Canonical public origin used for share links and metadata (no trailing slash). */
export function siteUrl(): string {
  const explicit = process.env.WISHORAA_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prod) return `https://${prod}`;
  const preview = process.env.VERCEL_URL?.trim();
  if (preview) return `https://${preview}`;
  return "http://localhost:3000";
}

export const APP_NAME = "Wishoraa";
export const APP_TAGLINE = "Make Every Wish Unforgettable.";
