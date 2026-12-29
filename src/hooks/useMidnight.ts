"use client";

import { useSyncExternalStore } from "react";
import { PREVIEW, secondsLeft } from "@/lib/lock";

function everySecond(notify: () => void) {
  const timer = window.setInterval(notify, 250);
  // Phones pause timers while the screen is off; catch up at once on return.
  document.addEventListener("visibilitychange", notify);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", notify);
  };
}

/** Seconds until the message may be opened; null until the browser's clock is known. */
export function useSecondsLeft() {
  return useSyncExternalStore<number | null>(everySecond, () => secondsLeft(), () => null);
}

/** As above, but the sender's preview link is never locked. */
export function useSecondsSealed() {
  return useSyncExternalStore<number | null>(
    everySecond,
    () => (new URLSearchParams(window.location.search).has(PREVIEW) ? 0 : secondsLeft()),
    () => null,
  );
}
