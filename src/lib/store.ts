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

interface AppState {
  hydrated: boolean;
  onboardingComplete: boolean;
  profile: CoupleProfile;

  likedIds: string[];
  passedIds: string[];
  matchedIds: string[];
  savedActivityIds: string[];
  chats: Record<string, StoredMessage[]>;

  streak: number;
  earnedBadges: string[];

  // actions
  setHydrated: () => void;
  updateProfile: (patch: Partial<CoupleProfile>) => void;
  completeOnboarding: () => void;
  like: (id: string) => { matched: boolean };
  pass: (id: string) => void;
  toggleSavedActivity: (id: string) => void;
  sendMessage: (coupleId: string, text: string) => void;
  earnBadge: (id: string) => void;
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
  // Avoid Date in module scope; computed only on user action (client-side).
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

      streak: 3,
      earnedBadges: ["b1", "b6"],

      setHydrated: () => set({ hydrated: true }),

      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),

      completeOnboarding: () => set({ onboardingComplete: true }),

      like: (id) => {
        const s = get();
        if (s.likedIds.includes(id)) return { matched: s.matchedIds.includes(id) };
        // Playful demo logic: high-compat couples "like you back".
        const likesBack = ["c1", "c2", "c3", "c8", "c9", "c12"].includes(id) || Math.random() > 0.45;
        set({
          likedIds: [...s.likedIds, id],
          matchedIds: likesBack ? [...s.matchedIds, id] : s.matchedIds,
        });
        if (likesBack && get().matchedIds.length >= 5) get().earnBadge("b2");
        if (likesBack) get().earnBadge("b1");
        return { matched: likesBack };
      },

      pass: (id) =>
        set((s) =>
          s.passedIds.includes(id)
            ? s
            : { passedIds: [...s.passedIds, id] }
        ),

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
          return {
            chats: {
              ...s.chats,
              [coupleId]: [...thread, { from: "us", text, time: nowTime() }],
            },
          };
        }),

      earnBadge: (id) =>
        set((s) =>
          s.earnedBadges.includes(id)
            ? s
            : { earnedBadges: [...s.earnedBadges, id] }
        ),

      reset: () =>
        set({
          onboardingComplete: false,
          profile: emptyProfile,
          likedIds: [],
          passedIds: [],
          matchedIds: [],
          savedActivityIds: [],
          chats: {},
          streak: 0,
          earnedBadges: [],
        }),
    }),
    {
      name: "clink-store",
      version: 2,
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);
