/**
 * The choreography, in seconds. Everything in `opening` counts from the moment
 * the seal breaks; see `lead` for how long that takes.
 */
export const opening = {
  flapLift: { delay: 0, duration: 1.15 },
  lightWell: { delay: 0.3, duration: 1.1 },
  cardRise: { delay: 0.7, duration: 1.5 },
  flood: { delay: 1.4, duration: 1.25 },
  /** Hand over to the numerals while the light covers the screen. */
  end: 2.65,
};

/** Pressing and holding the envelope winds the clock to midnight. */
export const holdSeconds = 1.9;

/** Seconds before the seal breaks: a click still has to run the clock forward. */
export const lead = { clicked: 1.45, held: 0.12 };
export const clickSweep = { delay: 0.15, duration: 1.1 };

/** Start a step of the opening after the seal has broken. */
export const after = (lead: number, step: { delay: number; duration: number }) => ({
  delay: lead + step.delay,
  duration: step.duration,
});

/** In seconds from the moment the numerals appear. */
export const reveal = {
  digitTurn: { delay: 1.9, duration: 1.3 },
  fireworks: 2.75,
  end: 6.2,
};

export const ceremony = [0.22, 0.8, 0.24, 1] as const;
