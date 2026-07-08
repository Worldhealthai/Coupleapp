"use client";

import { motion } from "framer-motion";

const PIECES = Array.from({ length: 28 });
const COLORS = ["#FF2D74", "#FF9E5E", "#FBD08A", "#FF84AE", "#F6B45A", "#FFF3F6"];

// Deterministic pseudo-random so we never call Math.random during render on the
// server; values are stable per index and vary enough to look organic.
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Confetti() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {PIECES.map((_, i) => {
        const left = seeded(i, 1) * 100;
        const delay = seeded(i, 2) * 0.3;
        const duration = 1.2 + seeded(i, 3) * 1.1;
        const rotate = seeded(i, 4) * 720 - 360;
        const size = 6 + Math.floor(seeded(i, 5) * 8);
        const color = COLORS[i % COLORS.length];
        return (
          <motion.span
            key={i}
            initial={{ y: -40, x: 0, opacity: 1, rotate: 0 }}
            animate={{ y: "110vh", rotate, opacity: [1, 1, 0.9, 0] }}
            transition={{ duration, delay, ease: "easeIn" }}
            style={{
              position: "absolute",
              top: 0,
              left: `${left}%`,
              width: size,
              height: size * 1.6,
              background: color,
              borderRadius: 2,
            }}
          />
        );
      })}
    </div>
  );
}
