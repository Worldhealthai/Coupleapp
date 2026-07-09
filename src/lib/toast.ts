"use client";

import { create } from "zustand";

interface Toast {
  id: number;
  msg: string;
}

interface ToastState {
  toasts: Toast[];
  push: (msg: string) => void;
  dismiss: (id: number) => void;
}

let nextId = 0;

/** Ephemeral in-app notifications — deliberately not persisted. */
export const useToasts = create<ToastState>((set) => ({
  toasts: [],
  push: (msg) =>
    set((s) => ({ toasts: [...s.toasts, { id: ++nextId, msg }].slice(-3) })),
  dismiss: (id) =>
    set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
