import { clsx } from "@/lib/clsx";

/**
 * Self-contained "photo" for a couple — a branded gradient tile with the
 * couple's emoji and initials. No external images, so it works offline and
 * respects privacy while still looking polished and playful.
 */
export function CoupleAvatar({
  gradient,
  emoji,
  partnerA,
  partnerB,
  className,
  rounded = "rounded-3xl",
  showInitials = true,
}: {
  gradient: string;
  emoji: string;
  partnerA: string;
  partnerB: string;
  className?: string;
  rounded?: string;
  showInitials?: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        rounded,
        className
      )}
    >
      {/* soft light blooms */}
      <div className="pointer-events-none absolute -left-6 -top-6 h-24 w-24 rounded-full bg-white/25 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-8 -right-4 h-28 w-28 rounded-full bg-black/20 blur-2xl" />
      <span className="relative select-none text-[2.75rem] drop-shadow-md sm:text-6xl">
        {emoji}
      </span>
      {showInitials && (
        <span className="absolute bottom-2 right-3 select-none font-display text-sm font-semibold text-white/90">
          {partnerA[0]}
          {partnerB[0]}
        </span>
      )}
    </div>
  );
}
