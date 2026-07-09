import { clsx } from "@/lib/clsx";
import { ClinkBadge } from "./ClinkMark";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const badge =
    size === "lg" ? "h-11 w-11" : size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const text =
    size === "lg" ? "text-3xl" : size === "sm" ? "text-xl" : "text-2xl";
  const round = size === "sm" ? "rounded-[0.6rem]" : "rounded-xl";
  return (
    <span className="inline-flex items-center gap-2">
      <ClinkBadge className={clsx(badge, round)} />
      <span
        className={clsx(
          "font-display font-semibold tracking-tight text-cream",
          text
        )}
      >
        Clink
      </span>
    </span>
  );
}
