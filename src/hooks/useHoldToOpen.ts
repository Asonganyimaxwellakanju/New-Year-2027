"use client";

import { animate, useMotionValue, useMotionValueEvent } from "framer-motion";
import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { clickSweep, holdSeconds } from "@/lib/timeline";

/** The clock stands at five to midnight, so there are five minutes to wind. */
export const MINUTES = 5;

/** Android only, and only once the browser counts the visitor as active. */
function buzz(ms: number) {
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms);
}

/**
 * `wound` runs from 0 (five to midnight) to 1 (midnight). Holding winds it
 * forward, letting go winds it back, and a click runs it through by itself.
 */
export function useHoldToOpen(opened: boolean, sealed: boolean, onHeld: () => void) {
  const wound = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const holding = useRef(false);
  const minute = useRef(0);

  useMotionValueEvent(wound, "change", (value) => {
    const next = Math.floor(value * MINUTES + 0.001);
    if (holding.current && next > minute.current) buzz(next === MINUTES ? 45 : 10);
    minute.current = next;
  });

  const press = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (opened || sealed || !event.isPrimary || event.button !== 0) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      holding.current = true;
      controls.current?.stop();
      controls.current = animate(wound, 1, {
        duration: holdSeconds * (1 - wound.get()),
        ease: "linear",
        onComplete: () => {
          holding.current = false;
          onHeld();
        },
      });
    },
    [opened, sealed, onHeld, wound],
  );

  const release = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    controls.current?.stop();
    controls.current = animate(wound, 0, { duration: 0.5, ease: "easeOut" });
  }, [wound]);

  // Opened with the button: the clock still has to strike twelve.
  useEffect(() => {
    if (!opened || wound.get() >= 1) return;
    holding.current = false;
    controls.current?.stop();
    controls.current = animate(wound, 1, { ...clickSweep, ease: "linear" });
  }, [opened, wound]);

  useEffect(() => () => controls.current?.stop(), []);

  return { wound, press, release };
}
