"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { Letter } from "./Letter";
import { YearNumerals } from "./YearNumerals";

interface Props {
  showLetter: boolean;
  onFinale: () => void;
  onFortune: () => void;
  onReplay: () => void;
}

/** The year fills the screen, then steps back to head the letter. */
export function GreetingStage({ showLetter, onFinale, onFortune, onReplay }: Props) {
  const main = useRef<HTMLElement>(null);

  // The button that had focus is gone; hand keyboard and screen readers the letter.
  useEffect(() => {
    if (showLetter) main.current?.focus({ preventScroll: true });
  }, [showLetter]);

  return (
    <motion.main
      ref={main}
      tabIndex={-1}
      className={`relative flex flex-col items-center outline-none ${
        showLetter ? "gap-8 pt-[max(4.5rem,9svh)] sm:gap-10" : "h-svh justify-center"
      }`}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <YearNumerals settled={showLetter} />
      {showLetter && <Letter onFinale={onFinale} onFortune={onFortune} onReplay={onReplay} />}
    </motion.main>
  );
}
