"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * App-style bottom sheet: slides up over a dimmed backdrop, capped height,
 * scrollable body, grab handle + close button. Used for activity details,
 * couple profiles, and any future in-app detail views.
 */
export function Sheet({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute inset-x-0 bottom-0 mx-auto max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-t-[2rem] border-x border-t border-white/10 bg-ink-soft pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-card"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-5 pt-3">
              <span className="pointer-events-none mx-auto h-1.5 w-10 rounded-full bg-white/20" />
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-cream/80 backdrop-blur transition-colors hover:text-cream"
              >
                <X size={18} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
