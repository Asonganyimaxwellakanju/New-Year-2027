"use client";

import { Pause, Play } from "lucide-react";
import { useMusicBox } from "@/hooks/useMusicBox";

/** Music never starts by itself; this control stays within reach throughout. */
export function MusicToggle({ compact }: { compact: boolean }) {
  const { playing, toggle } = useMusicBox();
  const Icon = playing ? Pause : Play;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-50 flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-gold/30 bg-ink/80 px-3.5 text-base text-gold-pale transition-colors duration-500 hover:border-gold/80 sm:top-6 sm:right-6"
    >
      <Icon aria-hidden size={15} strokeWidth={1.5} />
      <span className={compact ? "hidden lg:inline" : undefined}>Music</span>
    </button>
  );
}
