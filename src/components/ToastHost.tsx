"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useToasts } from "@/lib/toast";

function ToastItem({ id, msg }: { id: number; msg: string }) {
  const dismiss = useToasts((s) => s.dismiss);
  useEffect(() => {
    const t = setTimeout(() => dismiss(id), 2600);
    return () => clearTimeout(t);
  }, [id, dismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-white/10 bg-ink-card/95 py-2.5 pl-3.5 pr-5 text-sm font-medium text-cream shadow-card backdrop-blur-xl"
    >
      <CheckCircle2 size={18} className="shrink-0 text-blush-400" />
      {msg}
    </motion.div>
  );
}

/** Renders queued toasts just above the bottom nav. */
export function ToastHost() {
  const toasts = useToasts((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-28 z-[70] flex flex-col items-center gap-2 px-6">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <ToastItem key={t.id} id={t.id} msg={t.msg} />
        ))}
      </AnimatePresence>
    </div>
  );
}
