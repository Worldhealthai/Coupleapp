"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { useApp } from "@/lib/store";
import { ALL_INTERESTS, VIBES } from "@/lib/data";
import type { VibeType } from "@/lib/types";
import { clsx } from "@/lib/clsx";

const THEMES = [
  { key: "bg-portrait-rose", label: "Rose" },
  { key: "bg-portrait-ember", label: "Ember" },
  { key: "bg-portrait-dusk", label: "Dusk" },
  { key: "bg-portrait-clay", label: "Clay" },
  { key: "bg-portrait-sage", label: "Sage" },
  { key: "bg-portrait-slate", label: "Slate" },
  { key: "bg-portrait-bronze", label: "Bronze" },
  { key: "bg-portrait-indigo", label: "Indigo" },
];

const STEPS = ["Names", "Vibe", "Interests", "Location", "Ready"];

export default function Onboarding() {
  const router = useRouter();
  const { profile, updateProfile, completeOnboarding, earnBadge } = useApp();
  const [step, setStep] = useState(0);

  const [a, setA] = useState(profile.partnerA);
  const [b, setB] = useState(profile.partnerB);
  const [theme, setTheme] = useState(profile.theme || "bg-portrait-rose");
  const [vibe, setVibe] = useState<VibeType | null>(profile.vibe);
  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [city, setCity] = useState(profile.city || "Austin, TX");
  const [distance, setDistance] = useState(profile.maxDistanceKm || 40);
  const [years, setYears] = useState(profile.togetherYears || 1);

  const canNext = useMemo(() => {
    if (step === 0) return a.trim().length > 0 && b.trim().length > 0;
    if (step === 1) return !!vibe;
    if (step === 2) return interests.length >= 3;
    if (step === 3) return city.trim().length > 0;
    return true;
  }, [step, a, b, vibe, interests, city]);

  const toggleInterest = (i: string) =>
    setInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );

  const finish = () => {
    updateProfile({
      partnerA: a.trim(),
      partnerB: b.trim(),
      theme,
      vibe,
      interests,
      city: city.trim(),
      maxDistanceKm: distance,
      togetherYears: years,
      bio: "",
    });
    earnBadge("b6");
    completeOnboarding();
    router.push("/discover");
  };

  const next = () => (step < STEPS.length - 1 ? setStep((s) => s + 1) : finish());
  const back = () => (step > 0 ? setStep((s) => s - 1) : router.push("/"));

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <main className="relative mx-auto flex min-h-dvh max-w-lg flex-col px-5 pb-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blush-500/15 blur-[120px]" />

      <div className="relative z-10 flex items-center justify-between py-6">
        <button
          onClick={back}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-cream/80 transition-colors hover:bg-white/[0.09]"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Logo size="sm" />
        <span className="text-sm text-cream/50">
          {step + 1}/{STEPS.length}
        </span>
      </div>

      <div className="relative z-10 mb-8 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-clink-gradient"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      <div className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.22 }}
          >
            {step === 0 && (
              <StepShell
                kicker="Nice to meet you two"
                title="Who's the duo?"
                sub="Just first names — this is how other couples will know you."
              >
                <div className="space-y-4">
                  <Field label="Partner one">
                    <input
                      autoFocus
                      value={a}
                      onChange={(e) => setA(e.target.value)}
                      placeholder="e.g. Maya"
                      className="input"
                    />
                  </Field>
                  <Field label="Partner two">
                    <input
                      value={b}
                      onChange={(e) => setB(e.target.value)}
                      placeholder="e.g. Jordan"
                      className="input"
                    />
                  </Field>

                  <div className="pt-2">
                    <p className="label mb-3">Pick your card look</p>
                    <div className="grid grid-cols-4 gap-2.5">
                      {THEMES.map((t) => (
                        <button
                          key={t.key}
                          onClick={() => setTheme(t.key)}
                          className={clsx(
                            "clink-portrait relative aspect-square overflow-hidden rounded-2xl transition-all",
                            t.key,
                            theme === t.key
                              ? "ring-2 ring-cream ring-offset-2 ring-offset-ink"
                              : "opacity-80 hover:opacity-100"
                          )}
                          aria-label={t.label}
                        >
                          {theme === t.key && (
                            <span className="absolute inset-0 z-10 flex items-center justify-center">
                              <Check className="h-5 w-5 text-white drop-shadow" />
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </StepShell>
            )}

            {step === 1 && (
              <StepShell
                kicker="Your energy"
                title="What's your vibe?"
                sub="Pick the one that fits you two best. You can change it later."
              >
                <div className="grid grid-cols-2 gap-3">
                  {VIBES.map((v) => {
                    const active = vibe === v.type;
                    return (
                      <button
                        key={v.type}
                        onClick={() => setVibe(v.type)}
                        className={clsx(
                          "clink-portrait relative overflow-hidden rounded-3xl border p-4 text-left transition-all",
                          active
                            ? `${v.gradient} border-transparent shadow-glow-soft`
                            : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                        )}
                      >
                        <div className="relative z-10">
                          <p className="font-display text-lg font-semibold leading-tight">
                            {v.type}
                          </p>
                          <p
                            className={clsx(
                              "mt-1 text-xs",
                              active ? "text-white/85" : "text-cream/55"
                            )}
                          >
                            {v.blurb}
                          </p>
                        </div>
                        {active && (
                          <span className="absolute right-3 top-3 z-10 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/25">
                            <Check className="h-4 w-4 text-white" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </StepShell>
            )}

            {step === 2 && (
              <StepShell
                kicker="The fun part"
                title="What do you love doing?"
                sub={`Choose at least 3 — ${interests.length} selected.`}
              >
                <div className="flex flex-wrap gap-2">
                  {ALL_INTERESTS.map((i) => (
                    <button
                      key={i}
                      onClick={() => toggleInterest(i)}
                      className={clsx(
                        "chip text-[0.9rem]",
                        interests.includes(i) && "chip-active"
                      )}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </StepShell>
            )}

            {step === 3 && (
              <StepShell
                kicker="Keep it local"
                title="Where are you two based?"
                sub="We'll show you couples nearby first."
              >
                <div className="space-y-6">
                  <Field label="Your city">
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
                      <input
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="input pl-11"
                      />
                    </div>
                  </Field>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="label">Max distance</p>
                      <span className="text-sm font-semibold text-gold-300">
                        {distance} km
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={100}
                      step={5}
                      value={distance}
                      onChange={(e) => setDistance(Number(e.target.value))}
                      className="range"
                    />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="label">Years together</p>
                      <span className="text-sm font-semibold text-gold-300">
                        {years} {years === 1 ? "year" : "years"}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={25}
                      step={1}
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="range"
                    />
                  </div>
                </div>
              </StepShell>
            )}

            {step === 4 && (
              <StepShell
                kicker="You're all set"
                title={`${a} & ${b}, welcome to Clink`}
                sub="Here's how other couples will see you."
              >
                <div className="glass-strong overflow-hidden rounded-4xl p-3">
                  <CoupleAvatar
                    gradient={theme}
                    partnerA={a || "You"}
                    partnerB={b || "Two"}
                    variant="stack"
                    rounded="rounded-3xl"
                    className="h-52 w-full"
                  />
                  <div className="px-2 pb-1 pt-4">
                    <p className="text-sm text-cream/60">
                      {city}
                      {vibe ? ` · ${vibe}` : ""} · {years}{" "}
                      {years === 1 ? "yr" : "yrs"} together
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {interests.slice(0, 6).map((i) => (
                        <span key={i} className="chip text-xs">
                          {i}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-6 text-center text-sm text-cream/50">
                  Tap below and we'll find your first matches.
                </p>
              </StepShell>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-ink via-ink/95 to-transparent px-5 pb-6 pt-8">
        <div className="mx-auto max-w-lg">
          <button
            onClick={next}
            disabled={!canNext}
            className="btn-primary w-full text-base"
          >
            {step === STEPS.length - 1 ? "Enter Clink" : "Continue"}
            <ArrowRight className="h-5 w-5" />
          </button>
          {step === 0 && (
            <p className="mt-3 text-center text-xs text-cream/40">
              Already have a duo?{" "}
              <Link href="/discover" className="text-cream/70 underline">
                Skip to browsing
              </Link>
            </p>
          )}
        </div>
      </div>

      <style jsx global>{`
        .input {
          width: 100%;
          border-radius: 1rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.04);
          padding: 0.95rem 1.1rem;
          font-size: 1.05rem;
          color: #fbeef2;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .input::placeholder {
          color: rgba(183, 154, 172, 0.55);
        }
        .input:focus {
          border-color: rgba(245, 57, 106, 0.6);
          background: rgba(255, 255, 255, 0.06);
        }
        .range {
          width: 100%;
          height: 6px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            #f5396a,
            #ff9463 var(--pct, 40%),
            rgba(255, 255, 255, 0.1) var(--pct, 40%)
          );
          -webkit-appearance: none;
          appearance: none;
          outline: none;
        }
        .range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 22px;
          width: 22px;
          border-radius: 999px;
          background: #fff;
          box-shadow: 0 4px 14px rgba(245, 57, 106, 0.55);
          cursor: pointer;
        }
        .range::-moz-range-thumb {
          height: 22px;
          width: 22px;
          border: none;
          border-radius: 999px;
          background: #fff;
          box-shadow: 0 4px 14px rgba(245, 57, 106, 0.55);
          cursor: pointer;
        }
      `}</style>
    </main>
  );
}

function StepShell({
  kicker,
  title,
  sub,
  children,
}: {
  kicker: string;
  title: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="label">{kicker}</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-cream/60">{sub}</p>
      <div className="mt-7">{children}</div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="label mb-2 block">{label}</span>
      {children}
    </label>
  );
}
