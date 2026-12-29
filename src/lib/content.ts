/** Every word the visitor reads. Edit here to personalise the greeting. */
export const welcome = {
  title: (name: string) => `A Message for ${name || "You"}`,
  action: "OPEN YOUR MESSAGE",
  hint: "or press and hold the seal",
  sealed: "Sealed until midnight",
  sealedHint: "Come back when the clock strikes twelve.",
};

export const letter = {
  opening: "Wishing you a bright and prosperous 2027.",
  body: [
    "May it bring you good health, peace of mind and success in all you do.",
    "May your hard work pay off and your plans come through.",
  ],
  toast: "Here's to new beginnings and beautiful possibilities.",
  finale: ["HAPPY NEW YEAR", "2027!"],
  signature: "With warm wishes",
};

/** Three of these are dealt face down after the letter; the visitor turns one. */
export const fortunes = {
  invitation: "Pick a wish for your year",
  wishes: [
    "Good health all year.",
    "More money, less stress.",
    "The big chance you have been waiting for.",
    "Good news when you need it.",
    "Safe journeys everywhere you go.",
    "Big plans that finally work out.",
    "Strong friendships that last.",
    "Doors opening on every side.",
    "Peace of mind.",
    "Hard work that pays off.",
    "Bills paid, with plenty left over.",
    "A win worth celebrating.",
  ],
};

/** The maker's mark, at the foot of the greeting and the sending page. */
export const maker = { lead: "Made by", name: "Max Global Tech" };

export const skyHint = "Tap anywhere to light up the sky";

/** The card WhatsApp shows with the link. */
export const preview = {
  title: (name: string) => `A Message for ${name || "You"}`,
  description: "Tap to open.",
};

// Nothing seen before the envelope opens should mention the New Year.
// WhatsApp messages. Keep these free of emoji: some computers garble them on
// the way into WhatsApp.

/** The message you send from the /send page. */
export const giftText = (name: string, sealed: "no" | "tonight" | "later" = "no") => {
  const when = {
    no: "",
    tonight: " It opens tonight at midnight.",
    later: " It opens on Thursday night at midnight.",
  }[sealed];
  return `${name ? `${name}, ` : ""}I have a message for you.${when}\n\nTap here to ${sealed === "no" ? "open" : "see"} it:`;
};

/** The message a visitor sends when they pass the greeting on. */
export const shareText = giftText("");
