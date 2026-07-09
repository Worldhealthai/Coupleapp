"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { VibeType } from "./types";
import { SEED_CHATS } from "./data";

export interface CoupleProfile {
  partnerA: string;
  partnerB: string;
  city: string;
  maxDistanceKm: number;
  togetherYears: number;
  interests: string[];
  vibe: VibeType | null;
  theme: string; // portrait gradient utility, e.g. "bg-portrait-rose"
  bio: string;
  verified: boolean;
}

export interface StoredMessage {
  from: "them" | "us";
  text: string;
  time: string;
}

interface SwipeEvent {
  id: string;
  action: "like" | "pass";
  matched: boolean;
}

interface AppState {
  hydrated: boolean;
  onboardingComplete: boolean;
  profile: CoupleProfile;

  likedIds: string[];
  passedIds: string[];
  matchedIds: string[];
  savedActivityIds: string[];
  chats: Record<string, StoredMessage[]>;
  /** Per-conversation unsent message drafts (icebreakers, activity invites). */
  drafts: Record<string, string>;
  /** Swipe history so the last decision can be undone, Tinder-style. */
  history: SwipeEvent[];

  streak: number;
  lastOpen: string | null;
  earnedBadges: string[];

  // actions
  setHydrated: () => void;
  updateProfile: (patch: Partial<CoupleProfile>) => void;
  completeOnboarding: () => void;
  like: (id: string) => { matched: boolean };
  pass: (id: string) => void;
  undo: () => void;
  toggleSavedActivity: (id: string) => void;
  sendMessage: (coupleId: string, text: string) => void;
  setDraft: (coupleId: string, text: string) => void;
  clearDraft: (coupleId: string) => void;
  earnBadge: (id: string) => void;
  touchStreak: () => void;
  reset: () => void;
}

const emptyProfile: CoupleProfile = {
  partnerA: "",
  partnerB: "",
  city: "",
  maxDistanceKm: 40,
  togetherYears: 1,
  interests: [],
  vibe: null,
  theme: "bg-portrait-rose",
  bio: "",
  verified: false,
};

function nowTime() {
  // Computed only on user action (client-side), never during render.
  const d = new Date();
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      onboardingComplete: false,
      profile: emptyProfile,

      // Seed a couple of matches so Matches isn't empty on first run.
      likedIds: ["c1", "c3"],
      passedIds: [],
      matchedIds: ["c1", "c3"],
      savedActivityIds: [],
      chats: SEED_CHATS,
      drafts: {},
      history: [],

      streak: 3,
      lastOpen: null,
      earnedBadges: ["b1", "b6"],

      setHydrated: () => set({ hydrated: true }),

      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),

      completeOnboarding: () => set({ onboardingComplete: true }),

      like: (id) => {
        const s = get();
        if (s.likedIds.includes(id))
          return { matched: s.matchedIds.includes(id) };
        // Playful demo logic: high-compat couples "like you back".
        const likesBack =
          ["c1", "c2", "c3", "c8", "c9", "c12"].includes(id) ||
          Math.random() > 0.45;
        set({
          likedIds: [...s.likedIds, id],
          matchedIds: likesBack ? [...s.matchedIds, id] : s.matchedIds,
          history: [...s.history, { id, action: "like", matched: likesBack }],
        });
        if (likesBack && get().matchedIds.length >= 5) get().earnBadge("b2");
        if (likesBack) get().earnBadge("b1");
        return { matched: likesBack };
      },

      pass: (id) =>
        set((s) =>
          s.passedIds.includes(id)
            ? s
            : {
                passedIds: [...s.passedIds, id],
                history: [...s.history, { id, action: "pass", matched: false }],
              }
        ),

      undo: () =>
        set((s) => {
          const last = s.history[s.history.length - 1];
          if (!last) return s;
          return {
            history: s.history.slice(0, -1),
            likedIds:
              last.action === "like"
                ? s.likedIds.filter((i) => i !== last.id)
                : s.likedIds,
            passedIds:
              last.action === "pass"
                ? s.passedIds.filter((i) => i !== last.id)
                : s.passedIds,
            matchedIds: last.matched
              ? s.matchedIds.filter((i) => i !== last.id)
              : s.matchedIds,
          };
        }),

      toggleSavedActivity: (id) =>
        set((s) => {
          const has = s.savedActivityIds.includes(id);
          const next = has
            ? s.savedActivityIds.filter((x) => x !== id)
            : [...s.savedActivityIds, id];
          if (next.length >= 3) get().earnBadge("b4");
          return { savedActivityIds: next };
        }),

      sendMessage: (coupleId, text) =>
        set((s) => {
          const thread = s.chats[coupleId] ?? [];
          get().earnBadge("b3");
          const drafts = { ...s.drafts };
          delete drafts[coupleId];
          return {
            chats: {
              ...s.chats,
              [coupleId]: [...thread, { from: "us", text, time: nowTime() }],
            },
            drafts,
          };
        }),

      setDraft: (coupleId, text) =>
        set((s) => ({ drafts: { ...s.drafts, [coupleId]: text } })),

      clearDraft: (coupleId) =>
        set((s) => {
          const drafts = { ...s.drafts };
          delete drafts[coupleId];
          return { drafts };
        }),

      earnBadge: (id) =>
        set((s) =>
          s.earnedBadges.includes(id)
            ? s
            : { earnedBadges: [...s.earnedBadges, id] }
        ),

      touchStreak: () => {
        const s = get();
        const today = new Date();
        const todayKey = today.toDateString();
        if (s.lastOpen === todayKey) return;
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const next =
          s.lastOpen === null
            ? Math.max(s.streak, 1)
            : s.lastOpen === yesterday.toDateString()
              ? s.streak + 1
              : 1;
        set({ lastOpen: todayKey, streak: next });
        if (next >= 7) get().earnBadge("b5");
      },

      reset: () =>
        set({
          onboardingComplete: false,
          profile: emptyProfile,
          likedIds: [],
          passedIds: [],
          matchedIds: [],
          savedActivityIds: [],
          chats: {},
          drafts: {},
          history: [],
          streak: 0,
          lastOpen: null,
          earnedBadges: [],
        }),
    }),
    {
      name: "clink-store",
      version: 3,
      // Keep prior state; new fields fall back to the defaults above via merge.
      migrate: (persisted) => persisted as AppState,
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
