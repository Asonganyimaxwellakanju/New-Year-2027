"use client";

import { motion, useTransform } from "framer-motion";
import { useCallback, type Ref } from "react";
import { useHoldToOpen } from "@/hooks/useHoldToOpen";
import { useSecondsSealed } from "@/hooks/useMidnight";
import type { OpenedBy } from "@/hooks/useSurpriseSequence";
import { welcome } from "@/lib/content";
import { countdown } from "@/lib/lock";
import { ceremony, opening } from "@/lib/timeline";
import { Envelope } from "./Envelope";
import { GoldButton } from "./GoldButton";

interface Props {
  recipient: string;
  envelopeRef: Ref<HTMLDivElement>;
  opened: boolean;
  lead: number;
  onOpen: (by: OpenedBy) => void;
}

export function WelcomeStage({ recipient, envelopeRef, opened, lead, onOpen }: Props) {
  const left = useSecondsSealed();
  const sealed = left !== 0;
  const onHeld = useCallback(() => onOpen("held"), [onOpen]);
  const { wound, press, release } = useHoldToOpen(opened, sealed, onHeld);
  const pressed = useTransform(wound, [0, 0.15, 1], [1, 0.975, 0.99]);

  // Long names get a smaller, wider setting so the button stays on screen.
  const titleSize =
    recipient.length > 10
      ? "max-w-[15ch] text-[min(clamp(2rem,8.6vw,4rem),11svh)]"
      : "max-w-[11ch] text-[min(clamp(2.6rem,11vw,4.6rem),13svh)]";

  const aside = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: opened ? { opacity: 0, y: 0 } : { opacity: 1, y: 0 },
    transition: opened ? { duration: 0.7 } : { delay, duration: 1.5, ease: ceremony },
  });

  return (
    <motion.main
      className="relative flex min-h-svh flex-col items-center justify-center gap-[clamp(1.25rem,6.5svh,4.25rem)] overflow-hidden px-6 py-[min(5rem,5svh)]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.h1
        {...aside(0.3)}
        className={`text-center leading-[1.04] text-balance wrap-anywhere text-gold-pale italic sm:max-w-none ${titleSize}`}
      >
        {welcome.title(recipient)}
      </motion.h1>

      <motion.div
        className="relative w-[min(78vw,23rem,52svh)]"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: opened ? 1.06 : 1, y: opened ? "14%" : "0%" }}
        transition={
          opened
            ? { duration: lead + opening.end, ease: ceremony }
            : { delay: 0.8, duration: 1.8, ease: ceremony }
        }
      >
        <motion.div
          aria-hidden
          className="absolute -inset-x-1/2 -inset-y-3/4 bg-[radial-gradient(closest-side,rgb(217_175_95/0.32),rgb(150_105_40/0.12)_50%,transparent)]"
          animate={{ opacity: opened ? 1 : [0.6, 1, 0.6] }}
          transition={opened ? { duration: 1 } : { duration: 6, repeat: Infinity }}
        />
        <motion.div
          aria-hidden
          className="absolute -inset-x-1/2 -inset-y-3/4 bg-[radial-gradient(closest-side,rgb(255_214_130/0.5),rgb(200_140_50/0.16)_50%,transparent)]"
          style={{ opacity: wound }}
        />
        {/* Holding the envelope is the playful way in; the button does the same job. */}
        <motion.div
          onPointerDown={press}
          onPointerUp={release}
          onPointerCancel={release}
          onContextMenu={(event) => event.preventDefault()}
          className={`touch-none select-none [-webkit-touch-callout:none] ${opened || sealed ? "" : "cursor-pointer"}`}
          style={{ scale: pressed }}
          animate={{ y: opened ? 0 : [0, -7, 0] }}
          transition={
            opened ? { duration: 0.8 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <Envelope ref={envelopeRef} open={opened} wound={wound} lead={lead} />
        </motion.div>
      </motion.div>

      <motion.div {...aside(1.5)} className="flex flex-col items-center gap-[min(1rem,2svh)]">
        {left === null ? null : sealed ? (
          <>
            <p className="text-lg leading-tight text-ivory/75 italic">{welcome.sealed}</p>
            <p
              role="timer"
              className="font-display text-[min(2.5rem,9.4vw)] leading-none whitespace-nowrap text-gold-pale tabular-nums lining-nums"
            >
              {countdown(left)}
            </p>
            <p className="text-lg leading-tight text-ivory/75 italic">{welcome.sealedHint}</p>
          </>
        ) : (
          <>
            <GoldButton
              onClick={() => onOpen("clicked")}
              disabled={opened}
              className="text-[min(0.95rem,3.9vw)] tracking-[0.16em] sm:text-base"
            >
              {welcome.action} <span aria-hidden className="opacity-80 brightness-0">✨</span>
            </GoldButton>
            <p className="text-lg leading-tight text-ivory/75 italic">{welcome.hint}</p>
          </>
        )}
      </motion.div>
    </motion.main>
  );
}
