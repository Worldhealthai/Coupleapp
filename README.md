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
| **Landing** (`/`) | A full marketing site: cinematic hero with a live device mockup, stats band, marquee, how-it-works, feature grid, testimonials, CTA panel, and footer (with `/privacy` and `/terms`). |
| **Onboarding** (`/onboarding`) | A 5-step, low-friction signup: names + card look → vibe → interests → location → a preview of your card. Each step is tiny and fast. |
| **Discover** (`/discover`) | The heart of the app — a swipe deck of nearby couples with **undo/rewind**, a tap-through **full profile sheet**, and a confetti match celebration. |
| **Matches** (`/matches`) | New-match rail + conversations, deep-linkable chats (`?open=`), unread dots, and one-tap **icebreaker drafts** (fill, edit, then send — never auto-send). |
| **Plans** (`/activities`) | Curated **double-date ideas** — every card opens a full **detail sheet** with duration/group/budget, and an **"Invite a match"** flow that drafts the message into that couple's chat. |
| **Us** (`/profile`) | Your couple profile, plus the engagement layer: **auto-advancing daily streaks, stats, and unlockable badges**. |

## 🎯 Engagement mechanics (the "keep coming back" part)

- **Match celebration** — confetti + a "You clinked!" moment on every mutual like.
- **Daily icebreaker** — a fresh conversation starter each day; tapping one drafts the message (you edit, you send).
- **Activity invites** — open any plan → "Invite a match" → a ready-to-edit invite lands in that couple's chat.
- **Streaks** — a daily-open counter that advances automatically (and unlocks the On Fire badge at 7).
- **Undo** — rewind your last swipe, Tinder-style.
- **Badges** — six unlockable achievements (First Clink, Social Butterflies, On Fire…).
- **Compatibility scores** — every couple shows a % match to drive curiosity.
- **Toasts & transitions** — in-app feedback and native-feeling tab transitions throughout.

## 🎨 Design language

Premium, sexy, restrained — tuned to sit next to Tinder / Bumble / Hinge:

- Near-black plum canvas with a warm rose→coral **"Clink" gradient** and
  champagne-gold accents. A custom two-ring brand mark (two people joining)
  instead of stock emoji.
- **Fraunces** serif display (romantic, editorial) paired with **Plus Jakarta
  Sans** (clean, modern). Fonts load via `<link>` with graceful serif/system
  fallbacks so the build never depends on a font CDN.
- Couple "photos" are sophisticated **muted duotone portraits** with an elegant
  serif name/initial monogram and fine grain — no external images (privacy-
  friendly, offline-capable) and no oversized emoji.
- Iconography is a single lucide set; decorative emoji were deliberately
  stripped out so it reads as a real product.
- Micro-interactions via Framer Motion: swipe physics, spring transitions,
  match confetti.

## 📲 Installable (PWA)

Clink ships as an installable Progressive Web App — the closest thing to a
native build for previewing on a phone:

- `manifest.webmanifest` + generated maskable/any icons + Apple touch icon
- A service worker (`public/sw.js`) for installability and an offline shell
- An in-app **"Add to home screen"** card that shows a real install button on
  Android/Chrome and Share → Add to Home Screen guidance on iOS Safari

Open the deployed URL on your phone and add it to your home screen — it opens
full-screen with no browser chrome.

## 🛠 Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for the design system
- **Framer Motion** for animation & gesture (the swipe deck)
- **Zustand** (+ `persist`) for state that survives refreshes via `localStorage`
- **lucide-react** for icons
- **PWA**: web manifest + service worker (installable, offline shell)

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
