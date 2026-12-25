const MAX_LENGTH = 30;

/** Names travel in the address, so keep them short, on one line and path-safe. */
export function cleanName(raw: string) {
  const name = raw
    .replace(/[\p{Cc}\p{Cs}\u2028\u2029\u202A-\u202E\u2066-\u2069/\\_]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  const short = Array.from(name).slice(0, MAX_LENGTH).join("").trim();
  // A name of only dots would be read as a folder, not a person.
  return /^\.*$/.test(short) ? "" : short;
}

/** "wendy ayuk", typed in a hurry, becomes "Wendy Ayuk"; "&" would clutter the link. */
export function tidyName(raw: string) {
  const name = cleanName(raw.replace(/\s*&\s*/g, " and "));
  if (name !== name.toLowerCase()) return name;
  return name.replace(/(^|[\s-])(?!and\s)(\p{L})/gu, (_, gap, letter) => gap + letter.toUpperCase());
}

/** "Wendy Ayuk" ⇄ "Wendy-Ayuk". A real hyphen is kept as an underscore. */
export function nameToPath(name: string) {
  return encodeURIComponent(name.replace(/-/g, "_").replace(/ /g, "-"));
}

export function pathToName(segment: string) {
  try {
    return cleanName(decodeURIComponent(segment).replace(/-/g, " ").replace(/_/g, "-"));
  } catch {
    return "";
  }
}
