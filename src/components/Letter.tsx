"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { letter, skyHint } from "@/lib/content";
import { whatsAppShare } from "@/lib/share";
import { ceremony } from "@/lib/timeline";
import { FortuneCards } from "./FortuneCards";
import { GoldButton } from "./GoldButton";
import { MakerMark } from "./MakerMark";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface Props {
  onFinale: () => void;
  onFortune: () => void;
  onReplay: () => void;
}

export function Letter({ onFinale, onFortune, onReplay }: Props) {
  const reducedMotion = useReducedMotion();
  // Paragraphs wait their turn at first, but never for someone scrolling ahead.
  const [introduced, setIntroduced] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setIntroduced(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flex w-full flex-col items-center px-7 pb-[max(4rem,env(safe-area-inset-bottom))] text-center">
      <LeadLine text={letter.opening} />

      <div className="mt-12 flex max-w-[35rem] flex-col gap-7 text-[1.35rem] leading-[1.55] text-balance sm:mt-14 sm:gap-8 sm:text-2xl sm:leading-[1.55]">
        {letter.body.map((paragraph, i) => (
          <Appear key={paragraph} delay={introduced ? 0.1 : 2.4 + i * 0.35}>
            <p>{paragraph}</p>
          </Appear>
        ))}
      </div>

      <Appear className="mt-16 sm:mt-20">
        <p className="max-w-[18ch] text-[1.9rem] leading-[1.2] text-balance text-gold-pale italic sm:max-w-none sm:text-[2.4rem]">
          {letter.toast}
        </p>
      </Appear>

      <motion.h2
        className="mt-14 font-display leading-none lining-nums sm:mt-16"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        onViewportEnter={onFinale}
        transition={{ duration: 1.8, ease: ceremony }}
      >
        <span className="text-metal block py-[0.1em] text-[min(8.4vw,4.2rem)] whitespace-nowrap tracking-[0.04em]">
          {letter.finale[0]}
        </span>{" "}
        <span className="text-metal block py-[0.08em] text-[min(22vw,10.5rem)]">
          {letter.finale[1]}
        </span>
      </motion.h2>

      <Appear className="mt-14 sm:mt-16">
        <p className="text-[min(1.5rem,6.2vw)] whitespace-nowrap italic">
          {letter.signature} <span className="not-italic">❤️</span>
        </p>
      </Appear>

      <Appear className="mt-20 w-full sm:mt-24">
        <FortuneCards onTurn={onFortune} />
      </Appear>

      <Appear className="mt-16 flex w-full max-w-sm flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row">
        <GoldButton href={whatsAppShare()} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className="size-5" />
          Share on WhatsApp
        </GoldButton>
        <GoldButton variant="engraved" onClick={onReplay}>
          <RotateCcw aria-hidden size={18} strokeWidth={1.5} />
          Replay
        </GoldButton>
      </Appear>

      {!reducedMotion && (
        <Appear className="mt-8">
          <p className="text-lg text-ivory/75 italic">{skyHint}</p>
        </Appear>
      )}

      <Appear className="mt-14">
        <MakerMark />
      </Appear>
    </div>
  );
}

/** The first sentence is written out word by word, at reading pace. */
function LeadLine({ text }: { text: string }) {
  return (
    <motion.p
      className="max-w-[20ch] text-[2.05rem] leading-[1.17] text-balance text-gold-pale italic sm:max-w-[24ch] sm:text-5xl sm:leading-[1.14]"
      initial="hidden"
      animate="shown"
      transition={{ delayChildren: 1.45, staggerChildren: 0.085 }}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          transition={{ duration: 1.1 }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.p>
  );
}

interface AppearProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

function Appear({ children, className, delay = 0.1 }: AppearProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, duration: 1.4, ease: ceremony }}
    >
      {children}
    </motion.div>
  );
}
