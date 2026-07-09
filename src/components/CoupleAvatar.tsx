import { clsx } from "@/lib/clsx";

type NameStyle = "stack" | "initials" | "none";

/**
 * A refined, self-contained "portrait" for a couple — a rich duotone gradient
 * with a subtle grain + vignette and an elegant serif monogram. No external
 * images (privacy-friendly, offline-capable) and, crucially, no oversized
 * emoji — so it reads as a premium product rather than a template.
 *
 * `gradient` is a single background utility, e.g. "bg-portrait-rose".
 */
export function CoupleAvatar({
  gradient,
  partnerA,
  partnerB,
  variant = "initials",
  className,
  rounded = "rounded-3xl",
}: {
  gradient: string;
  partnerA: string;
  partnerB: string;
  variant?: NameStyle;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={clsx(
        "clink-portrait relative flex items-center justify-center overflow-hidden",
        gradient,
        rounded,
        className
      )}
    >
      {/* soft light bloom + depth */}
      <div className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/15 blur-2xl" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/[0.06]" />

      {variant === "stack" && (
        <div className="relative z-10 px-4 text-center leading-none">
          <p className="font-display text-3xl font-medium text-white/95 drop-shadow-sm sm:text-4xl">
            {partnerA}
          </p>
          <p className="my-1 font-display text-lg italic text-white/60">&amp;</p>
          <p className="font-display text-3xl font-medium text-white/95 drop-shadow-sm sm:text-4xl">
            {partnerB}
          </p>
        </div>
      )}

      {variant === "initials" && (
        <span className="relative z-10 select-none font-display text-lg font-semibold tracking-wide text-white/95">
          {partnerA[0]}
          {partnerB[0]}
        </span>
      )}
    </div>
  );
}
