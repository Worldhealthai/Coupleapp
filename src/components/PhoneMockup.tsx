"use client";

import { motion } from "framer-motion";
import {
  Heart,
  X,
  Star,
  Flame,
  Wine,
  CalendarHeart,
  User,
  MapPin,
} from "lucide-react";
import { CoupleAvatar } from "./CoupleAvatar";
import { ClinkBadge, ClinkMark } from "./ClinkMark";

/**
 * A hand-built device mockup showing the Discover screen, with floating
 * product moments (a match, a locked-in plan, a streak) orbiting it.
 * Pure CSS — no images — so it's crisp at every size and theme-perfect.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-fit">
      {/* glow + rings behind the device */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-16 rounded-full bg-blush-500/25 blur-[110px]" />
        <div className="absolute inset-0 rounded-full border border-white/[0.05]" />
        <div className="absolute inset-14 rounded-full border border-white/[0.07]" />
      </div>

      {/* device */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative w-[288px] rounded-[3rem] border border-white/15 bg-[#0B0508] p-2.5 shadow-card sm:w-[300px]"
      >
        <div className="relative overflow-hidden rounded-[2.4rem] bg-ink">
          {/* dynamic island */}
          <div className="absolute left-1/2 top-2.5 z-20 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />

          <div className="px-3.5 pb-4 pt-11">
            {/* mini header */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <ClinkBadge className="h-6 w-6 rounded-lg" />
                <span className="font-display text-sm font-semibold">Clink</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[0.65rem]">
                <Flame className="h-3 w-3 text-gold-400" />
                <span className="font-semibold">12</span>
              </span>
            </div>

            {/* mini swipe card */}
            <div className="relative mt-3 overflow-hidden rounded-3xl border border-white/10 bg-ink-card">
              <CoupleAvatar
                gradient="bg-portrait-sage"
                partnerA="Priya"
                partnerB="Sam"
                variant="stack"
                rounded="rounded-none"
                className="h-[218px] w-full [&_p]:!text-2xl"
              />
              <div className="absolute right-2.5 top-2.5 rounded-full bg-black/40 px-2 py-0.5 text-[0.65rem] font-semibold text-gold-300 backdrop-blur">
                88% match
              </div>
              <div className="border-t border-white/5 px-3 py-2.5">
                <p className="font-display text-[0.85rem] font-semibold leading-tight">
                  Trail miles over happy hours
                </p>
                <p className="mt-1 flex items-center gap-1 text-[0.62rem] text-cream/50">
                  <MapPin className="h-2.5 w-2.5" />
                  Austin, TX · 8 km · Adventurers
                </p>
                <div className="mt-1.5 flex gap-1">
                  {["Hiking", "Camping", "Travel"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[0.58rem] text-cream/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* mini action row */}
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-ink-card text-cream/60">
                <X className="h-4 w-4" />
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow-soft">
                <Heart className="h-5 w-5 fill-current" />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 bg-gold-400/10 text-gold-300">
                <Star className="h-4 w-4" />
              </span>
            </div>

            {/* mini nav */}
            <div className="mt-3.5 flex items-center justify-around rounded-full border border-white/10 bg-ink-card/80 px-3 py-1.5">
              <span className="flex h-6 w-9 items-center justify-center rounded-full bg-clink-gradient">
                <Flame className="h-3 w-3 text-white" />
              </span>
              <Heart className="h-3.5 w-3.5 text-cream/40" />
              <CalendarHeart className="h-3.5 w-3.5 text-cream/40" />
              <User className="h-3.5 w-3.5 text-cream/40" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* floating: match toast */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="absolute -right-6 top-14 sm:-right-20"
      >
        <motion.div
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2.5 rounded-3xl border border-white/10 bg-ink-card/95 p-3 shadow-card backdrop-blur-xl"
        >
          <div className="flex -space-x-2">
            <CoupleAvatar
              gradient="bg-portrait-ember"
              partnerA="L"
              partnerB="M"
              variant="initials"
              className="h-9 w-9 ring-2 ring-ink-card [&_span]:!text-[0.6rem]"
              rounded="rounded-lg"
            />
            <span className="z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-clink-gradient ring-2 ring-ink-card">
              <ClinkMark stroke="#FBEEF2" className="h-3.5 w-5" />
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold leading-none">It&apos;s a match</p>
            <p className="mt-1 text-[0.65rem] text-cream/55">
              You clinked with Lena &amp; Marco
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* floating: plan locked in */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.75 }}
        className="absolute -left-4 bottom-20 sm:-left-16"
      >
        <motion.div
          animate={{ y: [0, -11, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="flex items-center gap-2.5 rounded-3xl border border-white/10 bg-ink-card/95 p-3 shadow-card backdrop-blur-xl"
        >
          <span className="clink-portrait relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-portrait-dusk text-white">
            <Wine className="relative z-10 h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold leading-none">Plan locked in</p>
            <p className="mt-1 text-[0.65rem] text-cream/55">
              Rooftop Sunset Cocktails · Fri 7:30
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* floating: streak pill */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.95 }}
        className="absolute -left-2 top-6 sm:-left-10"
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="flex items-center gap-1.5 rounded-full border border-gold-400/25 bg-ink-card/95 px-3 py-1.5 shadow-card backdrop-blur-xl"
        >
          <Flame className="h-3.5 w-3.5 text-gold-400" />
          <span className="text-xs font-semibold text-gold-200">
            12-day streak
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
