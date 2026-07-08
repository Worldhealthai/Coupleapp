"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BadgeCheck, Pencil, Flame, Heart, Bookmark, Lock } from "lucide-react";
import { BADGES } from "@/lib/data";
import { useApp } from "@/lib/store";
import { clsx } from "@/lib/clsx";

export default function Profile() {
  const {
    hydrated,
    profile,
    matchedIds,
    savedActivityIds,
    streak,
    earnedBadges,
    reset,
  } = useApp();

  if (!hydrated) return <div className="px-4 pt-6 text-cream/50">Loading…</div>;

  const hasProfile = profile.partnerA && profile.partnerB;

  return (
    <div className="px-4">
      <header className="flex items-center justify-between py-4">
        <h1 className="font-display text-3xl font-semibold">Us</h1>
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-cream/80 transition-colors hover:bg-white/[0.08]"
        >
          <Pencil className="h-4 w-4" />
          Edit
        </Link>
      </header>

      {/* profile hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong overflow-hidden rounded-5xl"
      >
        <div className="relative h-24 bg-clink-gradient">
          <div className="pointer-events-none absolute -left-6 top-2 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
        </div>
        <div className="px-5 pb-5">
          <div className="-mt-10 flex items-end gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border-4 border-ink bg-ink-card text-4xl shadow-card">
              {profile.emoji || "💞"}
            </div>
            <div className="pb-1">
              <div className="flex items-center gap-1.5">
                <h2 className="font-display text-2xl font-semibold">
                  {hasProfile ? `${profile.partnerA} & ${profile.partnerB}` : "Your duo"}
                </h2>
                {profile.verified && (
                  <BadgeCheck className="h-5 w-5 text-blush-300" />
                )}
              </div>
              <p className="text-sm text-cream/55">
                {profile.city || "Add your city"}
              </p>
            </div>
          </div>

          {!hasProfile && (
            <Link href="/onboarding" className="btn-primary mt-4 w-full">
              Complete your profile
            </Link>
          )}

          {profile.vibe && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-3 py-1.5 text-sm">
              ✨ {profile.vibe}
              <span className="text-cream/40">·</span>
              {profile.togetherYears} yrs together
            </div>
          )}

          {profile.interests.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {profile.interests.map((i) => (
                <span key={i} className="chip text-xs">
                  {i}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* stats */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <Stat icon={Flame} label="Streak" value={streak} tint="text-orange-400" />
        <Stat
          icon={Heart}
          label="Matches"
          value={matchedIds.length}
          tint="text-blush-400"
        />
        <Stat
          icon={Bookmark}
          label="Saved"
          value={savedActivityIds.length}
          tint="text-gold-300"
        />
      </div>

      {/* streak nudge */}
      <div className="glass mt-5 flex items-center gap-4 rounded-4xl p-4">
        <div className="text-3xl">🔥</div>
        <div className="flex-1">
          <p className="font-semibold">Keep the spark going</p>
          <p className="text-sm text-cream/55">
            Open Clink daily to grow your streak and unlock the “On Fire” badge.
          </p>
        </div>
      </div>

      {/* badges */}
      <section className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold">Badges</h3>
          <span className="text-sm text-cream/50">
            {earnedBadges.length}/{BADGES.length}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {BADGES.map((b) => {
            const earned = earnedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={clsx(
                  "relative rounded-3xl border p-4 text-center transition-all",
                  earned
                    ? "border-transparent bg-white/[0.06] shadow-glow-soft"
                    : "border-white/10 bg-white/[0.02]"
                )}
              >
                <div
                  className={clsx(
                    "text-4xl",
                    !earned && "opacity-30 grayscale"
                  )}
                >
                  {b.emoji}
                </div>
                <p
                  className={clsx(
                    "mt-2 text-xs font-semibold",
                    earned ? "text-cream" : "text-cream/40"
                  )}
                >
                  {b.name}
                </p>
                {!earned && (
                  <Lock className="absolute right-2 top-2 h-3.5 w-3.5 text-cream/30" />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* footer actions */}
      <div className="mt-8 mb-4">
        <button
          onClick={() => {
            if (confirm("Reset your Clink profile and matches? This can't be undone.")) {
              reset();
            }
          }}
          className="w-full rounded-full border border-white/10 bg-white/[0.02] py-3 text-sm font-semibold text-cream/50 transition-colors hover:bg-white/[0.05]"
        >
          Reset demo data
        </button>
        <p className="mt-3 text-center text-xs text-cream/30">
          Clink · a prototype 🥂
        </p>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  tint: string;
}) {
  return (
    <div className="glass rounded-3xl p-4 text-center">
      <Icon className={clsx("mx-auto h-5 w-5", tint)} />
      <p className="mt-1.5 font-display text-2xl font-semibold">{value}</p>
      <p className="text-xs text-cream/50">{label}</p>
    </div>
  );
}
