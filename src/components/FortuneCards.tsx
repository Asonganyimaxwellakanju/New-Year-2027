"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { fortunes } from "@/lib/content";
import { ceremony } from "@/lib/timeline";

/** Wishes already turned over, so replaying brings a new one. */
let seen: string[] = [];

function deal() {
  let deck = fortunes.wishes.filter((wish) => !seen.includes(wish));
  if (deck.length < 3) {
    seen = [];
    deck = [...fortunes.wishes];
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck.slice(0, 3);
}

/** Laid out at full size and scaled down, so the turned card's text stays crisp. */
const RESTING_SCALE = 0.56;

export function FortuneCards({ onTurn }: { onTurn: () => void }) {
  const [hand] = useState(deal);
  const [chosen, setChosen] = useState<number | null>(null);

  const turn = (index: number) => {
    if (chosen !== null) return;
    seen.push(hand[index]);
    setChosen(index);
    onTurn();
  };

  return (
    <section aria-label={fortunes.invitation} className="flex flex-col items-center">
      <p className="text-[1.7rem] leading-tight text-balance text-gold-pale italic sm:text-3xl">
        {fortunes.invitation}
      </p>

      <div className="relative mt-4 aspect-[5/7] w-[min(60vw,14rem)]">
        {hand.map((wish, i) => {
          const side = i - 1;
          const isChosen = chosen === i;
          const passedOver = chosen !== null && !isChosen;
          return (
            <motion.button
              key={wish}
              type="button"
              aria-label={`Card ${i + 1} of 3`}
              aria-disabled={chosen !== null}
              tabIndex={passedOver ? -1 : 0}
              onClick={() => turn(i)}
              className={`absolute inset-0 rounded-lg perspective-[1200px] ${
                chosen === null ? "cursor-pointer" : "cursor-default"
              } ${passedOver ? "pointer-events-none" : ""}`}
              style={{ zIndex: isChosen ? 10 : i }}
              initial={false}
              animate={
                isChosen
                  ? { x: "0%", y: 0, rotate: 0, scale: 1, opacity: 1 }
                  : {
                      x: `${side * 49}%`,
                      y: Math.abs(side) * 9,
                      rotate: side * 7,
                      scale: RESTING_SCALE,
                      opacity: passedOver ? 0 : 1,
                    }
              }
              whileHover={chosen === null ? { y: -10 } : undefined}
              transition={{ duration: isChosen ? 1.3 : 0.6, ease: ceremony }}
            >
              <motion.span
                className="absolute inset-0 block transform-3d"
                initial={false}
                animate={{ rotateY: isChosen ? 180 : 0 }}
                transition={{ duration: 1.3, ease: ceremony }}
              >
                <CardBack />
                <span className="absolute inset-0 flex rotate-y-180 rounded-lg bg-linear-to-b from-[#fdf5df] to-[#e6cf9c] p-3 shadow-[0_0_60px_rgb(255_214_130/0.28)] backface-hidden">
                  <span
                    aria-hidden
                    className="flex size-full items-center justify-center rounded-[3px] border border-[#a87a34]/60 px-3 text-center text-[min(1.6rem,6.6vw)] leading-[1.2] font-medium text-balance text-[#2f1e08] italic"
                  >
                    {isChosen && wish}
                  </span>
                </span>
              </motion.span>
            </motion.button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        {chosen !== null && hand[chosen]}
      </p>
    </section>
  );
}

/** Black paper with the envelope's gold lattice and its clock, now at midnight. */
function CardBack() {
  return (
    <span className="absolute inset-0 block rounded-lg border-2 border-gold/70 bg-[#17130d] p-3 shadow-[0_10px_24px_rgb(0_0_0/0.6)] backface-hidden">
      <span className="flex size-full items-center justify-center rounded-[3px] border border-gold/50 bg-[repeating-linear-gradient(45deg,rgb(217_181_108/0.28)_0_1px,transparent_1px_12px),repeating-linear-gradient(-45deg,rgb(217_181_108/0.28)_0_1px,transparent_1px_12px)]">
        <svg viewBox="0 0 60 60" aria-hidden className="w-2/5" fill="none" stroke="#d9b56c">
          <circle cx="30" cy="30" r="27" fill="#17130d" strokeWidth="2" />
          <circle cx="30" cy="30" r="23" strokeOpacity="0.5" />
          <path d="M30 30V12" stroke="#f5e3b3" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M30 9.5v3M30 47.5v3M9.5 30h3M47.5 30h3" strokeWidth="1.5" />
        </svg>
      </span>
    </span>
  );
}
