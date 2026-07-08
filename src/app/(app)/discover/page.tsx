"use client";

import { useMemo, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
  type PanInfo,
} from "framer-motion";
import { Heart, X, MapPin, BadgeCheck, Sparkles, Star } from "lucide-react";
import { COUPLES, vibeByType } from "@/lib/data";
import type { Couple } from "@/lib/types";
import { useApp } from "@/lib/store";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { Logo } from "@/components/Logo";
import { Confetti } from "@/components/Confetti";
import { clsx } from "@/lib/clsx";
import Link from "next/link";

export default function Discover() {
  const { hydrated, likedIds, passedIds, streak, like, pass } = useApp();
  const [matchWith, setMatchWith] = useState<Couple | null>(null);

  const deck = useMemo(() => {
    const seen = new Set([...likedIds, ...passedIds]);
    return COUPLES.filter((c) => !seen.has(c.id));
  }, [likedIds, passedIds]);

  if (!hydrated) return <DeckSkeleton />;

  const handleLike = (c: Couple) => {
    const { matched } = like(c.id);
    if (matched) setMatchWith(c);
  };

  return (
    <div className="px-4">
      <header className="flex items-center justify-between py-4">
        <Logo size="sm" />
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm">
          <span className="text-base">🔥</span>
          <span className="font-semibold">{streak}</span>
          <span className="text-cream/50">day streak</span>
        </div>
      </header>

      <div className="relative mx-auto mt-2 h-[560px] w-full max-w-sm">
        <AnimatePresence>
          {deck.length === 0 ? (
            <EmptyDeck key="empty" />
          ) : (
            deck
              .slice(0, 3)
              .reverse()
              .map((couple, idx, arr) => {
                const isTop = idx === arr.length - 1;
                const depth = arr.length - 1 - idx;
                return (
                  <SwipeCard
                    key={couple.id}
                    couple={couple}
                    isTop={isTop}
                    depth={depth}
                    onLike={() => handleLike(couple)}
                    onPass={() => pass(couple.id)}
                  />
                );
              })
          )}
        </AnimatePresence>
      </div>

      {/* action buttons */}
      {deck.length > 0 && (
        <div className="mt-6 flex items-center justify-center gap-5">
          <button
            onClick={() => pass(deck[0].id)}
            className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-cream/80 shadow-card transition-transform active:scale-90"
            aria-label="Pass"
          >
            <X className="h-7 w-7" />
          </button>
          <button
            onClick={() => handleLike(deck[0])}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow transition-transform active:scale-90"
            aria-label="Like"
          >
            <Heart className="h-9 w-9 fill-current" />
          </button>
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/30 bg-gold-300/10 text-gold-300 shadow-gold">
            <Star className="h-7 w-7" />
          </div>
        </div>
      )}

      <AnimatePresence>
        {matchWith && (
          <MatchModal couple={matchWith} onClose={() => setMatchWith(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function SwipeCard({
  couple,
  isTop,
  depth,
  onLike,
  onPass,
}: {
  couple: Couple;
  isTop: boolean;
  depth: number;
  onLike: () => void;
  onPass: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-16, 0, 16]);
  const likeOpacity = useTransform(x, [30, 140], [0, 1]);
  const nopeOpacity = useTransform(x, [-140, -30], [1, 0]);
  const [exitX, setExitX] = useState(0);
  const vibe = vibeByType(couple.vibe);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 120) {
      setExitX(400);
      onLike();
    } else if (info.offset.x < -120) {
      setExitX(-400);
      onPass();
    }
  };

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        x,
        rotate: isTop ? rotate : 0,
        zIndex: 10 - depth,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={onDragEnd}
      initial={false}
      animate={{
        scale: 1 - depth * 0.05,
        y: depth * 14,
        opacity: depth > 1 ? 0 : 1,
      }}
      exit={{ x: exitX, opacity: 0, transition: { duration: 0.25 } }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="glass-strong relative h-full w-full overflow-hidden rounded-5xl shadow-card">
        <CoupleAvatar
          gradient={couple.gradient}
          emoji={couple.emoji}
          partnerA={couple.partnerA}
          partnerB={couple.partnerB}
          className="h-[62%] w-full"
          rounded="rounded-none"
          showInitials={false}
        />

        {/* like / nope stamps */}
        {isTop && (
          <>
            <motion.div
              style={{ opacity: likeOpacity }}
              className="absolute left-5 top-6 rotate-[-14deg] rounded-xl border-4 border-emerald-400 px-3 py-1 text-2xl font-extrabold uppercase tracking-wider text-emerald-400"
            >
              Clink
            </motion.div>
            <motion.div
              style={{ opacity: nopeOpacity }}
              className="absolute right-5 top-6 rotate-[14deg] rounded-xl border-4 border-rose-500 px-3 py-1 text-2xl font-extrabold uppercase tracking-wider text-rose-500"
            >
              Nope
            </motion.div>
          </>
        )}

        {/* match score pill */}
        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/40 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur">
          <Heart className="h-3.5 w-3.5 fill-gold-300 text-gold-300" />
          {couple.matchScore}%
        </div>

        {/* info panel */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/95 to-transparent px-5 pb-6 pt-16">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-2xl font-semibold">
              {couple.partnerA} & {couple.partnerB}
            </h2>
            {couple.verified && (
              <BadgeCheck className="h-5 w-5 text-blush-300" />
            )}
          </div>
          <p className="mt-0.5 text-sm text-cream/70">{couple.tagline}</p>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-cream/55">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {couple.city} · {couple.distanceKm} km
            </span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" />
              {vibe.emoji} {couple.vibe}
            </span>
            <span>💞 {couple.togetherYears} yrs together</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {couple.interests.slice(0, 4).map((i) => (
              <span
                key={i}
                className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-cream/85"
              >
                {i}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MatchModal({
  couple,
  onClose,
}: {
  couple: Couple;
  onClose: () => void;
}) {
  const { profile } = useApp();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
    >
      <Confetti />
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.8, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="glass-strong relative z-10 w-full max-w-sm rounded-5xl p-7 text-center shadow-card"
      >
        <p className="label text-blush-300">It's a match</p>
        <h2 className="mt-2 font-display text-4xl font-semibold">
          You <span className="text-gradient">clinked!</span> 🥂
        </h2>

        <div className="my-6 flex items-center justify-center gap-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-clink-gradient text-4xl shadow-glow">
            {profile.emoji || "💞"}
          </div>
          <span className="text-3xl">🥂</span>
          <div
            className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${couple.gradient} text-4xl shadow-glow`}
          >
            {couple.emoji}
          </div>
        </div>

        <p className="text-cream/70">
          {profile.partnerA || "You two"} & {couple.partnerA} &amp; {couple.partnerB}{" "}
          are ready to make plans.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link href="/matches" className="btn-primary w-full">
            Send an icebreaker
          </Link>
          <button onClick={onClose} className="btn-ghost w-full">
            Keep browsing
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function EmptyDeck() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong flex h-full flex-col items-center justify-center rounded-5xl p-8 text-center"
    >
      <div className="text-6xl">🥂</div>
      <h2 className="mt-4 font-display text-2xl font-semibold">
        You've met everyone nearby
      </h2>
      <p className="mt-2 text-sm text-cream/60">
        New couples join Clink every day. Widen your distance or check back
        soon — your crew is growing.
      </p>
      <Link href="/matches" className="btn-primary mt-6">
        See your matches
      </Link>
    </motion.div>
  );
}

function DeckSkeleton() {
  return (
    <div className="px-4">
      <div className="flex items-center justify-between py-4">
        <Logo size="sm" />
      </div>
      <div className="mx-auto mt-2 h-[560px] w-full max-w-sm animate-pulse rounded-5xl bg-white/[0.04]" />
    </div>
  );
}
