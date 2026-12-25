"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** The page is static, so its own address is only known in the browser. */
export function useOrigin() {
  return useSyncExternalStore(
    never,
    () => window.location.origin,
    () => "",
  );
}
