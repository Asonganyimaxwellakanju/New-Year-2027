"use client";

import { useSyncExternalStore } from "react";
import { linkOrigin } from "@/lib/site";

const never = () => () => {};

/** The page is static, so its own address is only known in the browser. */
export function useOrigin() {
  return useSyncExternalStore(
    never,
    linkOrigin,
    () => "",
  );
}
