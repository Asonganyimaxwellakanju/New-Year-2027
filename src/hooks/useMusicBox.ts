"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MusicBox } from "@/lib/musicBox";

export function useMusicBox() {
  const box = useRef<MusicBox | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    if (playing) {
      box.current?.pause();
    } else {
      box.current ??= new MusicBox();
      void box.current.play();
    }
    setPlaying(!playing);
  }, [playing]);

  // Go quiet when the visitor leaves the tab, and pick up when they return.
  useEffect(() => {
    if (!playing) return;
    const onVisibility = () => {
      if (document.hidden) box.current?.pause();
      else void box.current?.play();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(
    () => () => {
      box.current?.dispose();
      box.current = null;
    },
    [],
  );

  return { playing, toggle };
}
