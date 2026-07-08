export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const text =
    size === "lg" ? "text-4xl" : size === "sm" ? "text-xl" : "text-2xl";
  const glass = size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-xl";
  return (
    <span className={`inline-flex items-center gap-1.5 font-display font-semibold ${text}`}>
      <span className="text-gradient">Clink</span>
      <span className={`${glass} animate-float-slow`} aria-hidden>
        🥂
      </span>
    </span>
  );
}
