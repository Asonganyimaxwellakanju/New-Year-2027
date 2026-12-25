/** Every word the visitor reads. Edit here to personalise the greeting. */
export const welcome = {
  title: (name: string) => `A Little Surprise for ${name || "You"}...`,
  action: "OPEN YOUR SURPRISE",
  hint: "or press and hold the seal",
};

export const letter = {
  opening:
    "Before the year comes to an end, I just want to take a moment to appreciate you.",
  body: [
    "Thank you for being part of my journey, for the memories, the kindness, the support and every little moment that made this year meaningful.",
    "As we step into 2027, may your days be filled with happiness, your efforts bring success, and your dreams find their way into reality.",
    "May this new chapter bring you peace, growth, beautiful opportunities and countless reasons to smile.",
  ],
  toast: "Here's to new beginnings and beautiful possibilities.",
  finale: ["HAPPY NEW YEAR", "2027!"],
  signature: "With love and appreciation",
};

/** Three of these are dealt face down after the letter; the visitor turns one. */
export const fortunes = {
  invitation: "Choose a card for your year",
  wishes: [
    "An unexpected door opens in spring.",
    "Someone you miss will think of you first, and call.",
    "The thing you almost gave up on will be the thing that works.",
    "You will laugh until you cry, twice before June.",
    "A quiet morning will bring the answer you have been chasing.",
    "One small yes will become your favourite story of the year.",
    "A stranger will become a friend you cannot imagine being without.",
    "The kindness you give away will find its way back to you.",
    "You will stand somewhere new and feel completely at home.",
    "Good news arrives on a day you almost stayed in bed.",
    "Something you planted long ago begins to bloom.",
    "You will surprise yourself, and everyone will say they knew.",
  ],
};

export const skyHint = "Tap anywhere to light up the sky";

/** The card WhatsApp shows with the link. */
export const preview = {
  title: (name: string) => `A Little Surprise for ${name || "You"}`,
  description: "Tap to open it.",
};

// WhatsApp messages. Keep these free of emoji: some computers garble them on
// the way into WhatsApp.

/** The message you send from the /send page. */
export const giftText = (name: string) =>
  `${name ? `${name}, ` : ""}I have a little New Year surprise for you.\n\nTap here to open it:`;

/** The message a visitor sends when they pass the greeting on. */
export const shareText = giftText("");
