export type VibeType =
  | "Adventurers"
  | "Homebodies"
  | "Foodies"
  | "Culture Buffs"
  | "Night Owls"
  | "Zen Seekers";

export interface Vibe {
  type: VibeType;
  emoji: string;
  blurb: string;
  gradient: string; // tailwind gradient classes
}

export interface Couple {
  id: string;
  partnerA: string;
  partnerB: string;
  tagline: string;
  bio: string;
  city: string;
  distanceKm: number;
  togetherYears: number;
  vibe: VibeType;
  interests: string[];
  emoji: string; // playful avatar emoji
  gradient: string; // deterministic photo-gradient
  verified: boolean;
  matchScore: number; // 0-100 compatibility
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  emoji: string;
  duration: string;
  vibe: string;
  blurb: string;
  gradient: string;
}

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface Message {
  id: string;
  from: "them" | "us";
  text: string;
  time: string;
}

export interface ChatThread {
  coupleId: string;
  messages: Message[];
}
