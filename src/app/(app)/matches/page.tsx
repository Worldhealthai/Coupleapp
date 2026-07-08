"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Send, Sparkles, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { COUPLES, ICEBREAKERS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { clsx } from "@/lib/clsx";

export default function Matches() {
  const { hydrated, matchedIds, chats } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);

  if (!hydrated) return <div className="px-4 pt-6 text-cream/50">Loading…</div>;

  const matches = COUPLES.filter((c) => matchedIds.includes(c.id));
  const openCouple = COUPLES.find((c) => c.id === openId) ?? null;

  return (
    <div className="px-4">
      <header className="py-4">
        <h1 className="font-display text-3xl font-semibold">Your matches</h1>
        <p className="text-sm text-cream/55">
          {matches.length} {matches.length === 1 ? "couple wants" : "couples want"}{" "}
          to hang. Break the ice. 🧊
        </p>
      </header>

      {matches.length === 0 ? (
        <div className="glass mt-8 rounded-4xl p-8 text-center">
          <div className="text-5xl">💔</div>
          <p className="mt-3 font-display text-xl font-semibold">
            No matches yet
          </p>
          <p className="mt-1 text-sm text-cream/60">
            Head to Discover and start clinking with couples nearby.
          </p>
          <Link href="/discover" className="btn-primary mt-5">
            Find couples
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {matches.map((c, i) => {
            const thread = chats[c.id] ?? [];
            const last = thread[thread.length - 1];
            return (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setOpenId(c.id)}
                className="glass flex w-full items-center gap-4 rounded-3xl p-3 text-left transition-colors hover:bg-white/[0.07]"
              >
                <CoupleAvatar
                  gradient={c.gradient}
                  emoji={c.emoji}
                  partnerA={c.partnerA}
                  partnerB={c.partnerB}
                  className="h-16 w-16 shrink-0"
                  rounded="rounded-2xl"
                  showInitials={false}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate font-display text-lg font-semibold">
                      {c.partnerA} & {c.partnerB}
                    </p>
                    {c.verified && (
                      <BadgeCheck className="h-4 w-4 shrink-0 text-blush-300" />
                    )}
                  </div>
                  <p className="truncate text-sm text-cream/55">
                    {last
                      ? `${last.from === "us" ? "You: " : ""}${last.text}`
                      : "Say hi and break the ice →"}
                  </p>
                </div>
                {!last && (
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blush-500 shadow-glow-soft" />
                )}
              </motion.button>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {openCouple && (
          <ChatPanel
            key={openCouple.id}
            coupleId={openCouple.id}
            onClose={() => setOpenId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ChatPanel({
  coupleId,
  onClose,
}: {
  coupleId: string;
  onClose: () => void;
}) {
  const couple = COUPLES.find((c) => c.id === coupleId)!;
  const { chats, sendMessage, profile } = useApp();
  const thread = chats[coupleId] ?? [];
  const [text, setText] = useState("");

  const send = (msg: string) => {
    const t = msg.trim();
    if (!t) return;
    sendMessage(coupleId, t);
    setText("");
  };

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col bg-ink"
    >
      {/* chat header */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <button
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <CoupleAvatar
          gradient={couple.gradient}
          emoji={couple.emoji}
          partnerA={couple.partnerA}
          partnerB={couple.partnerB}
          className="h-11 w-11"
          rounded="rounded-xl"
          showInitials={false}
        />
        <div>
          <p className="font-display text-lg font-semibold leading-none">
            {couple.partnerA} & {couple.partnerB}
          </p>
          <p className="text-xs text-cream/50">{couple.city}</p>
        </div>
      </div>

      {/* messages */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
        <div className="mx-auto w-fit rounded-full bg-white/[0.05] px-3 py-1 text-xs text-cream/50">
          You matched with {couple.partnerA} & {couple.partnerB} 🥂
        </div>
        {thread.length === 0 && (
          <p className="pt-8 text-center text-sm text-cream/40">
            No messages yet — try an icebreaker below.
          </p>
        )}
        {thread.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
              "flex",
              m.from === "us" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={clsx(
                "max-w-[78%] rounded-3xl px-4 py-2.5 text-sm",
                m.from === "us"
                  ? "bg-clink-gradient text-white"
                  : "glass text-cream"
              )}
            >
              {m.text}
              <span
                className={clsx(
                  "mt-1 block text-[0.65rem]",
                  m.from === "us" ? "text-white/70" : "text-cream/40"
                )}
              >
                {m.time}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* icebreaker suggestions */}
      <div className="border-t border-white/10 px-4 pt-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-gold-300">
          <Sparkles className="h-3.5 w-3.5" />
          Icebreakers
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
          {ICEBREAKERS.slice(0, 4).map((ib) => (
            <button
              key={ib}
              onClick={() => send(ib)}
              className="chip shrink-0 whitespace-nowrap text-xs"
            >
              {ib.length > 42 ? ib.slice(0, 40) + "…" : ib}
            </button>
          ))}
        </div>
      </div>

      {/* input */}
      <div className="flex items-center gap-2 px-4 pb-6 pt-1">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(text)}
          placeholder={`Message ${couple.partnerA} & ${couple.partnerB}…`}
          className="flex-1 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/40 focus:border-blush-500/60"
        />
        <button
          onClick={() => send(text)}
          disabled={!text.trim()}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow transition-transform active:scale-90 disabled:opacity-40"
          aria-label="Send"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
}
