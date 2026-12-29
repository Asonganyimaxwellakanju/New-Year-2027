import { giftText, shareText } from "./content";
import { nameToPath, tidyName } from "./recipient";
import { linkOrigin } from "./site";

/** The link goes on its own line, where it is easiest to see and tap. */
const whatsApp = (message: string, link: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${message}\n${link}`)}`;

/** The greeting's address, addressed to someone when a name is given. */
export function giftLink(origin: string, typed: string) {
  const name = tidyName(typed);
  return name ? `${origin}/for/${nameToPath(name)}` : `${origin}/`;
}

/** For the sender: a message to one person with their own link. */
export function whatsAppGift(origin: string, typed: string, secondsLeft: number) {
  const sealed = secondsLeft === 0 ? "no" : secondsLeft <= 86400 ? "tonight" : "later";
  return whatsApp(giftText(tidyName(typed), sealed), giftLink(origin, typed));
}

/** For the visitor (browser only): passes the greeting on without their name in it. */
export function whatsAppShare() {
  return whatsApp(shareText, giftLink(linkOrigin(), ""));
}
