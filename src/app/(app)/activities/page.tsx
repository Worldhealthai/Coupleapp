"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, ChevronRight, Clock3, RefreshCw, Sparkles } from "lucide-react";
import { ACTIVITIES, ICEBREAKERS } from "@/lib/data";
import type { Activity } from "@/lib/types";
import { useApp } from "@/lib/store";
import { useToasts } from "@/lib/toast";
import { categoryIcon } from "@/components/activityIcons";
import { ActivitySheet } from "@/components/ActivitySheet";
import { clsx } from "@/lib/clsx";

const CATEGORIES = [
  "All",
  "Saved",
  "Date Night",
  "Foodie",
  "Outdoors",
  "Game Night",
  "Night Out",
  "Wellness",
];

export default function Activities() {
  const { hydrated, savedActivityIds, toggleSavedActivity } = useApp();
  const pushToast = useToasts((s) => s.push);
  const [cat, setCat] = useState("All");
  const [iceIdx, setIceIdx] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [openActivity, setOpenActivity] = useState<Activity | null>(null);

  useEffect(() => {
    setMounted(true);
    const day = Math.floor(Date.now() / 86400000);
    setIceIdx(day % ICEBREAKERS.length);
  }, []);

  if (!hydrated) return <div className="px-4 pt-6 text-cream/50">Loading…</div>;

  const list =
    cat === "All"
      ? ACTIVITIES
      : cat === "Saved"
        ? ACTIVITIES.filter((a) => savedActivityIds.includes(a.id))
        : ACTIVITIES.filter((a) => a.category === cat);

  return (
    <div className="px-4">
      <header className="py-4">
        <h1 className="font-display text-3xl font-semibold">Plans</h1>
        <p className="text-sm text-cream/55">Turn a match into a night out.</p>
      </header>

      {/* Daily icebreaker */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-6 overflow-hidden rounded-4xl bg-clink-gradient p-5 shadow-glow"
      >
        <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/20 blur-2xl" />
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5" /> Today's icebreaker
          </span>
          <button
            onClick={() => setIceIdx((i) => (i + 1) % ICEBREAKERS.length)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-black/20 text-white active:scale-90"
            aria-label="Shuffle icebreaker"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-3 font-display text-xl font-semibold leading-snug text-white">
          {mounted ? ICEBREAKERS[iceIdx] : ICEBREAKERS[0]}
        </p>
        <p className="mt-2 text-sm text-white/75">
          Drop it in a match's chat to get the conversation going.
        </p>
      </motion.div>

      {/* category filter */}
      <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={clsx(
              "chip shrink-0 whitespace-nowrap",
              cat === c && "chip-active"
            )}
          >
            {c === "Saved" ? `Saved${savedActivityIds.length ? ` · ${savedActivityIds.length}` : ""}` : c}
          </button>
        ))}
      </div>

      {list.length === 0 && (
        <div className="rounded-4xl border border-white/10 bg-ink-card p-8 text-center">
          <Bookmark className="mx-auto h-7 w-7 text-cream/40" />
          <p className="mt-3 font-display text-lg font-semibold">
            Nothing saved yet
          </p>
          <p className="mt-1 text-sm text-cream/55">
            Tap the bookmark on any plan to keep it here.
          </p>
        </div>
      )}

      {/* activities grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {list.map((a, i) => {
          const saved = savedActivityIds.includes(a.id);
          const Icon = categoryIcon(a.category);
          return (
            <motion.button
              key={a.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setOpenActivity(a)}
              className="overflow-hidden rounded-4xl border border-white/10 bg-ink-card text-left transition-colors hover:border-white/20 active:scale-[0.99]"
            >
              <div
                className={clsx(
                  "clink-portrait relative flex h-24 items-center px-5",
                  a.gradient
                )}
              >
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSavedActivity(a.id);
                    pushToast(saved ? "Removed from saved plans" : "Saved to your plans");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleSavedActivity(a.id);
                    }
                  }}
                  className={clsx(
                    "absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors",
                    saved ? "bg-white text-blush-600" : "bg-black/25 text-white"
                  )}
                  aria-label={saved ? "Unsave" : "Save"}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={saved ? "currentColor" : "none"}
                  />
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-cream/50">
                  <span className="rounded-full bg-white/10 px-2 py-0.5">
                    {a.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-3 w-3" />
                    {a.duration}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold leading-tight">
                    {a.title}
                  </h3>
                  <ChevronRight className="h-4 w-4 shrink-0 text-cream/35" />
                </div>
                <p className="mt-1 text-sm text-cream/60">{a.blurb}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <ActivitySheet
        activity={openActivity}
        onClose={() => setOpenActivity(null)}
      />
    </div>
  );
}
