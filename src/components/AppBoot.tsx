"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/store";

/** Runs once per app open: advances the daily streak after hydration. */
export function AppBoot() {
  const hydrated = useApp((s) => s.hydrated);
  const touchStreak = useApp((s) => s.touchStreak);

  useEffect(() => {
    if (hydrated) touchStreak();
  }, [hydrated, touchStreak]);

  return null;
}
