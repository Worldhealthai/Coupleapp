"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, Users, CalendarHeart } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { COUPLES } from "@/lib/data";

const floatCards = COUPLES.slice(0, 3);

export default function Landing() {
  return (
    <main className="relative overflow-hidden">
      {/* ambient blooms */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-blush-500/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-gold-400/20 blur-[120px]" />

      {/* Nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6">
        <Logo />
        <Link
          href="/onboarding"
          className="rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-white/[0.09]"
        >
          Sign in
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-2 md:pt-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-cream/80"
          >
            <Sparkles className="h-4 w-4 text-gold-300" />
            Making couple friends, finally made fun
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
          >
            Where great
            <br />
            couples{" "}
            <span className="text-gradient italic">click</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-md text-lg text-cream/70"
          >
            Dating apps helped you find each other. Clink helps you two find
            <span className="text-cream"> another couple</span> to laugh with,
            travel with, and split the tasting menu with.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/onboarding" className="btn-primary text-base">
              Create your duo
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/discover" className="btn-ghost text-base">
              Peek inside
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex items-center gap-3 text-sm text-cream/60"
          >
            <div className="flex -space-x-2">
              {COUPLES.slice(0, 4).map((c) => (
                <div
                  key={c.id}
                  className={`h-8 w-8 rounded-full bg-gradient-to-br ${c.gradient} ring-2 ring-ink`}
                />
              ))}
            </div>
            <span>
              <span className="font-semibold text-cream">2,400+ duos</span>{" "}
              already mingling near you
            </span>
          </motion.div>
        </div>

        {/* floating couple cards */}
        <div className="relative h-[420px] md:h-[520px]">
          {floatCards.map((c, i) => {
            const pos = [
              "left-2 top-6 rotate-[-7deg]",
              "right-2 top-24 rotate-[6deg]",
              "left-10 bottom-2 rotate-[3deg]",
            ][i];
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                className={`absolute ${pos} w-52 sm:w-60`}
              >
                <div className="glass-strong rounded-4xl p-3 shadow-card">
                  <CoupleAvatar
                    gradient={c.gradient}
                    emoji={c.emoji}
                    partnerA={c.partnerA}
                    partnerB={c.partnerB}
                    className="h-40 w-full"
                    rounded="rounded-3xl"
                    showInitials={false}
                  />
                  <div className="px-1 pb-1 pt-3">
                    <p className="font-display text-lg font-semibold leading-none">
                      {c.partnerA} & {c.partnerB}
                    </p>
                    <p className="mt-1.5 text-xs text-cream/60">{c.tagline}</p>
                    <div className="mt-2 flex items-center gap-1 text-xs text-gold-300">
                      <Heart className="h-3.5 w-3.5 fill-current" />
                      {c.matchScore}% match
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Value props */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Users,
              title: "Match as a pair",
              body: "One profile for both of you. Swipe together, match together — no awkward third wheels.",
            },
            {
              icon: CalendarHeart,
              title: "Actually make plans",
              body: "Curated double-date ideas and local events turn a match into a night out.",
            },
            {
              icon: Sparkles,
              title: "Stay in the spark",
              body: "Daily icebreakers, streaks, and badges keep new friendships from fizzling.",
            },
          ].map((f) => (
            <div key={f.title} className="glass rounded-4xl p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-clink-gradient shadow-glow-soft">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-cream/65">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pb-20">
        <div className="glass-strong overflow-hidden rounded-5xl p-8 sm:p-12">
          <p className="label">How Clink works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
            Two minutes to set up.
            <br />
            <span className="text-gradient">A whole crew to gain.</span>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { n: "01", t: "Build your duo", d: "Add both names, a vibe, and a few interests. That's it." },
              { n: "02", t: "Meet your matches", d: "We surface couples nearby who click with your energy." },
              { n: "03", t: "Clink glasses IRL", d: "Pick an activity, lock a date, and go make some friends." },
            ].map((s) => (
              <div key={s.n} className="relative">
                <span className="font-display text-5xl font-semibold text-gold-gradient">
                  {s.n}
                </span>
                <h4 className="mt-2 text-lg font-semibold">{s.t}</h4>
                <p className="mt-1 text-sm text-cream/60">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/onboarding" className="btn-primary text-base">
              Start your duo — it's free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 mx-auto max-w-6xl px-5 pb-10 text-sm text-cream/40">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <Logo size="sm" />
          <p>Made for couples who want a bigger table. 🥂</p>
        </div>
      </footer>
    </main>
  );
}
