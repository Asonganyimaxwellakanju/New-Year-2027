/** The address people receive. Change it here if the site moves. */
const address = process.env.NEXT_PUBLIC_SITE_URL || "https://maxglobaltech.vercel.app";

/** Absolute base for link previews: WhatsApp needs a full address for the picture. */
export const siteUrl = new URL(address);

/** Browser only. Links always use the public address, except while testing locally. */
export function linkOrigin() {
  const { hostname, origin } = window.location;
  const isLocal = /^(localhost|127\.|192\.168\.|10\.)/.test(hostname);
  return isLocal ? origin : siteUrl.origin;
}
