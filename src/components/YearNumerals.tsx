"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { reveal } from "@/lib/timeline";

const glint = (i: number) => ({ "--glint-delay": `${3.4 + i * 0.12}s` }) as CSSProperties;

/** Arrives as 2026, then the last digit turns over to 2027. */
export function YearNumerals({ settled }: { settled: boolean }) {
  return (
    <motion.div
      layout
      transition={{ layout: { duration: 1.7, ease: [0.6, 0, 0.15, 1] } }}
      className="w-fit"
    >
      <h1 className="sr-only">2027</h1>
      <div
        aria-hidden
        className="flex font-display leading-[1.16] tracking-[-0.01em] lining-nums select-none"
        style={{ fontSize: settled ? "min(23vw, 34svh, 10.5rem)" : "min(35vw, 48svh, 20rem)" }}
      >
        {["2", "0", "2"].map((digit, i) => (
          <motion.span
            key={i}
            className="text-metal"
            style={glint(i)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 + i * 0.16, duration: 1.5 }}
          >
            {digit}
          </motion.span>
        ))}
        <motion.span
          className="mask-roll relative block h-[1.16em] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.73, duration: 1.5 }}
        >
          <motion.span
            className="flex flex-col items-center"
            initial={{ y: "0%" }}
            animate={{ y: "-50%" }}
            transition={{ ...reveal.digitTurn, ease: [0.7, 0, 0.2, 1] }}
          >
            <span className="text-metal" style={glint(3)}>
              6
            </span>
            <span className="text-metal" style={glint(3)}>
              7
            </span>
          </motion.span>
        </motion.span>
      </div>
    </motion.div>
  );
}
