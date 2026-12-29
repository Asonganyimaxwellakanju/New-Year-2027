/** 00:00 on 1 January 2027, by the clock on the visitor's own phone. */
export const opensAt = () => new Date(2027, 0, 1).getTime();

/** Added to the sender's own link, so they can look inside before the day. */
export const PREVIEW = "preview";

export const secondsLeft = (now = Date.now()) =>
  Math.max(0, Math.ceil((opensAt() - now) / 1000));
