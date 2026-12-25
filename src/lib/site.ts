/**
 * Absolute base for link previews. WhatsApp only shows the preview image when
 * its URL is absolute, so set NEXT_PUBLIC_SITE_URL when hosting outside Vercel.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000"),
);
