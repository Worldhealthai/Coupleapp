"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Users,
  CalendarHeart,
  Sparkles,
  MessagesSquare,
  Flame,
  Star,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { ClinkMark } from "@/components/ClinkMark";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { PhoneMockup } from "@/components/PhoneMockup";
import { COUPLES, TESTIMONIALS } from "@/lib/data";

const MARQUEE = [
  "Supper clubs",
  "Trail Saturdays",
  "Trivia rivalries",
  "Rooftop nights",
  "Gallery crawls",
  "Cabin weekends",
  "Brunch debates",
  "Pickleball doubles",
  "Wine flights",
  "Live-music runs",
  "Beach days",
  "Game nights",
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
} as const;

export default function Landing() {
  return (
    <main className="relative overflow-x-clip">
      {/* ambient aurora */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden">
        <div className="aurora-blob absolute -left-40 top-0 h-[480px] w-[480px] rounded-full bg-blush-500/[0.17] blur-[130px]" />
        <div className="aurora-blob absolute -right-32 top-40 h-[420px] w-[420px] rounded-full bg-gold-400/[0.1] blur-[130px]" style={{ animationDelay: "-6s" }} />
        <div className="aurora-blob absolute left-1/3 top-96 h-[380px] w-[380px] rounded-full bg-[#7264A6]/[0.14] blur-[130px]" style={{ animationDelay: "-12s" }} />
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <Logo size="sm" />
          <nav className="hidden items-center gap-7 text-sm text-cream/65 md:flex">
            <a href="#how" className="transition-colors hover:text-cream">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-cream">
              Features
            </a>
            <a href="#stories" className="transition-colors hover:text-cream">
              Stories
            </a>
          </nav>
          <div className="flex items-center gap-2.5">
            <Link
              href="/discover"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-cream/75 transition-colors hover:text-cream sm:block"
            >
              Sign in
            </Link>
            <Link
              href="/onboarding"
              className="rounded-full bg-clink-gradient px-5 py-2 text-sm font-semibold text-white shadow-glow-soft transition-transform active:scale-95"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-14 md:grid-cols-[1.05fr,0.95fr] md:gap-6 md:pt-20">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-cream/80"
          >
            <span className="flex h-2 w-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blush-400" />
            </span>
            Now matching couples in Austin
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-[3.4rem] font-semibold leading-[1.01] tracking-tight sm:text-7xl md:text-[5rem]"
          >
            Where great
            <br />
            couples <span className="text-gradient italic">click</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-cream/70"
          >
            Dating apps helped you find each other. Clink helps you two find
            <span className="text-cream"> another couple</span> to laugh with,
            travel with, and split the tasting menu with.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="/onboarding" className="btn-primary px-7 text-base">
              Create your duo — free
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a href="#how" className="btn-ghost text-base">
              See how it works
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream/55"
          >
            {["One profile for two", "2-minute setup", "Free to join"].map(
              (t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-blush-400" />
                  {t}
                </span>
              )
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex items-center gap-3 text-sm text-cream/60"
          >
            <div className="flex -space-x-2.5">
              {COUPLES.slice(0, 4).map((c) => (
                <CoupleAvatar
                  key={c.id}
                  gradient={c.gradient}
                  partnerA={c.partnerA}
                  partnerB={c.partnerB}
                  variant="none"
                  className="h-9 w-9 ring-2 ring-ink"
                  rounded="rounded-full"
                />
              ))}
            </div>
            <span>
              <span className="font-semibold text-cream">2,400+ duos</span>{" "}
              already mingling near you
            </span>
          </motion.div>
        </div>

        {/* device mockup */}
        <div className="relative px-8 sm:px-16 md:px-0">
          <PhoneMockup />
        </div>
      </section>

      {/* Stats band */}
      <motion.section {...reveal} className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 divide-y divide-white/[0.07] rounded-4xl border border-white/10 bg-ink-card/60 backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { n: "2,400+", d: "duos on Clink" },
            { n: "8,900+", d: "double dates planned" },
            { n: "4.9/5", d: "average friend-date rating" },
          ].map((s) => (
            <div key={s.d} className="px-8 py-7 text-center">
              <p className="font-display text-4xl font-semibold text-gold-gradient">
                {s.n}
              </p>
              <p className="mt-1.5 text-sm text-cream/55">{s.d}</p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Marquee */}
      <section className="mt-20 overflow-hidden border-y border-white/[0.06] py-5">
        <div className="animate-marquee flex w-max gap-3">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-cream/70"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-300/80" />
              {m}
            </span>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24">
        <motion.div {...reveal}>
          <p className="label">How Clink works</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Two minutes to set up.{" "}
            <span className="text-gradient">A whole crew to gain.</span>
          </h2>
        </motion.div>

        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {/* connector line */}
          <div className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-10 hidden h-px bg-gradient-to-r from-blush-500/40 via-gold-400/40 to-blush-500/40 md:block" />
          {[
            {
              n: "01",
              t: "Build your duo",
              d: "Both names, a vibe, a few interests. One profile for the two of you — done before the kettle boils.",
            },
            {
              n: "02",
              t: "Meet your matches",
              d: "We surface nearby couples who click with your energy, with a compatibility score for every duo.",
            },
            {
              n: "03",
              t: "Clink glasses IRL",
              d: "Pick a curated plan, invite your match, lock a date. The app's job is to get you off the app.",
            },
          ].map((s, i) => (
            <motion.div
              key={s.n}
              {...reveal}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative rounded-4xl border border-white/10 bg-ink-card p-7"
            >
              <span className="relative z-10 inline-flex h-20 w-20 items-center justify-center rounded-3xl border border-white/10 bg-ink font-display text-2xl font-semibold text-gold-gradient">
                {s.n}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/60">
                {s.d}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24"
      >
        <motion.div {...reveal}>
          <p className="label">Built for pairs</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Everything a friendship needs to{" "}
            <span className="text-gradient">actually happen.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {[
            {
              icon: Users,
              title: "Swipe as a duo",
              body: "One shared profile. You browse together, decide together, match together — no awkward third wheels, ever.",
            },
            {
              icon: MessagesSquare,
              title: "Icebreakers that break ice",
              body: "A fresh conversation starter every day. Tap one and it drafts the message for you — you edit, you send, it flows.",
            },
            {
              icon: CalendarHeart,
              title: "Plans, not pen pals",
              body: "Curated double-date ideas — taco crawls, rooftop nights, trivia leagues — you can send to any match in two taps.",
            },
            {
              icon: Flame,
              title: "Momentum built in",
              body: "Streaks, badges and compatibility scores keep both couples showing up until the friendship holds up on its own.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              {...reveal}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group rounded-4xl border border-white/10 bg-ink-card p-7 transition-colors hover:border-white/20"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-clink-gradient shadow-glow-soft transition-transform group-hover:scale-105">
                <f.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-semibold">{f.title}</h3>
              <p className="mt-2.5 leading-relaxed text-cream/60">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stories */}
      <section
        id="stories"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-24"
      >
        <motion.div {...reveal}>
          <p className="label">From early duos</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            The group chat{" "}
            <span className="text-gradient">writes itself.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.names}
              {...reveal}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col rounded-4xl border border-white/10 bg-ink-card p-7"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-gold-400 text-gold-400"
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-display text-lg leading-relaxed text-cream/85">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <CoupleAvatar
                  gradient={t.gradient}
                  partnerA={t.names.split(" ")[0]}
                  partnerB={t.names.split("& ")[1] ?? "x"}
                  variant="initials"
                  className="h-11 w-11"
                  rounded="rounded-xl"
                />
                <div>
                  <p className="text-sm font-semibold">{t.names}</p>
                  <p className="text-xs text-cream/50">{t.city}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <motion.section {...reveal} className="mx-auto max-w-6xl px-5 pt-24">
        <div className="relative overflow-hidden rounded-5xl bg-clink-gradient p-10 text-center shadow-glow sm:p-16">
          <div className="pointer-events-none absolute -left-10 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
          <ClinkMark
            stroke="rgba(255,255,255,0.16)"
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-72 rotate-12"
          />
          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-6xl">
              Your table just got bigger.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/85">
              Set up your duo in two minutes and meet the couples you keep
              almost-meeting.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-cream transition-transform active:scale-95"
              >
                Create your duo
                <ArrowRight className="h-5 w-5" />
              </Link>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3.5 text-sm font-medium text-white/90">
                <Smartphone className="h-4 w-4" />
                Installs like an app — no store needed
              </span>
            </div>
            <p className="mt-6 flex items-center justify-center gap-1.5 text-sm text-white/70">
              <ShieldCheck className="h-4 w-4" />
              Free during early access · Verified duos only in Discover
            </p>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="mx-auto mt-24 max-w-6xl px-5 pb-12">
        <div className="grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-[1.5fr,1fr,1fr]">
          <div>
            <Logo size="sm" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/50">
              The playful way for couples to meet other couples — and turn
              matches into plans.
            </p>
          </div>
          <div>
            <p className="label mb-4">Product</p>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li><a href="#how" className="transition-colors hover:text-cream">How it works</a></li>
              <li><a href="#features" className="transition-colors hover:text-cream">Features</a></li>
              <li><a href="#stories" className="transition-colors hover:text-cream">Stories</a></li>
              <li><Link href="/discover" className="transition-colors hover:text-cream">Open the app</Link></li>
            </ul>
          </div>
          <div>
            <p className="label mb-4">Company</p>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li><Link href="/privacy" className="transition-colors hover:text-cream">Privacy</Link></li>
              <li><Link href="/terms" className="transition-colors hover:text-cream">Terms</Link></li>
              <li><a href="mailto:hello@clink.social" className="transition-colors hover:text-cream">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-cream/35 sm:flex-row">
          <p>© 2026 Clink. All rights reserved.</p>
          <p>Made for couples who want a bigger table.</p>
        </div>
      </footer>
    </main>
  );
}
