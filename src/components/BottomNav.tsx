"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Heart, CalendarHeart, User } from "lucide-react";
import { clsx } from "@/lib/clsx";
import { useApp } from "@/lib/store";

const items = [
  { href: "/discover", label: "Discover", icon: Flame },
  { href: "/matches", label: "Matches", icon: Heart },
  { href: "/activities", label: "Plans", icon: CalendarHeart },
  { href: "/profile", label: "Us", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const matchCount = useApp((s) => s.matchedIds.length);

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
      <div className="mx-auto flex max-w-md items-center justify-around rounded-full border border-white/10 bg-ink-card/85 px-2 py-2 shadow-card backdrop-blur-xl">
        {items.map((it) => {
          const active = pathname === it.href;
          const showBadge = it.href === "/matches" && matchCount > 0;
          return (
            <Link
              key={it.href}
              href={it.href}
              className="relative flex flex-1 flex-col items-center gap-0.5 py-1.5"
            >
              <span
                className={clsx(
                  "relative flex h-10 w-14 items-center justify-center rounded-full transition-all",
                  active ? "bg-clink-gradient shadow-glow-soft" : "text-cream/55"
                )}
              >
                <it.icon
                  className={clsx(
                    "h-5 w-5",
                    active ? "text-white" : "text-cream/55"
                  )}
                  fill={active && it.href === "/matches" ? "currentColor" : "none"}
                />
                {showBadge && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-400 px-1 text-[0.6rem] font-bold text-ink">
                    {matchCount}
                  </span>
                )}
              </span>
              <span
                className={clsx(
                  "text-[0.65rem] font-medium",
                  active ? "text-cream" : "text-cream/45"
                )}
              >
                {it.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
