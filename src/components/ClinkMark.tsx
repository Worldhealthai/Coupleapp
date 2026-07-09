import { clsx } from "@/lib/clsx";

/**
 * The Clink brand mark: two joined rings — two people, two couples, coming
 * together. Deliberately simple and geometric so it reads at any size and
 * feels like a real product, not clip-art.
 */
export function ClinkMark({
  className,
  stroke = "currentColor",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 46 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="15" r="11.5" stroke={stroke} strokeWidth="3" />
      <circle cx="30" cy="15" r="11.5" stroke={stroke} strokeWidth="3" />
    </svg>
  );
}

/** The mark inside a filled, rounded brand tile — used for the app-icon lockup. */
export function ClinkBadge({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "relative inline-flex items-center justify-center overflow-hidden bg-clink-gradient",
        className
      )}
    >
      <span className="pointer-events-none absolute -left-2 -top-2 h-8 w-8 rounded-full bg-white/25 blur-lg" />
      <ClinkMark stroke="#FBEEF2" className="relative h-[52%] w-[52%]" />
    </span>
  );
}
