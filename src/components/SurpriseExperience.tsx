"use client";

import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSurpriseSequence, type OpenedBy } from "@/hooks/useSurpriseSequence";
import { after, opening, reveal } from "@/lib/timeline";
import { GoldCanvas, type GoldCanvasHandle } from "./GoldCanvas";
import { GreetingStage } from "./GreetingStage";
import { MusicToggle } from "./MusicToggle";
import { WelcomeStage } from "./WelcomeStage";

/** [seconds after the numerals appear, x, y, size] */
const FIREWORKS = [
  [reveal.fireworks, 0.5, 0.36, 1],
  [reveal.fireworks + 0.55, 0.2, 0.26, 0.7],
  [reveal.fireworks + 0.95, 0.81, 0.22, 0.75],
  [reveal.fireworks + 1.9, 0.34, 0.16, 0.6],
] as const;

export function SurpriseExperience({ recipient = "" }: { recipient?: string }) {
  const reducedMotion = useReducedMotion() ?? false;
  const { stage, lead, open, replay } = useSurpriseSequence(reducedMotion);
  const canvas = useRef<GoldCanvasHandle>(null);
  const envelope = useRef<HTMLDivElement>(null);
  const [lightOrigin, setLightOrigin] = useState("50% 50%");

  const handleOpen = useCallback((by: OpenedBy) => {
    const box = envelope.current?.getBoundingClientRect();
    if (box) setLightOrigin(`${box.left + box.width / 2}px ${box.top + box.height * 0.2}px`);
    open(by);
  }, [open]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0 });
    replay();
  }, [replay]);

  const handleFinale = useCallback(() => {
    canvas.current?.firework(0.24, 0.24, 0.65);
    window.setTimeout(() => canvas.current?.firework(0.78, 0.3, 0.7), 500);
  }, []);

  const handleFortune = useCallback(() => {
    window.setTimeout(() => canvas.current?.firework(0.5, 0.3, 0.9), 700);
  }, []);

  useEffect(() => {
    if (stage === "opening") {
      const timer = window.setTimeout(() => {
        const box = envelope.current?.getBoundingClientRect();
        if (box) canvas.current?.bloom(box.left + box.width / 2, box.top + box.height * 0.2);
      }, (lead + opening.lightWell.delay) * 1000);
      return () => window.clearTimeout(timer);
    }
    if (stage === "reveal") {
      const timers = FIREWORKS.map(([at, x, y, size]) =>
        window.setTimeout(() => canvas.current?.firework(x, y, size), at * 1000),
      );
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }
    if (stage === "letter") {
      // Every tap that isn't on a control sends up a firework.
      const onTap = (event: MouseEvent) => {
        const onControl = event.target instanceof Element && event.target.closest("button, a");
        const selecting = window.getSelection()?.isCollapsed === false;
        if (onControl || selecting) return;
        const size = 0.45 + Math.random() * 0.25;
        canvas.current?.firework(
          event.clientX / window.innerWidth,
          event.clientY / window.innerHeight,
          size,
        );
      };
      window.addEventListener("click", onTap);
      return () => window.removeEventListener("click", onTap);
    }
  }, [stage, lead]);

  const greeting = stage === "reveal" || stage === "letter";

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 h-lvh bg-[radial-gradient(120%_70%_at_50%_108%,#1f160a,transparent_70%)]"
      />
      <GoldCanvas ref={canvas} reducedMotion={reducedMotion} />

      <AnimatePresence mode="wait">
        {greeting ? (
          <GreetingStage
            key="greeting"
            showLetter={stage === "letter"}
            onFinale={handleFinale}
            onFortune={handleFortune}
            onReplay={handleReplay}
          />
        ) : (
          <WelcomeStage
            key="welcome"
            recipient={recipient}
            envelopeRef={envelope}
            opened={stage === "opening"}
            lead={lead}
            onOpen={handleOpen}
          />
        )}
      </AnimatePresence>

      <Flood
        origin={lightOrigin}
        lead={lead}
        phase={greeting ? "clearing" : stage === "opening" ? "rising" : "dark"} />
      {stage === "letter" && (
        // On narrow screens the letter dissolves before it reaches the music control.
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-40 h-21 bg-linear-to-b from-ink from-65% to-transparent lg:hidden"
        />
      )}
      <MusicToggle compact={stage === "letter"} />
    </MotionConfig>
  );
}

interface FloodProps {
  origin: string;
  lead: number;
  phase: "dark" | "rising" | "clearing";
}

/** Golden light that pours from the envelope and covers the change of scene. */
function Flood({ origin, lead, phase }: FloodProps) {
  const rise = { ...after(lead, opening.flood), ease: "easeIn" as const };

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40"
      style={{
        backgroundImage: `radial-gradient(circle at ${origin}, #eab04c, #c98d34 28%, #a86f22 50%, #3d270b 82%, #140d04 110%)`,
        transformOrigin: origin,
      }}
      initial={false}
      animate={{ opacity: phase === "rising" ? 1 : 0 }}
      transition={
        phase === "rising"
          ? rise
          : { duration: phase === "clearing" ? 2.2 : 0, ease: "easeOut" }
      }
    >
      {/* The pale heart cools first, so the light leaves as gold, not grey. */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(circle at ${origin}, #fff0c4, rgb(255 226 150 / 0.55) 16%, transparent 40%)`,
        }}
        initial={false}
        animate={{ opacity: phase === "rising" ? 1 : 0 }}
        transition={
          phase === "rising"
            ? rise
            : { duration: phase === "clearing" ? 0.6 : 0 }
        }
      />
    </motion.div>
  );
}
