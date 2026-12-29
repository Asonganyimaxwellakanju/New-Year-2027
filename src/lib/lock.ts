/** 00:00 on 1 January 2027, by the clock on the visitor's own phone. */
export const opensAt = () => new Date(2027, 0, 1).getTime();

/** Added to the sender's own link, so they can look inside before the day. */
export const PREVIEW = "preview";

export const secondsLeft = (now = Date.now()) =>
  Math.max(0, Math.ceil((opensAt() - now) / 1000));

/** 131,339 seconds → "1 day 12:28:59" */
export function countdown(seconds: number) {
  const pad = (value: number) => String(value).padStart(2, "0");
  const days = Math.floor(seconds / 86400);
  const clock = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  const dayText = days ? `${days} ${days === 1 ? "day" : "days"} ` : "";
  return dayText + clock.map(pad).join(":");
}
