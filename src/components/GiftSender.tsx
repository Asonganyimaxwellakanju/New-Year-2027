"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSecondsLeft } from "@/hooks/useMidnight";
import { useOrigin } from "@/hooks/useOrigin";
import { PREVIEW } from "@/lib/lock";
import { tidyName } from "@/lib/recipient";
import { giftLink, whatsAppGift } from "@/lib/share";
import { GoldButton } from "./GoldButton";
import { MakerMark } from "./MakerMark";
import { WhatsAppIcon } from "./WhatsAppIcon";

const quiet =
  "inline-flex min-h-11 cursor-pointer items-center text-xl text-ivory/85 underline decoration-gold/50 underline-offset-4 hover:decoration-gold";

/** For the sender: type a name, press one button. The link stays out of sight. */
export function GiftSender() {
  const origin = useOrigin();
  const [typed, setTyped] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  // On a slow connection a name can be typed before the page is ready to listen.
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (input.current?.value) setTyped(input.current.value);
  }, []);

  const left = useSecondsLeft();
  const ready = origin !== "" && left !== null;
  const name = tidyName(typed);
  const link = giftLink(origin, typed);
  const message = whatsAppGift(origin, typed, left ?? 0);
  const isLocal = /\/\/(localhost|127\.|192\.168\.|10\.)/.test(origin);

  // Lets the keyboard's own send key do the same as the button.
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (ready) window.open(message, "_blank", "noopener,noreferrer");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-lg flex-col justify-center px-6 py-12 text-center">
      <form onSubmit={submit}>
        <h1 className="text-[clamp(2.5rem,10vw,3.5rem)] leading-[1.05] text-balance text-gold-pale italic">
          <label htmlFor="name">Who is this message for?</label>
        </h1>
        <input
          ref={input}
          id="name"
          value={typed}
          onChange={(event) => {
            setTyped(event.target.value);
            setCopyState("idle");
          }}
          onFocus={(event) => event.target.select()}
          maxLength={30}
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="send"
          placeholder="Type their name"
          className="mt-9 block h-17 w-full rounded-[2px] border border-gold/50 bg-paper px-4 text-center text-3xl text-ivory transition-colors placeholder:text-ivory/55 focus:border-gold-pale focus:outline-none"
        />
        {ready ? (
          <GoldButton
            href={message}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 min-h-17 w-full text-2xl"
          >
            <WhatsAppIcon className="size-7" />
            Send on WhatsApp
          </GoldButton>
        ) : (
          <GoldButton disabled className="mt-5 min-h-17 w-full text-2xl opacity-60">
            One moment...
          </GoldButton>
        )}
      </form>

      <p className="mt-6 text-xl leading-snug text-balance">
        WhatsApp will open. Choose {name || "who to send it to"}, then press send.
      </p>

      {left !== null && left > 0 && (
        <p className="mt-4 text-xl leading-snug text-balance text-gold-pale">
          Send it any time. It stays sealed until 00:00 on 1 January.
        </p>
      )}

      {isLocal && (
        <p className="mt-5 text-lg leading-snug text-balance text-gold">
          Just for testing: people can’t open this until the site is online.
        </p>
      )}

      <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-1 border-t border-gold/25 pt-5">
        <a href={`${link}?${PREVIEW}`} target="_blank" rel="noopener" className={quiet}>
          See it first
        </a>
        <button type="button" onClick={copy} className={quiet}>
          <span aria-live="polite">
            {{ idle: "Copy instead", copied: "Copied", failed: "Couldn’t copy" }[copyState]}
          </span>
        </button>
      </div>

      <MakerMark className="mt-10" />
    </main>
  );
}
