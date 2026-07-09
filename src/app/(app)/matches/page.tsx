"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Send,
  Sparkles,
  BadgeCheck,
  MessageCircleHeart,
} from "lucide-react";
import Link from "next/link";
import { COUPLES, ICEBREAKERS } from "@/lib/data";
import { useApp } from "@/lib/store";
import { CoupleAvatar } from "@/components/CoupleAvatar";
import { clsx } from "@/lib/clsx";

export default function Matches() {
  const { hydrated, matchedIds, chats } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);

  // Deep-link support: /matches?open=c3 opens that conversation directly
  // (used by the match modal and activity invites).
  useEffect(() => {
    if (!hydrated) return;
    const id = new URLSearchParams(window.location.search).get("open");
    if (id && matchedIds.includes(id)) setOpenId(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) return <div className="px-4 pt-6 text-cream/50">Loading…</div>;

  const matches = COUPLES.filter((c) => matchedIds.includes(c.id));
  const fresh = matches.filter((c) => (chats[c.id]?.length ?? 0) === 0);
  const convos = matches.filter((c) => (chats[c.id]?.length ?? 0) > 0);
  const openCouple = COUPLES.find((c) => c.id === openId) ?? null;

  return (
    <div className="px-4">
      <header className="py-4">
        <h1 className="font-display text-3xl font-semibold">Your matches</h1>
        <p className="text-sm text-cream/55">
          {matches.length} {matches.length === 1 ? "couple wants" : "couples want"}{" "}
          to hang. Say hello.
        </p>
      </header>

      {matches.length === 0 ? (
        <div className="mt-8 rounded-4xl border border-white/10 bg-ink-card p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.05]">
            <MessageCircleHeart className="h-7 w-7 text-cream/60" />
          </div>
          <p className="mt-4 font-display text-xl font-semibold">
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
        <>
          {/* new matches rail */}
          {fresh.length > 0 && (
            <section className="mb-6">
              <p className="label mb-3">New matches</p>
              <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4">
                {fresh.map((c, i) => (
                  <motion.button
                    key={c.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setOpenId(c.id)}
                    className="flex w-[4.5rem] shrink-0 flex-col items-center gap-1.5"
                  >
                    <span className="rounded-[1.35rem] bg-clink-gradient p-[2.5px] shadow-glow-soft">
                      <CoupleAvatar
                        gradient={c.gradient}
                        partnerA={c.partnerA}
                        partnerB={c.partnerB}
                        variant="initials"
                        className="h-16 w-16"
                        rounded="rounded-[1.2rem]"
                      />
                    </span>
                    <span className="w-full truncate text-center text-xs text-cream/70">
                      {c.partnerA} & {c.partnerB}
                    </span>
                  </motion.button>
                ))}
              </div>
            </section>
          )}

          {/* conversations */}
          {convos.length > 0 && (
            <section>
              {fresh.length > 0 && <p className="label mb-3">Conversations</p>}
              <div className="space-y-3">
                {convos.map((c, i) => {
                  const thread = chats[c.id] ?? [];
                  const last = thread[thread.length - 1];
                  return (
                    <motion.button
                      key={c.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      onClick={() => setOpenId(c.id)}
                      className="flex w-full items-center gap-4 rounded-3xl border border-white/10 bg-ink-card p-3 text-left transition-colors hover:bg-white/[0.05]"
                    >
                      <CoupleAvatar
                        gradient={c.gradient}
                        partnerA={c.partnerA}
                        partnerB={c.partnerB}
                        variant="initials"
                        className="h-16 w-16 shrink-0"
                        rounded="rounded-2xl"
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
                            : "Say hi and break the ice"}
                        </p>
                      </div>
                      {last?.from === "them" && (
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blush-500 shadow-glow-soft" />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </section>
          )}
        </>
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
  const { chats, sendMessage, drafts, setDraft } = useApp();
  const thread = chats[coupleId] ?? [];
  // Start from any saved draft (icebreaker taps and activity invites land here).
  const [text, setText] = useState(() => drafts[coupleId] ?? "");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [thread.length]);

  const updateText = (v: string) => {
    setText(v);
    setDraft(coupleId, v); // drafts survive closing the chat
  };

  const send = () => {
    const t = text.trim();
    if (!t) return;
    sendMessage(coupleId, t); // clears the stored draft
    setText("");
    inputRef.current?.focus();
  };

  // Icebreakers DON'T send — they prefill the box so you can edit, then send.
  const useIcebreaker = (ib: string) => {
    updateText(ib);
    inputRef.current?.focus();
  };

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col bg-ink"
    >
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
          partnerA={couple.partnerA}
          partnerB={couple.partnerB}
          variant="initials"
          className="h-11 w-11"
          rounded="rounded-xl"
        />
        <div>
          <p className="font-display text-lg font-semibold leading-none">
            {couple.partnerA} & {couple.partnerB}
          </p>
          <p className="mt-1 text-xs text-cream/50">{couple.city}</p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-5">
        <div className="mx-auto w-fit rounded-full bg-white/[0.05] px-3 py-1 text-xs text-cream/50">
          You matched with {couple.partnerA} & {couple.partnerB}
        </div>
        {thread.length === 0 && (
          <p className="pt-8 text-center text-sm text-cream/40">
            No messages yet — tap an icebreaker to start a draft.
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
                  : "border border-white/10 bg-white/[0.05] text-cream"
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
        <div ref={endRef} />
      </div>

      {/* icebreaker suggestions — tap to prefill the message box (never auto-send) */}
      <div className="border-t border-white/10 px-4 pt-3">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-gold-300">
          <Sparkles className="h-3.5 w-3.5" />
          Tap to draft an icebreaker
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3">
          {ICEBREAKERS.slice(0, 5).map((ib) => (
            <button
              key={ib}
              onClick={() => useIcebreaker(ib)}
              className="chip shrink-0 whitespace-nowrap text-xs"
            >
              {ib.length > 42 ? ib.slice(0, 40) + "…" : ib}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-end gap-2 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-1">
        <textarea
          ref={inputRef}
          value={text}
          onChange={(e) => updateText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={1}
          placeholder={`Message ${couple.partnerA} & ${couple.partnerB}…`}
          className="max-h-28 flex-1 resize-none rounded-3xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-cream outline-none placeholder:text-cream/40 focus:border-blush-500/60"
        />
        <button
          onClick={send}
          disabled={!text.trim()}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-clink-gradient text-white shadow-glow transition-transform active:scale-90 disabled:opacity-40 disabled:shadow-none"
          aria-label="Send"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
    </motion.div>
  );
}
