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
  gradient: string; // portrait gradient utility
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
  emoji: string; // legacy, unused in UI
  gradient: string; // portrait gradient utility
  verified: boolean;
  matchScore: number; // 0-100 compatibility
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  emoji: string; // legacy, unused in UI
  duration: string;
  vibe: string;
  blurb: string;
  details: string;
  perfectFor: string;
  budget: string; // $, $$, $$$
  groupSize: string;
  gradient: string; // portrait gradient utility
}

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  names: string;
  city: string;
  gradient: string;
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
