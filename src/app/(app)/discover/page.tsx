"use client";

import { useMemo, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
  type PanInfo,
} from "framer-motion";
import {
  Heart,
  X,
  MapPin,
  BadgeCheck,
  Sparkles,
  Star,
  Flame,
  Clock3,
  RotateCcw,
  ChevronUp,
} from "lucide-react";
import { COUPLES, vibeByType } from "@/lib/data";
import type { Couple } from "@/lib/types";
import { useApp } from "@/lib/store";
import { useToasts } from "@/lib/toast";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { Logo } from "@/components/Logo";
import { Confetti } from "@/components/Confetti";
import { ClinkMark } from "@/components/ClinkMark";
import { Sheet } from "@/components/Sheet";
import Link from "next/link";

export default function Discover() {
  const { hydrated, likedIds, passedIds, streak, history, like, pass, undo } =
    useApp();
  const pushToast = useToasts((s) => s.push);
  const [matchWith, setMatchWith] = useState<Couple | null>(null);
  const [detailCouple, setDetailCouple] = useState<Couple | null>(null);

  const deck = useMemo(() => {
    const seen = new Set([...likedIds, ...passedIds]);
    return COUPLES.filter((c) => !seen.has(c.id));
  }, [likedIds, passedIds]);

  if (!hydrated) return <DeckSkeleton />;

  const handleLike = (c: Couple) => {
    setDetailCouple(null);
    const { matched } = like(c.id);
    if (matched) setMatchWith(c);
  };

  const handlePass = (c: Couple) => {
    setDetailCouple(null);
    pass(c.id);
  };

  const handleUndo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    const c = COUPLES.find((x) => x.id === last.id);
    undo();
    if (c) pushToast(`Brought ${c.partnerA} & ${c.partnerB} back`);
  };

  return (
    <div className="px-4">
      <header className="flex items-center justify-between py-4">
        <Logo size="sm" />
        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm">
          <Flame className="h-4 w-4 text-gold-400" />
          <span className="font-semibold">{streak}</span>
          <span className="text-cream/45">day streak</span>
        </div>
      </header>

      <div className="relative mx-auto mt-1 h-[540px] w-full max-w-sm">
        <AnimatePresence>
          {deck.length === 0 ? (
            <EmptyDeck key="empty" canUndo={history.length > 0} onUndo={handleUndo} />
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
                    onPass={() => handlePass(couple)}
                    onDetail={() => setDetailCouple(couple)}
                  />
                );
              })
          )}
        </AnimatePresence>
      </div>

      {deck.length > 0 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={handleUndo}
            disabled={history.length === 0}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-ink-card text-gold-300 shadow-lift transition-transform active:scale-90 disabled:opacity-30"
            aria-label="Undo last swipe"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            onClick={() => handlePass(deck[0])}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-ink-card text-cream/70 shadow-lift transition-transform active:scale-90"
            aria-label="Pass"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={() => handleLike(deck[0])}
            className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow transition-transform active:scale-90"
            aria-label="Like"
          >
            <Heart className="h-8 w-8 fill-current" />
          </button>
          <button
            onClick={() => handleLike(deck[0])}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300 shadow-gold transition-transform active:scale-90"
            aria-label="Priority like"
          >
            <Star className="h-6 w-6" />
          </button>
        </div>
      )}

      {/* full couple profile sheet */}
      <Sheet open={!!detailCouple} onClose={() => setDetailCouple(null)}>
        {detailCouple && (
          <CoupleDetail
            couple={detailCouple}
            onLike={() => handleLike(detailCouple)}
            onPass={() => handlePass(detailCouple)}
          />
        )}
      </Sheet>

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
  onDetail,
}: {
  couple: Couple;
  isTop: boolean;
  depth: number;
  onLike: () => void;
  onPass: () => void;
  onDetail: () => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-14, 0, 14]);
  const likeOpacity = useTransform(x, [30, 140], [0, 1]);
  const nopeOpacity = useTransform(x, [-140, -30], [1, 0]);
  const [exitX, setExitX] = useState(0);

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
      style={{ x, rotate: isTop ? rotate : 0, zIndex: 10 - depth }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={onDragEnd}
      initial={false}
      animate={{
        scale: 1 - depth * 0.045,
        y: depth * 12,
        opacity: depth > 1 ? 0 : 1,
      }}
      exit={{ x: exitX, opacity: 0, transition: { duration: 0.25 } }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-5xl border border-white/10 bg-ink-card shadow-card">
        <CoupleAvatar
          gradient={couple.gradient}
          partnerA={couple.partnerA}
          partnerB={couple.partnerB}
          variant="stack"
          className="w-full min-h-0 flex-1"
          rounded="rounded-none"
        />

        {isTop && (
          <>
            <motion.div
              style={{ opacity: likeOpacity }}
              className="absolute left-5 top-6 rotate-[-12deg] rounded-xl border-[3px] border-emerald-400 px-3 py-1 text-xl font-extrabold uppercase tracking-wider text-emerald-400"
            >
              Clink
            </motion.div>
            <motion.div
              style={{ opacity: nopeOpacity }}
              className="absolute right-5 top-6 rotate-[12deg] rounded-xl border-[3px] border-rose-500 px-3 py-1 text-xl font-extrabold uppercase tracking-wider text-rose-500"
            >
              Nope
            </motion.div>
          </>
        )}

        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
          <span className="text-gold-300">{couple.matchScore}%</span>
          <span className="text-white/60">match</span>
        </div>

        {couple.verified && (
          <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
            <BadgeCheck className="h-3.5 w-3.5 text-blush-300" />
            Verified
          </div>
        )}

        {/* info panel */}
        <div className="relative border-t border-white/5 bg-ink-card px-5 pb-3 pt-4">
          <p className="font-display text-lg font-semibold leading-snug text-cream">
            {couple.tagline}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-cream/55">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {couple.city} · {couple.distanceKm} km
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" />
              {couple.vibe}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-3.5 w-3.5" />
              {couple.togetherYears} yrs together
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {couple.interests.slice(0, 4).map((i) => (
              <span
                key={i}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-cream/85"
              >
                {i}
              </span>
            ))}
          </div>

          <button
            onClick={onDetail}
            className="mt-2.5 flex w-full items-center justify-center gap-1 py-1.5 text-xs font-semibold text-cream/45 transition-colors hover:text-cream/70"
          >
            <ChevronUp className="h-3.5 w-3.5" />
            More about {couple.partnerA} & {couple.partnerB}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function CoupleDetail({
  couple,
  onLike,
  onPass,
}: {
  couple: Couple;
  onLike: () => void;
  onPass: () => void;
}) {
  const vibe = vibeByType(couple.vibe);
  return (
    <div className="-mt-8">
      <CoupleAvatar
        gradient={couple.gradient}
        partnerA={couple.partnerA}
        partnerB={couple.partnerB}
        variant="stack"
        rounded="rounded-t-[2rem]"
        className="h-52 w-full"
      />
      <div className="px-5 pt-4">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-2xl font-semibold">
            {couple.partnerA} & {couple.partnerB}
          </h2>
          {couple.verified && <BadgeCheck className="h-5 w-5 text-blush-300" />}
        </div>
        <p className="mt-0.5 text-sm text-cream/60">{couple.tagline}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-cream/55">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {couple.city} · {couple.distanceKm} km away
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold-300" />
            {vibe.type}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" />
            {couple.togetherYears} yrs together
          </span>
        </div>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/75">
          {couple.bio}
        </p>

        <p className="label mb-2 mt-5">Into</p>
        <div className="flex flex-wrap gap-2">
          {couple.interests.map((i) => (
            <span key={i} className="chip text-xs">
              {i}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-2.5">
          <button onClick={onPass} className="btn-ghost flex-1">
            <X className="h-5 w-5" />
            Pass
          </button>
          <button onClick={onLike} className="btn-primary flex-1">
            <Heart className="h-5 w-5 fill-current" />
            Clink
          </button>
        </div>
      </div>
    </div>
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
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.85, y: 24, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="glass-strong relative z-10 w-full max-w-sm rounded-5xl p-7 text-center shadow-card"
      >
        <p className="label text-blush-300">It's a match</p>
        <h2 className="mt-2 font-display text-4xl font-semibold text-cream">
          You clinked.
        </h2>

        <div className="my-7 flex items-center justify-center gap-3">
          <CoupleAvatar
            gradient={profile.theme || "bg-portrait-rose"}
            partnerA={profile.partnerA || "Yo"}
            partnerB={profile.partnerB || "u"}
            variant="initials"
            rounded="rounded-2xl"
            className="h-20 w-20 shadow-glow"
          />
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow-soft">
            <ClinkMark stroke="#FBEEF2" className="h-5 w-6" />
          </span>
          <CoupleAvatar
            gradient={couple.gradient}
            partnerA={couple.partnerA}
            partnerB={couple.partnerB}
            variant="initials"
            rounded="rounded-2xl"
            className="h-20 w-20 shadow-glow"
          />
        </div>

        <p className="text-cream/70">
          You and {couple.partnerA} &amp; {couple.partnerB} are ready to make
          plans.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link
            href={`/matches?open=${couple.id}`}
            className="btn-primary w-full"
          >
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

function EmptyDeck({
  canUndo,
  onUndo,
}: {
  canUndo: boolean;
  onUndo: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex h-full flex-col items-center justify-center rounded-5xl border border-white/10 bg-ink-card p-8 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-clink-gradient shadow-glow">
        <ClinkMark stroke="#FBEEF2" className="h-7 w-9" />
      </div>
      <h2 className="mt-5 font-display text-2xl font-semibold">
        You've met everyone nearby
      </h2>
      <p className="mt-2 text-sm text-cream/60">
        New couples join Clink every day. Widen your distance or check back
        soon — your crew is growing.
      </p>
      <Link href="/matches" className="btn-primary mt-6">
        See your matches
      </Link>
      {canUndo && (
        <button
          onClick={onUndo}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300"
        >
          <RotateCcw className="h-4 w-4" />
          Undo last swipe
        </button>
      )}
    </motion.div>
  );
}

function DeckSkeleton() {
  return (
    <div className="px-4">
      <div className="flex items-center justify-between py-4">
        <Logo size="sm" />
      </div>
      <div className="mx-auto mt-1 h-[540px] w-full max-w-sm animate-pulse rounded-5xl bg-white/[0.04]" />
    </div>
  );
}
