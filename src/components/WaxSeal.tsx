"use client";

import { motion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { MINUTES } from "@/hooks/useHoldToOpen";

const HOUR_MARKS = Array.from({ length: 12 }, (_, i) => i * 30);

/** Gold wax pressed with a clock face. When it strikes twelve, the seal gives. */
export function WaxSeal({ wound }: { wound: MotionValue<number> }) {
  const hour = useTransform(wound, [0, 1], [-2.5, 0]);
  // The minute hand moves in ticks, each landing with a little spring.
  const minute = useTransform(wound, (v) => (Math.floor(v * MINUTES + 0.001) - MINUTES) * 6);
  const ticking = useSpring(minute, { stiffness: 520, damping: 17 });

  return (
    <div className="relative size-full drop-shadow-[0_5px_7px_rgb(0_0_0/0.6)]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <defs>
          <radialGradient id="wax" cx="36%" cy="28%" r="80%">
            <stop offset="0" stopColor="#f7e2a6" />
            <stop offset="0.35" stopColor="#d3a651" />
            <stop offset="0.75" stopColor="#97692a" />
            <stop offset="1" stopColor="#5f3f16" />
          </radialGradient>
          <linearGradient id="press" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7d5520" />
            <stop offset="1" stopColor="#d9b05e" />
          </linearGradient>
        </defs>
        <path
          fill="url(#wax)"
          d="M50 3C61 1 70 7 79 13C89 20 95 29 96 41C98 52 97 62 91 71C85 82 77 91 65 95C54 99 43 98 33 94C21 90 12 82 7 71C2 60 2 49 5 38C8 26 15 17 25 11C33 6 41 4 50 3Z"
        />
        <circle cx="50" cy="50" r="35" fill="url(#press)" />
        <circle cx="50" cy="50" r="33" fill="#b98a3d" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="#5f3f16" strokeOpacity="0.55" />
        {HOUR_MARKS.map((angle) => (
          <line
            key={angle}
            x1="50"
            x2="50"
            y1="21"
            y2={angle % 90 === 0 ? 28 : 25}
            stroke="#3f290c"
            strokeWidth={angle % 90 === 0 ? 2 : 1.1}
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </svg>
      <motion.span
        className="absolute bottom-1/2 left-1/2 -ml-px h-[17%] w-[2.5px] origin-bottom rounded-full bg-[#2f1e08]"
        style={{ rotate: hour }}
      />
      <motion.span
        className="absolute bottom-1/2 left-1/2 -ml-px h-[25%] w-[1.5px] origin-bottom rounded-full bg-[#2f1e08]"
        style={{ rotate: ticking }}
      />
      <span className="absolute top-1/2 left-1/2 size-[5%] -translate-1/2 rounded-full bg-[#2f1e08]" />
    </div>
  );
}
