<div align="center">

# Clink 🥂

### Where great couples click.

**Two couples, one great night.** Clink is the playful way for couples to meet
_other couples_ — because making friends as a pair gets harder as you get older,
and finding another duo to travel, laugh, and split the tasting menu with
shouldn't be.

</div>

---

## Why Clink

Dating apps helped you find each other. There's nothing built for the _next_
step: you're a happy couple who wants a bigger social table. Clink treats the
couple as the unit — one shared profile, you swipe together, you match together,
and every feature is designed to turn a match into an actual night out.

## ✨ What's in the prototype

This is a fully interactive, front-end prototype (no backend required — state
persists in `localStorage`) covering the whole core loop:

| Screen | What it does |
| --- | --- |
| **Landing** (`/`) | Sexy-but-playful marketing page with the value prop, floating couple cards, and "how it works". |
| **Onboarding** (`/onboarding`) | A 5-step, low-friction signup: names + duo emoji → vibe → interests → location → a preview of your card. Each step is tiny and fast. |
| **Discover** (`/discover`) | The heart of the app — a Tinder-style **swipe deck** of nearby couples. Drag or tap to "Clink" (like) or pass. Matching triggers a confetti celebration. |
| **Matches** (`/matches`) | Your mutual matches with a full chat view and one-tap **icebreaker** prompts. |
| **Plans** (`/activities`) | Curated **double-date ideas** and a rotating **daily icebreaker**, filterable by category and saveable. |
| **Us** (`/profile`) | Your couple profile, plus the engagement layer: **streaks, stats, and unlockable badges**. |

## 🎯 Engagement mechanics (the "keep coming back" part)

- **Match celebration** — confetti + a "You clinked!" moment on every mutual like.
- **Daily icebreaker** — a fresh conversation starter each day to drop into chats.
- **Streaks** — a 🔥 counter that rewards opening the app daily.
- **Badges** — six unlockable achievements (First Clink, Social Butterflies, On Fire…).
- **Compatibility scores** — every couple shows a % match to drive curiosity.
- **Activities → plans** — matches are nudged toward real-world double dates.

## 🎨 Design language

Sexy but playful:

- Moody deep-plum canvas with a hot-pink → coral **"Clink" gradient** and
  champagne-gold accents.
- **Fraunces** serif display (romantic, editorial) paired with **Plus Jakarta
  Sans** (clean, modern). Fonts load via `<link>` with graceful serif/system
  fallbacks so the build never depends on a font CDN.
- Playful micro-interactions everywhere (Framer Motion): floating cards, spring
  transitions, swipe physics, confetti.
- Self-contained gradient "photos" (emoji + gradient tiles) — no external image
  hosting, fully offline-capable, and privacy-friendly for a prototype.

## 🛠 Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for the design system
- **Framer Motion** for animation & gesture (the swipe deck)
- **Zustand** (+ `persist`) for state that survives refreshes via `localStorage`
- **lucide-react** for icons

## 🚀 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

## 📁 Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # root layout, fonts, metadata
│  ├─ page.tsx              # landing
│  ├─ onboarding/page.tsx   # 5-step signup
│  └─ (app)/                # authed shell w/ bottom nav
│     ├─ layout.tsx
│     ├─ discover/page.tsx  # swipe deck + match modal
│     ├─ matches/page.tsx   # match list + chat + icebreakers
│     ├─ activities/page.tsx
│     └─ profile/page.tsx
├─ components/              # Logo, CoupleAvatar, BottomNav, Confetti
└─ lib/
   ├─ data.ts               # seed couples, activities, badges, icebreakers
   ├─ store.ts              # Zustand store (profile, matches, chats, badges)
   └─ types.ts
```

## 🧭 Where to take it next

The prototype is intentionally structured so a real backend slots in cleanly:

- **Auth & real profiles** — swap the Zustand store for your API/DB; the data
  shapes in `src/lib/types.ts` are the contract.
- **Real matching** — replace the demo "likes-you-back" logic in `store.ts`
  with a server-side compatibility engine (interests, vibe, distance).
- **Photo uploads** — the `CoupleAvatar` gradient tiles are drop-in replaceable
  with real images.
- **Live chat, push notifications, and event/activity partnerships** for the
  "Plans" tab.
- **Verification** — the ✅ verified-duo badge is scaffolded and ready to wire up.

---

<div align="center">
Made for couples who want a bigger table. 🥂
</div>
