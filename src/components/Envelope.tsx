"use client";

import { motion, type MotionValue } from "framer-motion";
import type { Ref } from "react";
import { after, ceremony, opening } from "@/lib/timeline";
import { WaxSeal } from "./WaxSeal";

const FLAP = "M5 0H355Q361 0 357 4L191 136Q180 144 169 136L3 4Q-1 0 5 0Z";
const EDGE = "#d9b56c";

interface Props {
  ref?: Ref<HTMLDivElement>;
  open: boolean;
  /** 0 at five to midnight, 1 when the clock strikes. */
  wound: MotionValue<number>;
  /** Seconds between opening and the seal breaking. */
  lead: number;
}

/**
 * Black paper, gold-foil lining. Drawn on a 360 × 236 grid; the flap is a real
 * two-sided 3D layer that drops behind the card once it has passed upright.
 */
export function Envelope({ ref, open, wound, lead }: Props) {
  const flapLift = after(lead, opening.flapLift);
  const lightWell = after(lead, opening.lightWell);
  const cardRise = after(lead, opening.cardRise);

  return (
    <div ref={ref} aria-hidden className="relative aspect-[360/236] w-full perspective-[1100px]">
      {/* Back panel with the foil lining */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[5px] bg-[#100d09]">
        <svg viewBox="0 0 360 236" className="size-full">
          <Foil id="foil-back" />
          <rect width="360" height="236" fill="url(#foil-back)" opacity="0.55" />
          <rect width="360" height="236" fill="url(#foil-back-rays)" />
        </svg>
      </div>

      {/* Light welling up from inside */}
      <motion.div
        className="absolute -inset-x-[12%] -top-[70%] z-15 h-[150%] bg-[radial-gradient(closest-side,rgb(255_240_196/0.95),rgb(232_190_108/0.5)_38%,transparent)]"
        initial={false}
        animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.4 }}
        transition={open ? { ...lightWell, ease: "easeOut" } : { duration: 0 }}
      />

      {/* The card */}
      <motion.div
        className="absolute inset-x-[5%] top-[5%] z-20 h-[90%] rounded-[3px] bg-linear-to-b from-[#fdf5df] to-[#e6cf9c] p-[3%] shadow-[0_0_40px_rgb(255_226_160/0.5)]"
        initial={false}
        animate={{ y: open ? "-64%" : "0%" }}
        transition={open ? { ...cardRise, ease: ceremony } : { duration: 0 }}
      >
        <div className="size-full border border-[#a87a34]/60" />
      </motion.div>

      {/* Front pocket */}
      <svg
        viewBox="0 0 360 236"
        className="absolute inset-0 z-30 size-full overflow-hidden rounded-[5px]"
      >
        <defs>
          <linearGradient id="paper-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1b1711" />
            <stop offset="1" stopColor="#0f0c08" />
          </linearGradient>
          <linearGradient id="paper-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#262017" />
            <stop offset="1" stopColor="#15110b" />
          </linearGradient>
        </defs>
        <g stroke={EDGE} strokeOpacity="0.45" strokeWidth="0.8">
          <path d="M0 2L188 130L0 236Z" fill="url(#paper-side)" />
          <path d="M360 2L172 130L360 236Z" fill="url(#paper-side)" />
          <path d="M-2 238L168 117Q180 109 192 117L362 238Z" fill="url(#paper-front)" />
        </g>
        <rect
          x="0.5"
          y="0.5"
          width="359"
          height="235"
          rx="5"
          fill="none"
          stroke={EDGE}
          strokeOpacity="0.4"
        />
      </svg>

      {/* Flap */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[60.2%] origin-top transform-3d"
        // Motion applies z-index at once, so CSS holds it back until the flap is upright.
        style={{
          zIndex: open ? 10 : 40,
          transition: open ? `z-index 0s ${flapLift.delay + flapLift.duration * 0.4}s` : "none",
        }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={open ? { ...flapLift, ease: [0.5, 0, 0.2, 1] } : { duration: 0 }}
      >
        <div className="absolute inset-0 backface-hidden">
          <svg
            viewBox="0 0 360 142"
            className="size-full overflow-visible drop-shadow-[0_6px_8px_rgb(0_0_0/0.65)]"
          >
            <defs>
              <linearGradient id="paper-flap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1c1811" />
                <stop offset="1" stopColor="#30281c" />
              </linearGradient>
            </defs>
            <path d={FLAP} fill="url(#paper-flap)" stroke={EDGE} strokeOpacity="0.75" />
            {/* Light straining at the edge of the flap as the clock is wound */}
            <motion.g style={{ opacity: wound }} fill="none" stroke="#ffe3a1">
              <path d={FLAP} strokeWidth="9" strokeOpacity="0.16" />
              <path d={FLAP} strokeWidth="4" strokeOpacity="0.35" />
              <path d={FLAP} strokeWidth="1.4" />
            </motion.g>
          </svg>
          <div className="absolute top-full left-1/2 w-[21%] -translate-x-1/2 -translate-y-[60%]">
            <div className="aspect-square">
              <WaxSeal wound={wound} />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 rotate-x-180 backface-hidden">
          <svg viewBox="0 0 360 142" className="size-full overflow-visible">
            <Foil id="foil-flap" />
            <g transform="matrix(1 0 0 -1 0 142)">
              <path d={FLAP} fill="#1c1811" stroke={EDGE} strokeOpacity="0.8" />
              <g transform="translate(180 0) scale(0.92) translate(-180 0)">
                <path d={FLAP} fill="url(#foil-flap)" />
                <path d={FLAP} fill="url(#foil-flap-rays)" />
              </g>
            </g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

/** Gold foil and the fine lattice engraved over it. */
function Foil({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#8c6428" />
        <stop offset="0.35" stopColor="#ecd08c" />
        <stop offset="0.6" stopColor="#b98a3d" />
        <stop offset="1" stopColor="#75501d" />
      </linearGradient>
      <pattern
        id={`${id}-rays`}
        width="12"
        height="12"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <path d="M0 0H12M0 0V12" stroke="#4a310f" strokeOpacity="0.55" strokeWidth="0.8" />
        <circle cx="6" cy="6" r="1" fill="#4a310f" fillOpacity="0.55" />
      </pattern>
    </defs>
  );
}
