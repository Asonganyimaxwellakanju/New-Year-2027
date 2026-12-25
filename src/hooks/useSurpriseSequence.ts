"use client";

import { useCallback, useEffect, useState } from "react";
import { lead as leads, opening, reveal } from "@/lib/timeline";

/** sealed → opening → reveal → letter, and back to sealed on replay. */
export type Stage = "sealed" | "opening" | "reveal" | "letter";
export type OpenedBy = keyof typeof leads;

export function useSurpriseSequence(reducedMotion: boolean) {
  const [stage, setStage] = useState<Stage>("sealed");
  const [lead, setLead] = useState(leads.clicked);

  useEffect(() => {
    const next: Partial<Record<Stage, [Stage, number]>> = {
      opening: ["reveal", reducedMotion ? 0.6 : lead + opening.end],
      reveal: ["letter", reducedMotion ? 1.8 : reveal.end],
    };
    const step = next[stage];
    if (!step) return;
    const timer = window.setTimeout(() => setStage(step[0]), step[1] * 1000);
    return () => window.clearTimeout(timer);
  }, [stage, lead, reducedMotion]);

  const open = useCallback((by: OpenedBy) => {
    setLead(leads[by]);
    setStage("opening");
  }, []);
  const replay = useCallback(() => setStage("sealed"), []);

  return { stage, lead, open, replay };
}
