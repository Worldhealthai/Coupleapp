"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bookmark,
  ChevronRight,
  Clock3,
  Heart,
  Send,
  Users,
  Wallet,
} from "lucide-react";
import type { Activity } from "@/lib/types";
import { COUPLES } from "@/lib/data";
import { useApp } from "@/lib/store";
import { useToasts } from "@/lib/toast";
import { Sheet } from "./Sheet";
import { CoupleAvatar } from "./CoupleAvatar";
import { categoryIcon } from "./activityIcons";
import { clsx } from "@/lib/clsx";
import Link from "next/link";

export function ActivitySheet({
  activity,
  onClose,
}: {
  activity: Activity | null;
  onClose: () => void;
}) {
  return (
    <Sheet open={!!activity} onClose={onClose}>
      {activity && <SheetBody key={activity.id} activity={activity} onClose={onClose} />}
    </Sheet>
  );
}

function SheetBody({
  activity,
  onClose,
}: {
  activity: Activity;
  onClose: () => void;
}) {
  const router = useRouter();
  const { matchedIds, savedActivityIds, toggleSavedActivity, setDraft } =
    useApp();
  const pushToast = useToasts((s) => s.push);
  const [inviting, setInviting] = useState(false);

  const saved = savedActivityIds.includes(activity.id);
  const matches = COUPLES.filter((c) => matchedIds.includes(c.id));
  const Icon = categoryIcon(activity.category);

  const invite = (coupleId: string, names: string) => {
    setDraft(
      coupleId,
      `We spotted "${activity.title}" on Clink and thought of you two — fancy it this weekend?`
    );
    pushToast(`Invite drafted for ${names}`);
    onClose();
    router.push(`/matches?open=${coupleId}`);
  };

  return (
    <div className="-mt-8">
      {/* hero band */}
      <div
        className={clsx(
          "clink-portrait relative flex h-40 items-end overflow-hidden rounded-t-[2rem] px-5 pb-4",
          activity.gradient
        )}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.06]" />
        <div className="relative z-10 flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <span className="rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-white/90 backdrop-blur">
              {activity.category} · {activity.vibe}
            </span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        <h2 className="font-display text-2xl font-semibold leading-tight">
          {activity.title}
        </h2>

        {/* meta row */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Meta icon={Clock3} label="Duration" value={activity.duration} />
          <Meta icon={Users} label="Group" value={activity.groupSize} />
          <Meta icon={Wallet} label="Budget" value={activity.budget} />
        </div>

        <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/75">
          {activity.details}
        </p>

        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
          <Heart className="h-4 w-4 shrink-0 text-blush-400" />
          <p className="text-sm text-cream/70">
            <span className="font-semibold text-cream">Perfect for:</span>{" "}
            {activity.perfectFor}
          </p>
        </div>

        {/* actions */}
        <div className="mt-5 flex gap-2.5">
          <button
            onClick={() => {
              toggleSavedActivity(activity.id);
              pushToast(saved ? "Removed from saved plans" : "Saved to your plans");
            }}
            className={clsx(
              "btn-ghost flex-1",
              saved && "border-blush-500/40 bg-blush-500/10 text-blush-300"
            )}
          >
            <Bookmark className="h-5 w-5" fill={saved ? "currentColor" : "none"} />
            {saved ? "Saved" : "Save"}
          </button>
          <button
            onClick={() => setInviting((v) => !v)}
            className="btn-primary flex-1"
          >
            <Send className="h-5 w-5" />
            Invite a match
          </button>
        </div>

        {/* invite a match */}
        <AnimatePresence>
          {inviting && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <p className="label mb-2 mt-5">Send to</p>
              {matches.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-cream/60">
                  No matches yet — find a couple first, then invite them here.{" "}
                  <Link
                    href="/discover"
                    className="font-semibold text-blush-300 underline"
                    onClick={onClose}
                  >
                    Go to Discover
                  </Link>
                </div>
              ) : (
                <div className="space-y-2 pb-1">
                  {matches.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => invite(c.id, `${c.partnerA} & ${c.partnerB}`)}
                      className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-2.5 text-left transition-colors hover:bg-white/[0.07]"
                    >
                      <CoupleAvatar
                        gradient={c.gradient}
                        partnerA={c.partnerA}
                        partnerB={c.partnerB}
                        variant="initials"
                        className="h-11 w-11 shrink-0"
                        rounded="rounded-xl"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">
                          {c.partnerA} & {c.partnerB}
                        </p>
                        <p className="truncate text-xs text-cream/50">
                          Drafts an invite — you review it before sending
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-cream/40" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Meta({
  icon: MetaIcon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center">
      <MetaIcon className="mx-auto h-4 w-4 text-cream/50" />
      <p className="mt-1.5 text-sm font-semibold leading-none">{value}</p>
      <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-cream/40">
        {label}
      </p>
    </div>
  );
}
